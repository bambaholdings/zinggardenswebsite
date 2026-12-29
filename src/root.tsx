// The root route (src/routes.tsx): the kit's styles, router and SVG templates around every page.
import { Component, createContext, lazy, useContext, type ReactNode } from "react";
import { Outlet, useMatches } from "react-router";
import { SiteStyles } from "@/deframer/styles";
import { SVGTemplates } from "@/deframer/content";
import { SiteRouter } from "@/deframer/route";
import { designTokens } from "@/styles/tokens";
import "./styles/globals.css";

// The 404 page with its tags (its route's module), for a CMS item the site doesn't publish: loaded when one is opened.
const NotFound = lazy(() =>
  import("./routes/404/index.tsx").then((module) => ({ default: module.Component })),
);

// A CMS page opened for an item its CMS doesn't have throws the kit's NotFoundError (Next's notFound()
// digest, src/lib/deframer/cms.tsx): the 404 page instead, in the browser (the boundary) as on a server
// (`MissingItem`: its render found that out, and renders the URL again with the 404 page).
const isMissingItem = (error: unknown) =>
  (error as { digest?: unknown } | null)?.digest === "NEXT_HTTP_ERROR_FALLBACK;404";
export const MissingItem = createContext(false);

class MissingItemBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { error: unknown }
> {
  state: { error: unknown } = { error: undefined };
  static getDerivedStateFromError(error: unknown) {
    return { error };
  }
  render() {
    if (this.state.error === undefined) return this.props.children;
    if (isMissingItem(this.state.error)) return this.props.fallback;
    throw this.state.error;
  }
}

/**
 * What a route's `handle` gives the root: what goes around its page (its layout template), `page`
 * where it goes, given the URL's variables; whether the URL's CMS item is published (else the 404 page).
 */
export interface RouteHandle {
  layout?: (page: ReactNode, params: Record<string, string>) => ReactNode;
  found?: (params: Record<string, string>) => boolean;
}

// A page's layout template stays mounted while the next page has the same one (with its state: a
// navigation bar collapsed on scroll, an open menu), as on the published site: each route's
// `handle.layout` is called here, around the page, rather than rendered by the route itself. The kit
// scrolls on navigation (to the top, or a section), as the published site does.
export default function Root() {
  const leaf = useMatches().at(-1);
  const handle = leaf?.handle as RouteHandle | undefined;
  const params = (leaf?.params ?? {}) as Record<string, string>;
  const found = !useContext(MissingItem) && handle?.found?.(params) !== false;
  const page = !found ? (
    <NotFound />
  ) : (
    <MissingItemBoundary key={leaf?.pathname} fallback={<NotFound />}>
      {handle?.layout ? handle.layout(<Outlet />, params) : <Outlet />}
    </MissingItemBoundary>
  );
  return (
    <>
      <SiteStyles siteCSS={designTokens} />
      <div id="main">
        <SiteRouter>{page}</SiteRouter>
        <SVGTemplates />
      </div>
    </>
  );
}
