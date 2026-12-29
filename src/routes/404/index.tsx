// The site's 404 page with its tags: at /404 (404.html, which static hosts serve at every other URL),
// for every URL no page has, and for the CMS items the site doesn't publish (src/root.tsx).
import { PageHead, type Head } from "@/site/head";
import NotFound from "@/site/not-found";

const head: Head = {
  meta: [
    {
      title: "Page Not Found | Zing Gardens",
    },
    {
      name: "description",
      content:
        "The page you're looking for couldn't be found. Return to Zing Gardens to explore our boutique homes for rent, gardens, and Teeren Lounge in Mombasa.",
    },
    {
      name: "robots",
      content: "noindex",
    },
    {
      property: "og:title",
      content: "Page Not Found | Zing Gardens",
    },
    {
      property: "og:description",
      content:
        "The page you're looking for couldn't be found. Return to Zing Gardens to explore our boutique homes for rent, gardens, and Teeren Lounge in Mombasa.",
    },
    {
      property: "og:url",
      content: "https://peaceful-selfies-488894.framer.app/404",
    },
    {
      property: "og:image",
      content: "https://framerusercontent.com/assets/Lra32guUGFVDcUTYmrI7Wj9w8.png",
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
      content: "Page Not Found | Zing Gardens",
    },
    {
      name: "twitter:description",
      content:
        "The page you're looking for couldn't be found. Return to Zing Gardens to explore our boutique homes for rent, gardens, and Teeren Lounge in Mombasa.",
    },
    {
      name: "twitter:image",
      content: "https://framerusercontent.com/assets/Lra32guUGFVDcUTYmrI7Wj9w8.png",
    },
  ],
  links: [
    {
      rel: "canonical",
      href: "https://peaceful-selfies-488894.framer.app/404",
    },
  ],
};

function NotFoundPage() {
  return (
    <>
      <PageHead page={head} />
      <NotFound />
    </>
  );
}

export { NotFoundPage as Component };
