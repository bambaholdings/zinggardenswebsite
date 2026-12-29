// Browser builds of Node's core modules (stream, buffer, process …) for packages that import them,
// as Next.js provides: vite-plugin-node-polyfills (node-stdlib-browser's modules, and the Buffer,
// process and global globals), in the browser build only. The plugin aliases the modules in every
// build, where the server's would be the browser's (its process.env, HOST and PORT lost): here its
// aliases, its dependency pre-bundling (vite) and the globals it injects are the client's.
// crypto-browserify's signing and ECDH get the reviewed elliptic fork (@mapped/elliptic, which
// package.json's override also installs in the polyfill's own dependencies).
import { realpathSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { nodePolyfills } from "vite-plugin-node-polyfills";
import type { ConfigEnv, Plugin, UserConfig } from "vite";

const inBrowser = (environment: { name: string }) => environment.name === "client";

// The polyfill's own dependency tree, shared installs included: only its importers get the fork.
const polyfillRequire = createRequire(fileURLToPath(import.meta.resolve("vite-plugin-node-polyfills")));
const cryptoRequire = createRequire(
  createRequire(polyfillRequire.resolve("node-stdlib-browser")).resolve("crypto-browserify"),
);
const ellipticOwners = ["browserify-sign", "create-ecdh"].map((name) =>
  dirname(cryptoRequire.resolve(name + "/package.json")),
);
const reviewedElliptic = fileURLToPath(import.meta.resolve("@mapped/elliptic"));

export function clientNodePolyfills(): Plugin[] {
  const polyfills = (nodePolyfills() as Plugin[]).map((plugin): Plugin => {
    const browserOnly: Plugin = { ...plugin, applyToEnvironment: inBrowser };
    if (plugin.name !== "vite-plugin-node-polyfills" || typeof plugin.config !== "function")
      return browserOnly;
    const config = plugin.config as (this: unknown, userConfig: UserConfig, env: ConfigEnv) => UserConfig;
    let aliases: Record<string, string> = {};
    let project = "";
    let building = false;
    return {
      ...browserOnly,
      enforce: "pre",
      config(userConfig, env) {
        const { resolve, build, optimizeDeps } = config.call(this, userConfig, env);
        // A module's polyfill by its package's name where the project resolves that name to it (all, in
        // an install of the project): vite then pre-bundles it, as it does the packages imported by name.
        project = join(userConfig.root ?? process.cwd(), "package.json");
        building = env.command === "build";
        const fromProject = createRequire(project);
        const byName = (target: string) => {
          const name = /\/node_modules\/((?:@[^/]+\/)?[^/]+)$/.exec(target)?.[1];
          try {
            return name &&
              realpathSync(dirname(fromProject.resolve(name + "/package.json"))) === realpathSync(target)
              ? name
              : target;
          } catch {
            return target;
          }
        };
        aliases = Object.fromEntries(
          Object.entries((resolve?.alias ?? {}) as Record<string, string>).map(([module, target]) => [
            module,
            byName(target),
          ]),
        );
        // Code to pre-bundle (constants-browserify's entry is JSON, which loads as it is).
        const isCode = (name: string) => {
          try {
            return /\.[cm]?js$/.test(fromProject.resolve(name));
          } catch {
            return false;
          }
        };
        const packages = [
          ...new Set(
            Object.values(aliases).filter(
              (target) =>
                !target.startsWith("/") && !target.startsWith("vite-plugin-node-polyfills") && isCode(target),
            ),
          ),
        ];
        // Its globals' injection; not its warning handler, which would replace Vite's own.
        const inject = (
          build?.rollupOptions as
            | { transform?: { inject?: Record<string, string | [string, string]> } }
            | undefined
        )?.transform?.inject;
        // The pre-bundled packages' own imports of the modules (a CommonJS package's require("stream")),
        // from the project as above: the bundler pre-bundling them runs its own plugins, not Vite's.
        const prebundled: NonNullable<NonNullable<UserConfig["optimizeDeps"]>["rolldownOptions"]> = {
          ...optimizeDeps?.rolldownOptions,
          plugins: [
            optimizeDeps?.rolldownOptions?.plugins,
            {
              name: "deframer:node-polyfills",
              resolveId(id, _importer, options) {
                const target = aliases[id];
                if (target) return this.resolve(target, project, { ...options, skipSelf: true });
              },
            },
          ],
        };
        return {
          environments: {
            client: {
              ...(inject ? { build: { rollupOptions: { transform: { inject } } } } : {}),
              optimizeDeps: {
                ...optimizeDeps,
                include: [...(optimizeDeps?.include ?? []), ...packages],
                rolldownOptions: prebundled,
              },
            },
          },
        };
      },
      resolveId(id, importer, options) {
        const target = aliases[id];
        if (target) return this.resolve(target, importer, { ...options, skipSelf: true });
        // The globals' shims go into whichever module reads one, also a package installed outside the
        // project (a shared install), which can't see the project's own packages: they are the project's.
        // (In development the dependency pre-bundling resolves them, by name.)
        if (building && id.startsWith("vite-plugin-node-polyfills/shims/"))
          return this.resolve(id, project, { ...options, skipSelf: true });
      },
    };
  });
  const elliptic: Plugin = {
    name: "deframer:reviewed-elliptic",
    applyToEnvironment: inBrowser,
    resolveId(id, importer) {
      if (id === "elliptic" && importer && ellipticOwners.some((owner) => importer.startsWith(owner + sep)))
        return reviewedElliptic;
    },
  };
  return [...polyfills, elliptic];
}
