// The site's <head> tags (site settings: title, description, social image, icons), and a page's own
// over them: every page renders <PageHead> (its route module; the 404 page, src/site/not-found.tsx).
// React puts the tags in <head>, and replaces them with the next page's on navigation.

/** A tag's attributes (`title`: a <title>); an absent one is left out. */
export type Tag = Record<string, string | undefined>;
export interface Head {
  meta: Tag[];
  links: Tag[];
}

export const siteHead: Head = {
  meta: [
    {
      name: "viewport",
      content: "width=device-width",
    },
    {
      title: "Zing Gardens Bombolulu | Timeless Homes & Garden Sanctuary by Bamba Holdings",
    },
    {
      name: "description",
      content:
        "Residential & boutique event space in Bombolulu VOK, Mombasa. Managed by Bamba Holdings, offering cozy stays, a garden, pool & secure on-site parking.",
    },
    {
      name: "robots",
      content: "max-image-preview:large",
    },
    {
      name: "df-search-index",
      content: "https://framerusercontent.com/sites/3RpznUntnlRj6KTQW4k304/searchIndex-g90p1Xwnumpw.json",
    },
    {
      name: "df-search-index-fallback",
      content: "https://framerusercontent.com/sites/3RpznUntnlRj6KTQW4k304/searchIndex-urcf0sVCscCV.json",
    },
    {
      property: "og:title",
      content: "Zing Gardens Bombolulu | Timeless Homes & Garden Sanctuary by Bamba Holdings",
    },
    {
      property: "og:description",
      content:
        "Residential & boutique event space in Bombolulu VOK, Mombasa. Managed by Bamba Holdings, offering cozy stays, a garden, pool & secure on-site parking.",
    },
    {
      property: "og:image",
      content: "https://framerusercontent.com/images/Lra32guUGFVDcUTYmrI7Wj9w8.png",
    },
    {
      property: "og:type",
      content: "website",
    },
    {
      name: "twitter:card",
      content: "summary_large_image",
    },
    {
      name: "twitter:title",
      content: "Zing Gardens Bombolulu | Timeless Homes & Garden Sanctuary by Bamba Holdings",
    },
    {
      name: "twitter:description",
      content:
        "Residential & boutique event space in Bombolulu VOK, Mombasa. Managed by Bamba Holdings, offering cozy stays, a garden, pool & secure on-site parking.",
    },
    {
      name: "twitter:image",
      content: "https://framerusercontent.com/images/Lra32guUGFVDcUTYmrI7Wj9w8.png",
    },
  ],
  links: [
    {
      rel: "icon",
      href: "https://framerusercontent.com/images/zvd7enJ2EmEz6RVFHNmYLWs5QM.png",
      media: "(prefers-color-scheme: light)",
    },
    {
      rel: "icon",
      href: "https://framerusercontent.com/images/zvd7enJ2EmEz6RVFHNmYLWs5QM.png",
      media: "(prefers-color-scheme: dark)",
    },
    {
      rel: "apple-touch-icon",
      href: "https://framerusercontent.com/images/zvd7enJ2EmEz6RVFHNmYLWs5QM.png",
    },
  ],
};

/** What makes two tags the same: a page's replaces the site's (its title, a meta tag of the same name or property, a link of the same kind). */
function key(tag: Tag, kind: "meta" | "link"): string {
  if (kind === "meta")
    return "title" in tag
      ? "title"
      : `${tag.name ? "name" : "property"}:${tag.name ?? tag.property ?? JSON.stringify(tag)}`;
  return tag.rel === "canonical" ? "canonical" : [tag.rel, tag.hrefLang, tag.media, tag.sizes].join(" ");
}

/** A page's tags: the site's with the page's own (`page`). */
export function PageHead({ page }: { page?: Head }) {
  const own = (tags: Tag[], kind: "meta" | "link") => new Set(tags.map((tag) => key(tag, kind)));
  const meta = own(page?.meta ?? [], "meta");
  const links = own(page?.links ?? [], "link");
  return (
    <>
      {[...siteHead.meta.filter((tag) => !meta.has(key(tag, "meta"))), ...(page?.meta ?? [])].map((tag, i) =>
        "title" in tag ? <title key={i}>{tag.title}</title> : <meta key={i} {...tag} />,
      )}
      {[...siteHead.links.filter((tag) => !links.has(key(tag, "link"))), ...(page?.links ?? [])].map(
        (tag, i) => (
          <link key={i} {...tag} />
        ),
      )}
    </>
  );
}
