// The site's routes: each URL pattern and its module (under src/routes/), loaded when a page needs it
// (src/main.tsx loads the first page's before hydrating it). Paths match case-sensitively, as the
// published site's URLs do; `:slug` is a CMS item's path variable. A route's id is its module's file:
// scripts/prerender.ts finds each page's stylesheets and scripts by it in Vite's manifest.
import type { RouteObject } from "react-router";
import Root from "./root";

export const routes: RouteObject[] = [
  {
    id: "root",
    Component: Root,
    children: [
      { index: true, id: "src/routes/index.tsx", lazy: () => import("./routes/index.tsx") },
      {
        path: "404",
        caseSensitive: true,
        id: "src/routes/404/index.tsx",
        lazy: () => import("./routes/404/index.tsx"),
      },
      // Every URL no page has: the site's 404 page.
      { path: "*", id: "not-found", lazy: () => import("./routes/404/index.tsx") },
    ],
  },
];
