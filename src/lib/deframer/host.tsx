// What the kit needs from the framework the project runs on, here a static site built with Vite:
// React Router's data router in the browser, every page prerendered (the converter writes this file
// as src/lib/deframer/host.tsx; kit/deframer/host.tsx describes each export).
//
// Server-inserted HTML: every page scripts/prerender.ts renders has its own registry
// (`createServerHTML`, made by src/entry-server.tsx for each page). <ServerHTMLProvider> gives it to
// the tree; components register callbacks with useServerInsertedHTML; src/entry-server.tsx returns
// what they give once the page has rendered, which scripts/prerender.ts writes into <head>. In the
// browser there is no registry (src/main.tsx provides none).

import { createContext, useContext, useMemo, type ReactNode } from "react";
import {
  matchRoutes,
  useLocation,
  useNavigate,
  UNSAFE_DataRouterContext as DataRouterContext,
  UNSAFE_DataRouterStateContext as DataRouterStateContext,
  UNSAFE_LocationContext as LocationContext,
  UNSAFE_NavigationContext as NavigationContext,
  UNSAFE_RouteContext as RouteContext,
} from "react-router";

export interface ServerHTML {
  /** The callbacks registered while rendering this page, each called once it has rendered. */
  readonly callbacks: Array<() => ReactNode>;
  /** Callable context used directly by CMS handover, and as the kit's request identity. */
  readonly insertHTML: (callback: () => ReactNode) => void;
}

export function createServerHTML(): ServerHTML {
  const callbacks: Array<() => ReactNode> = [];
  return { callbacks, insertHTML: (callback) => void callbacks.push(callback) };
}

export const ServerInsertedHTMLContext = createContext<ServerHTML["insertHTML"] | null>(null);

/** Provides the page's registry around the app (src/entry-server.tsx); none in the browser (src/main.tsx). */
export function ServerHTMLProvider({ value, children }: { value: ServerHTML | null; children: ReactNode }) {
  return <ServerInsertedHTMLContext.Provider value={value?.insertHTML ?? null}>{children}</ServerInsertedHTMLContext.Provider>;
}

export function useServerInsertedHTML(callback: () => ReactNode): void {
  const insertHTML = useContext(ServerInsertedHTMLContext);
  insertHTML?.(callback);
}

/** React Router renders the next page in this document (kit/deframer/host.tsx). */
export const navigatesDocuments = false;

export interface HostNavigation {
  push(url: string): void;
  prefetch(path: string): void;
  replaceQuery(url: string): void | Promise<void>;
  replaceHistoryState(update: (state: Record<string, any>) => Record<string, any>): void | Promise<void>;
  pushSection(url: string): void;
}

/** A route's module, loaded on demand (src/routes.tsx). */
type LazyModule = () => Promise<unknown>;

export function useHostNavigation(): HostNavigation {
  const navigate = useNavigate();
  const dataRouter = useContext(DataRouterContext);
  return useMemo(
    () => ({
      // The kit scrolls on arrival itself; the project renders no <ScrollRestoration>, so React Router
      // never scrolls (preventScrollReset says so to anything that would).
      push: (url) => void navigate(url, { preventScrollReset: true }),
      // The route modules (and their CSS) of the page at a path: each matched route's `lazy` import,
      // which Vite loads with its chunks and stylesheets. The router takes the loaded module from the
      // browser's module cache when the page is opened.
      prefetch: (path) => {
        if (!dataRouter) return;
        for (const { route } of matchRoutes(dataRouter.router.routes, path) ?? []) {
          if (typeof route.lazy === "function") (route.lazy as LazyModule)().catch(() => {});
        }
      },
      // React Router doesn't observe history.replaceState: the entry (its own state, a CMS list's
      // pages) and the viewport stay, and the page's path, all the kit reads from its location, is the same.
      replaceQuery: (url) => window.history.replaceState(window.history.state, "", url),
      // Beside React Router's own fields (usr, key, idx), which the update keeps.
      replaceHistoryState: (update) => window.history.replaceState(update(window.history.state ?? {}), ""),
      // A new entry for the section the kit then scrolls to, with React Router's fields (its index, a
      // key: its next entries and back/forward count it). The browser's own, as replaceQuery's: a
      // navigation of React Router's would render the page again, and a scroll-direction effect (a
      // header hiding while the visitor scrolls down) forgets it is hidden, so scrolling up to the
      // section doesn't show it, as the published site does.
      pushSection: (url) =>
        window.history.pushState({ usr: null, key: Math.random().toString(36).slice(2, 10), idx: (window.history.state?.idx ?? 0) + 1 }, "", url),
    }),
    [navigate, dataRouter],
  );
}

/** The URL path of the page, as the address bar shows it: the location of the navigation React Router last completed. */
export function useRoutedPath(): { pathname: string; segments: string[] | undefined } {
  return { pathname: useLocation().pathname, segments: undefined };
}

/** React Router's contexts a component rendered in another React root needs (navigation, location). */
export interface HostContexts {
  dataRouter: React.ContextType<typeof DataRouterContext>;
  dataRouterState: React.ContextType<typeof DataRouterStateContext>;
  navigation: React.ContextType<typeof NavigationContext>;
  location: React.ContextType<typeof LocationContext>;
  route: React.ContextType<typeof RouteContext>;
}

export function useHostContexts(): HostContexts {
  const dataRouter = useContext(DataRouterContext);
  const dataRouterState = useContext(DataRouterStateContext);
  const navigation = useContext(NavigationContext);
  const location = useContext(LocationContext);
  const route = useContext(RouteContext);
  return useMemo(() => ({ dataRouter, dataRouterState, navigation, location, route }), [dataRouter, dataRouterState, navigation, location, route]);
}

export function HostContextsProvider({ value, children }: { value: HostContexts; children: ReactNode }) {
  return (
    <DataRouterContext.Provider value={value.dataRouter}>
      <DataRouterStateContext.Provider value={value.dataRouterState}>
        <NavigationContext.Provider value={value.navigation}>
          <LocationContext.Provider value={value.location}>
            <RouteContext.Provider value={value.route}>{children}</RouteContext.Provider>
          </LocationContext.Provider>
        </NavigationContext.Provider>
      </DataRouterStateContext.Provider>
    </DataRouterContext.Provider>
  );
}
