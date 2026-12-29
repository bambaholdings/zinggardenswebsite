// Site tables read by the kit's router (src/lib/deframer/route*.tsx).

/**
 * The site's pages by path. `pathLocalized`: the page's path in locales where it differs (by locale code);
 * `includedLocales`: the only locales the page exists in; `contentLocales`: locales showing another's content;
 * `collectionId`: the CMS collection whose slugs
 * a detail page's path holds; `elements`: section node ids that links in CMS content use -> anchor names.
 */
export const routes: Record<
  string,
  {
    pathLocalized?: Record<string, string>;
    includedLocales?: string[];
    contentLocales?: Record<string, string>;
    collectionId?: string;
    elements?: Record<string, string>;
  }
> = {
  "/": {},
  "/404": {},
};

/** The captured site's origin: only its exported page Links relocate to this project. */
export const publishedOrigin = "https://peaceful-selfies-488894.framer.app";

/** Page ids that CMS content or code components still link with -> route paths. */
export const pageIds: Record<string, string> = {
  augiA20Il: "/",
  mk4umRLnm: "/404",
};

/** The site's locales (site settings → Localization): the default first, without a URL prefix; `fallback`: the locale (by code) missing translations come from. */
export const locales = [
  {
    code: "en",
    id: "default",
    name: "English",
    slug: "",
    textDirection: "ltr",
  },
];

/** "user": honour prefers-reduced-motion (site setting); "never": always animate. */
export const reducedMotion = "never";
