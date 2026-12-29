// The browser's entry (index.html): React Router's data router over src/routes.tsx. It hydrates the
// page scripts/prerender.ts rendered at this URL (#root's data-path), else renders the URL's page
// itself: 404.html, which a static host serves at every unknown URL, and `vite`'s empty document.
// The kit has no server-inserted HTML to collect here: the provider is there, empty, so the tree is
// the prerendered one.
import { startTransition, useLayoutEffect, type ReactNode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { createBrowserRouter, matchRoutes } from "react-router";
import { RouterProvider } from "react-router/dom";
import { ServerHTMLProvider } from "@/deframer/host";
import { routes } from "./routes";

/** A URL path without its trailing slash: a host may serve /about/ the page of /about. */
const trimmed = (path: string) => path.replace(/\/+$/, "") || "/";

// The modules of the routes this URL matches, loaded before the router starts: a router whose first
// routes are still loading renders nothing at first, and hydrating that would render the page again
// beside the prerendered one (React reports no mismatch).
await Promise.all(
  (matchRoutes(routes, window.location) ?? []).map(async ({ route }) => {
    if (typeof route.lazy === "function") Object.assign(route, { ...(await route.lazy()), lazy: undefined });
  }),
);

const router = createBrowserRouter(routes);
const container = document.getElementById("root")!;
const app = (
  <ServerHTMLProvider value={null}>
    <RouterProvider router={router} />
  </ServerHTMLProvider>
);
const rendered = container.dataset.path;
if (rendered !== undefined && trimmed(rendered) === trimmed(window.location.pathname)) {
  startTransition(() => {
    hydrateRoot(container, app);
  });
} else {
  // Rendered for another URL, or not at all: the page starts afresh, without that page's tags. They go
  // once React has put this page's in <head> (a client render adopts none): a moment without the site's
  // icons has the browser ask for /favicon.ico.
  container.replaceChildren();
  const stale = [...document.head.querySelectorAll("[data-prerendered]")];
  createRoot(container).render(<WithoutStale tags={stale}>{app}</WithoutStale>);
}

function WithoutStale({ tags, children }: { tags: Element[]; children: ReactNode }) {
  useLayoutEffect(() => {
    for (const tag of tags) tag.remove();
  }, [tags]);
  return children;
}
