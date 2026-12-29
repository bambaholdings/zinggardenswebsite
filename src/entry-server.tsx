// A page's HTML, rendered at build time (scripts/prerender.ts runs `vite build --ssr`'s build of this
// module): the routes matching its URL, their modules loaded, rendered whole (every Suspense boundary
// in place). The kit's components register HTML of their own as they render (their CSS, breakpoint and
// animation scripts, src/lib/deframer/host.tsx); what they gave goes into the page's <head>. Every page
// has its own router and registry: nothing rendered is kept from one page to the next.
import { createElement, Fragment } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { prerender } from "react-dom/static";
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from "react-router";
import { createServerHTML, ServerHTMLProvider, type ServerHTML } from "@/deframer/host";
import { routes } from "./routes";

export interface RenderedPage {
  /** The page's markup, led by the tags React puts in <head> (<title>, <meta>, <link> …). */
  html: string;
  /** The kit's server-inserted HTML, for <head>. */
  head: string;
  /** The ids of the routes the URL matched: their modules' files (src/routes.tsx). */
  routes: string[];
  /** Custom code at the start and end of <head> and <body>, as HTML. */
  code: Record<"headStart" | "headEnd" | "bodyStart" | "bodyEnd", string>;
  /** The page's language and text direction (its locale's), where it isn't index.html's. */
  lang?: { code: string; direction?: string };
}

export async function render(path: string): Promise<RenderedPage> {
  const handler = createStaticHandler(routes);
  const context = await handler.query(new Request(new URL(path, "http://localhost")));
  if (context instanceof Response) throw new Error(`${path} answered ${context.status}`);
  const registry = createServerHTML();
  const errors: unknown[] = [];
  const { prelude } = await prerender(
    <ServerHTMLProvider value={registry}>
      <StaticRouterProvider
        router={createStaticRouter(handler.dataRoutes, context)}
        context={context}
        hydrate={false}
      />
    </ServerHTMLProvider>,
    { onError: (error) => void errors.push(error) },
  );
  if (errors.length) throw new AggregateError(errors, `${path} failed to render`);
  const code = { headStart: "", headEnd: "", bodyStart: "", bodyEnd: "" };
  return {
    html: await new Response(prelude).text(),
    head: serverHTML(registry),
    routes: context.matches.map((match) => match.route.id),
    code,
  };
}

/** What the registered callbacks return, as HTML. */
function serverHTML(registry: ServerHTML): string {
  const nodes = registry.callbacks
    .map((callback) => callback())
    .filter((node) => node != null && node !== false);
  return nodes.length ? renderToStaticMarkup(createElement(Fragment, null, ...nodes)) : "";
}
