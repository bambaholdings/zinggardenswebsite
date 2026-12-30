import type { ReactNode } from "react";
import type { RouteHandle } from "@/root";
import { PageHead, type Head } from "@/site/head";
import Template from "@/layouts/template";
import HomePage from "@/views/home";

const head: Head = {
  meta: [
    {
      property: "og:title",
      content: "Zing Gardens Bombolulu | Timeless Homes & Garden Sanctuary by Bamba Holdings",
    },
    {
      property: "og:description",
      content:
        "Serviced apartment complex in Bombolulu VOK, Mombasa. Managed by Bamba Holdings, offering 1-bedroom apartments, a garden, pool & secure on-site parking.",
    },
    {
      property: "og:url",
      content: "https://bombolulu.zinggarden.co.ke/",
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
      content: "Zing Gardens Bombolulu | Timeless Homes & Garden Sanctuary by Bamba Holdings",
    },
    {
      name: "twitter:description",
      content:
        "Serviced apartment complex in Bombolulu VOK, Mombasa. Managed by Bamba Holdings, offering 1-bedroom apartments, a garden, pool & secure on-site parking.",
    },
    {
      name: "twitter:image",
      content: "https://framerusercontent.com/assets/Lra32guUGFVDcUTYmrI7Wj9w8.png",
    },
  ],
  links: [
    {
      rel: "canonical",
      href: "https://bombolulu.zinggarden.co.ke/",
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
