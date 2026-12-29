import { existsSync, readFileSync, realpathSync, statSync } from "node:fs";
import { join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import { clientNodePolyfills } from "./node-polyfills.ts";

/**
 * `vite preview` serving dist/ as a static host does: each page's file at its URL (/about: about.html,
 * which Vite finds; /blog/: blog/index.html; a 404 page's, /404, with the 404 status), the site's redirects (public/_redirects), a page's URL
 * in its other form redirected (308) to the published one (/about/ to /about, /blog to /blog/), and the
 * nearest 404.html (a locale's, en/404.html, else the site's), with the 404 status, at every other URL.
 */
const staticHost: Plugin = {
  name: "deframer:static-host",
  configurePreviewServer(server) {
    const dist = resolve(server.config.root, server.config.build.outDir) + sep;
    const redirectsFile = join(dist, "_redirects");
    const redirects = new Map<string, { to: string; status: number }>();
    for (const line of (existsSync(redirectsFile) ? readFileSync(redirectsFile, "utf8") : "").split("\n")) {
      const [from, to, status] = line.trim().split(/\s+/);
      if (from && to && !from.startsWith("#"))
        redirects.set(from, { to, status: Number.parseInt(status ?? "301", 10) });
    }
    // By its exact name, as hosts' file systems match it (macOS's would take /About for about.html).
    const isFile = (path: string) => {
      const file = resolve(dist, "." + path);
      try {
        return (
          file.startsWith(dist) &&
          statSync(file).isFile() &&
          realpathSync.native(file) === realpathSync.native(dist) + file.slice(dist.length - 1)
        );
      } catch {
        return false;
      }
    };
    server.middlewares.use((request, response, next) => {
      response.setHeader("X-Content-Type-Options", "nosniff");
      const url = new URL(request.url ?? "/", "http://localhost");
      let path: string;
      try {
        path = decodeURIComponent(url.pathname);
      } catch {
        return next();
      }
      const redirect = redirects.get(path.replace(/(.)\/$/, "$1"));
      if (redirect) {
        response.writeHead(redirect.status, {
          Location: redirect.to.includes("?") ? redirect.to : redirect.to + url.search,
        });
        return response.end();
      }
      const file = isFile(path)
        ? path
        : isFile(`${path}.html`)
          ? `${path}.html`
          : path.endsWith("/") && isFile(`${path}index.html`)
            ? `${path}index.html`
            : undefined;
      // A 404 page at its own URL (/404, /en/404) answers 404, as the published site does.
      if (file?.endsWith("/404.html") && (request.method === "GET" || request.method === "HEAD"))
        return notFound(file);
      if (file) return next();
      const other = path.endsWith("/")
        ? isFile(`${path.slice(0, -1)}.html`)
          ? path.slice(0, -1)
          : undefined
        : isFile(`${path}/index.html`)
          ? `${path}/`
          : undefined;
      // 308, as Framer and Vercel (cleanUrls) answer it.
      if (other) {
        response.writeHead(308, { Location: encodeURI(other) + url.search });
        return response.end();
      }
      // Whatever the request accepts: Vite's own fallback would answer index.html with 200.
      if (request.method !== "GET" && request.method !== "HEAD") return next();
      let folder = path.slice(0, path.lastIndexOf("/") + 1);
      while (folder !== "/" && !isFile(`${folder}404.html`))
        folder = folder.slice(0, folder.lastIndexOf("/", folder.length - 2) + 1);
      notFound(`${folder}404.html`);

      function notFound(file: string) {
        const page = readFileSync(join(dist, "." + file));
        response.writeHead(404, {
          "Content-Type": "text/html; charset=utf-8",
          "Content-Length": page.length,
        });
        response.end(request.method === "HEAD" ? undefined : page);
      }
    });
  },
};

export default defineConfig({
  // The kit's JSX runtime (tsconfig.json jsxImportSource), in every module: it applies defaultProps like
  // React 18 (the site's code components rely on it). Browser builds of Node's core modules for packages
  // that import them, as Next.js provides.
  plugins: [react({ jsxImportSource: "@/deframer" }), clientNodePolyfills(), staticHost],
  // scripts/prerender.ts reads each page's stylesheets and scripts from the manifest.
  build: { manifest: true },
  resolve: {
    // tsconfig.json's paths, for every module: Vite's own reading of them (resolve.tsconfigPaths)
    // leaves out the files tsconfig.json doesn't include (the site's .js and .jsx modules).
    alias: [
      {
        find: /^@\/deframer(?=\/|$)/,
        replacement: fileURLToPath(new URL("./src/lib/deframer", import.meta.url)),
      },
      { find: /^@\//, replacement: fileURLToPath(new URL("./src/", import.meta.url)) },
    ],
    // Authored packages and shared installs must use one React instance.
    dedupe: ["react", "react-dom"],
  },
});
