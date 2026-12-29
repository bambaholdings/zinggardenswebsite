import type { ReactNode } from "react";
import type { RouteHandle } from "@/root";
import { PageHead, type Head } from "@/site/head";
import Template from "@/layouts/template";
import HomePage from "@/views/home";

const head: Head = {
  meta: [
    {
      property: "og:title",
      content: "Zing Gardens Bombolulu | Boutique Homes, Rentals & Garden Sanctuary",
    },
    {
      property: "og:description",
      content:
        "Discover Zing Gardens, boutique homes for rent in Mombasa featuring serene garden views, poolside stays, free Wi-Fi, parking, and easy access to Nyali.",
    },
    {
      property: "og:url",
      content: "https://peaceful-selfies-488894.framer.app/",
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
      content: "Zing Gardens Bombolulu | Boutique Homes, Rentals & Garden Sanctuary",
    },
    {
      name: "twitter:description",
      content:
        "Discover Zing Gardens, boutique homes for rent in Mombasa featuring serene garden views, poolside stays, free Wi-Fi, parking, and easy access to Nyali.",
    },
    {
      name: "twitter:image",
      content: "https://framerusercontent.com/assets/Lra32guUGFVDcUTYmrI7Wj9w8.png",
    },
  ],
  links: [
    {
      rel: "canonical",
      href: "https://peaceful-selfies-488894.framer.app/",
    },
  ],
};

export const handle: RouteHandle = {
  // Around the page, from the root route (see src/root.tsx).
  layout: (page: ReactNode, _params: Record<string, string>) => <Template key="layout">{page}</Template>,
};

function Page() {
  return (
    <>
      <PageHead page={head} />
      <HomePage />
    </>
  );
}

export { Page as Component };
