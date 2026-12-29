// `npm run build`, after Vite's builds (the browser's into dist/, src/entry-server.tsx's into dist-ssr/):
// every page and listed CMS item rendered into dist/, in the file a static host serves at its URL
// (/ → index.html, /about → about.html, /blog/first → blog/first.html; a page published with a trailing
// slash, /blog/ → blog/index.html), and the site's 404 page as 404.html, which hosts serve, with the 404
// status, at every other URL (src/main.tsx then renders that URL's page); a multi-locale site's other
// locales have theirs in their folders (en/404.html). Each page's <head> gets its tags (React's, the
// kit's server-inserted HTML), stylesheets and module preloads (Vite's manifest, by its routes'
// modules): it paints styled before its scripts run. Its custom code goes where the published page has
// it: at the start and end of <head> and <body>; <html> has its locale's language. The server build and
// the manifest go last: dist/ is the site.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

process.env.NODE_ENV ??= "production";

interface RenderedPage {
  html: string;
  head: string;
  routes: string[];
  code: Record<"headStart" | "headEnd" | "bodyStart" | "bodyEnd", string>;
  lang?: { code: string; direction?: string };
}

/** A chunk of Vite's manifest (dist/.vite/manifest.json), by its source file. */
interface Chunk {
  file: string;
  css?: string[];
  imports?: string[];
}

const dist = fileURLToPath(new URL("../dist/", import.meta.url));
const entry = "../dist-ssr/entry-server.js";
const { render } = (await import(entry)) as { render: (path: string) => Promise<RenderedPage> };

/** Every page's URL path, each locale's 404 page's (/404, /en/404) among them. */
const pages: string[] = ["/", "/404"];

const template = await readFile(join(dist, "index.html"), "utf8");
const manifest: Record<string, Chunk> = JSON.parse(
  await readFile(join(dist, ".vite", "manifest.json"), "utf8"),
);

/** A chunk's script and stylesheets, with those of the chunks it imports. */
function assets(key: string, found = { scripts: new Set<string>(), styles: new Set<string>() }) {
  const chunk = manifest[key];
  if (!chunk || found.scripts.has(chunk.file)) return found;
  found.scripts.add(chunk.file);
  for (const file of chunk.css ?? []) found.styles.add(file);
  for (const imported of chunk.imports ?? []) assets(imported, found);
  return found;
}

/** What every page loads already: the entry's (index.html has its tags). */
const shared = assets("index.html");

/** A page's own stylesheets and module preloads: its routes' modules, and what they import. */
function pageAssets(routes: string[]): string {
  const found = { scripts: new Set<string>(), styles: new Set<string>() };
  for (const route of routes) assets(route, found);
  const styles = [...found.styles]
    .filter((file) => !shared.styles.has(file))
    .map((file) => `<link rel="stylesheet" crossorigin href="/${file}">`);
  const scripts = [...found.scripts]
    .filter((file) => !shared.scripts.has(file))
    .map((file) => `<link rel="modulepreload" crossorigin href="/${file}">`);
  return [...styles, ...scripts].join("");
}

/**
 * The tags leading a page's markup, which React renders for <head> (a tree rendered outside a document
 * has them first), marked as prerendered: src/main.tsx removes them where it renders another page.
 */
const HEAD_TAG =
  /^(?:<title\b[^>]*>[^<]*<\/title>|<meta\b[^>]*>|<link\b[^>]*>|<style\b[^>]*\bdata-precedence\b[^>]*>[\s\S]*?<\/style>|<script\b[^>]*\basync\b[^>]*><\/script>)/;
function splitHead(html: string): { tags: string; body: string } {
  let tags = "";
  for (let tag = HEAD_TAG.exec(html); tag; tag = HEAD_TAG.exec(html)) {
    tags += tag[0].replace(/^<(\w+)/, "<$1 data-prerendered");
    html = html.slice(tag[0].length);
  }
  return { tags, body: html };
}

/** The file a static host serves at a URL path. */
function fileOf(path: string): string {
  const file = decodeURI(path).slice(1);
  return path.endsWith("/") ? `${file}index.html` : `${file}.html`;
}

const attribute = (text: string) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;");

/** The template's places a page's parts go (one pass: what goes in is never searched again). */
const PLACES =
  /<html\b[^>]*>|<!--app-head-start-->|<!--app-head-->|<\/head>|<div id="root"><!--app-html--><\/div>/g;

for (const path of pages) {
  const page = await render(path);
  const { tags, body } = splitHead(page.html);
  const html = template.replace(PLACES, (place) => {
    if (place.startsWith("<html"))
      return page.lang
        ? `<html lang="${attribute(page.lang.code)}"${page.lang.direction ? ` dir="${attribute(page.lang.direction)}"` : ""}>`
        : place;
    if (place === "<!--app-head-start-->") return page.code.headStart;
    if (place === "<!--app-head-->") return tags + page.head;
    if (place === "</head>") return `${pageAssets(page.routes)}${page.code.headEnd}</head>`;
    return `${page.code.bodyStart}<div id="root" data-path="${attribute(path)}">${body}</div>${page.code.bodyEnd}`;
  });
  const file = resolve(dist, fileOf(path));
  // The site's paths name the files: none is written outside dist/.
  if (!file.startsWith(resolve(dist) + sep)) throw new Error(`prerender: ${path} is not a file in dist/`);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
}
// A site without a page at / (or /index, its file's) has no index.html (Vite's is the template): hosts answer / with 404.html, as published.
if (!pages.some((path) => fileOf(path) === "index.html")) await rm(join(dist, "index.html"));
await rm(fileURLToPath(new URL("../dist-ssr/", import.meta.url)), { recursive: true, force: true });
await rm(join(dist, ".vite"), { recursive: true, force: true });
console.log(`prerendered ${pages.length} page${pages.length === 1 ? "" : "s"} into dist/`);
