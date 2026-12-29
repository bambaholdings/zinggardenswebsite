// Published as JavaScript, without types: what it exports is typed `any`.
"use client";

import { fontStore } from "@/deframer";

fontStore.loadFonts([
  "GF;Newsreader-300",
  "GF;Newsreader-700",
  "GF;Newsreader-700italic",
  "GF;Newsreader-italic",
]);
export const fonts: any = [
  {
    explicitInter: true,
    fonts: [
      {
        cssFamilyName: "Newsreader",
        source: "google",
        style: "normal",
        uiFamilyName: "Newsreader",
        url: "https://fonts.gstatic.com/s/newsreader/v26/cY9qfjOCX1hbuyalUrK49dLac06G1ZGsZBtoBCzBDXXD9JVF438wJo_ACexEPjCggA.woff2",
        weight: "300",
      },
      {
        cssFamilyName: "Newsreader",
        source: "google",
        style: "normal",
        uiFamilyName: "Newsreader",
        url: "https://fonts.gstatic.com/s/newsreader/v26/cY9qfjOCX1hbuyalUrK49dLac06G1ZGsZBtoBCzBDXXD9JVF438wn4jACexEPjCggA.woff2",
        weight: "700",
      },
      {
        cssFamilyName: "Newsreader",
        source: "google",
        style: "italic",
        uiFamilyName: "Newsreader",
        url: "https://fonts.gstatic.com/s/newsreader/v26/cY9kfjOCX1hbuyalUrK439vogqC9yFZCYg7oRZaLP4obnf7fTXglsMzPSOZFHDWwgECi.woff2",
        weight: "700",
      },
      {
        cssFamilyName: "Newsreader",
        source: "google",
        style: "italic",
        uiFamilyName: "Newsreader",
        url: "https://fonts.gstatic.com/s/newsreader/v26/cY9kfjOCX1hbuyalUrK439vogqC9yFZCYg7oRZaLP4obnf7fTXglsMwoT-ZFHDWwgECi.woff2",
        weight: "400",
      },
    ],
  },
];
export const css: any = [
  '.df-7KqRY .df-styles-preset-17zl6fa:not(.rich-text-wrapper), .df-7KqRY .df-styles-preset-17zl6fa.rich-text-wrapper h1 { --df-font-family: "Newsreader", "Newsreader Placeholder", serif; --df-font-family-bold: "Newsreader", "Newsreader Placeholder", serif; --df-font-family-bold-italic: "Newsreader", "Newsreader Placeholder", serif; --df-font-family-italic: "Newsreader", "Newsreader Placeholder", serif; --df-font-open-type-features: normal; --df-font-size: 24px; --df-font-style: normal; --df-font-style-bold: normal; --df-font-style-bold-italic: italic; --df-font-style-italic: italic; --df-font-variation-axes: normal; --df-font-weight: 300; --df-font-weight-bold: 700; --df-font-weight-bold-italic: 700; --df-font-weight-italic: 400; --df-letter-spacing: 0em; --df-line-height: 1.5em; --df-paragraph-spacing: 0px; --df-text-alignment: start; --df-text-color: var(--token-1c1713-alt); --df-text-decoration: none; --df-text-stroke-color: initial; --df-text-stroke-width: initial; --df-text-transform: none; --df-text-wrap: balance; }',
  '@media (max-width: 1199px) and (min-width: 810px) { .df-7KqRY .df-styles-preset-17zl6fa:not(.rich-text-wrapper), .df-7KqRY .df-styles-preset-17zl6fa.rich-text-wrapper h1 { --df-font-family: "Newsreader", "Newsreader Placeholder", serif; --df-font-family-bold: "Newsreader", "Newsreader Placeholder", serif; --df-font-family-bold-italic: "Newsreader", "Newsreader Placeholder", serif; --df-font-family-italic: "Newsreader", "Newsreader Placeholder", serif; --df-font-open-type-features: normal; --df-font-size: 22px; --df-font-style: normal; --df-font-style-bold: normal; --df-font-style-bold-italic: italic; --df-font-style-italic: italic; --df-font-variation-axes: normal; --df-font-weight: 300; --df-font-weight-bold: 700; --df-font-weight-bold-italic: 700; --df-font-weight-italic: 400; --df-letter-spacing: 0em; --df-line-height: 1.5em; --df-paragraph-spacing: 0px; --df-text-alignment: start; --df-text-color: var(--token-1c1713-alt); --df-text-decoration: none; --df-text-stroke-color: initial; --df-text-stroke-width: initial; --df-text-transform: none; --df-text-wrap: balance; } }',
  '@media (max-width: 809px) and (min-width: 0px) { .df-7KqRY .df-styles-preset-17zl6fa:not(.rich-text-wrapper), .df-7KqRY .df-styles-preset-17zl6fa.rich-text-wrapper h1 { --df-font-family: "Newsreader", "Newsreader Placeholder", serif; --df-font-family-bold: "Newsreader", "Newsreader Placeholder", serif; --df-font-family-bold-italic: "Newsreader", "Newsreader Placeholder", serif; --df-font-family-italic: "Newsreader", "Newsreader Placeholder", serif; --df-font-open-type-features: normal; --df-font-size: 19px; --df-font-style: normal; --df-font-style-bold: normal; --df-font-style-bold-italic: italic; --df-font-style-italic: italic; --df-font-variation-axes: normal; --df-font-weight: 300; --df-font-weight-bold: 700; --df-font-weight-bold-italic: 700; --df-font-weight-italic: 400; --df-letter-spacing: 0em; --df-line-height: 1.5em; --df-paragraph-spacing: 0px; --df-text-alignment: start; --df-text-color: var(--token-1c1713-alt); --df-text-decoration: none; --df-text-stroke-color: initial; --df-text-stroke-width: initial; --df-text-transform: none; --df-text-wrap: balance; } }',
];
export const className: any = "df-7KqRY";
