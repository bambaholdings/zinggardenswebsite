import "@/styles/fonts/newsreader.css";
import "./lead.css";
import { fontStore } from "@/deframer";

fontStore.loadFonts([
  "GF;Newsreader-300",
  "GF;Newsreader-regular",
  "GF;Newsreader-italic",
  "GF;Newsreader-300italic",
]);
export const fonts = [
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
        url: "https://fonts.gstatic.com/s/newsreader/v26/cY9qfjOCX1hbuyalUrK49dLac06G1ZGsZBtoBCzBDXXD9JVF438weI_ACexEPjCggA.woff2",
        weight: "400",
      },
      {
        cssFamilyName: "Newsreader",
        source: "google",
        style: "italic",
        uiFamilyName: "Newsreader",
        url: "https://fonts.gstatic.com/s/newsreader/v26/cY9kfjOCX1hbuyalUrK439vogqC9yFZCYg7oRZaLP4obnf7fTXglsMwoT-ZFHDWwgECi.woff2",
        weight: "400",
      },
      {
        cssFamilyName: "Newsreader",
        source: "google",
        style: "italic",
        uiFamilyName: "Newsreader",
        url: "https://fonts.gstatic.com/s/newsreader/v26/cY9kfjOCX1hbuyalUrK439vogqC9yFZCYg7oRZaLP4obnf7fTXglsMx2T-ZFHDWwgECi.woff2",
        weight: "300",
      },
    ],
  },
];
export const css = [
  '.text-lead-scope .text-lead:not(.rich-text-wrapper), .text-lead-scope .text-lead.rich-text-wrapper p { --df-font-family: "Newsreader", "Newsreader Placeholder", serif; --df-font-family-bold: "Newsreader", "Newsreader Placeholder", serif; --df-font-family-bold-italic: "Newsreader", "Newsreader Placeholder", serif; --df-font-family-italic: "Newsreader", "Newsreader Placeholder", serif; --df-font-open-type-features: normal; --df-font-size: 24px; --df-font-style: normal; --df-font-style-bold: normal; --df-font-style-bold-italic: italic; --df-font-style-italic: italic; --df-font-variation-axes: normal; --df-font-weight: 300; --df-font-weight-bold: 400; --df-font-weight-bold-italic: 400; --df-font-weight-italic: 300; --df-letter-spacing: -0.005em; --df-line-height: 1.22em; --df-paragraph-spacing: 0px; --df-text-alignment: start; --df-text-color: var(--token-1c1713-alt); --df-text-decoration: none; --df-text-stroke-color: initial; --df-text-stroke-width: initial; --df-text-transform: none; }',
  '@media (max-width: 1199px) and (min-width: 810px) { .text-lead-scope .text-lead:not(.rich-text-wrapper), .text-lead-scope .text-lead.rich-text-wrapper p { --df-font-family: "Newsreader", "Newsreader Placeholder", serif; --df-font-family-bold: "Newsreader", "Newsreader Placeholder", serif; --df-font-family-bold-italic: "Newsreader", "Newsreader Placeholder", serif; --df-font-family-italic: "Newsreader", "Newsreader Placeholder", serif; --df-font-open-type-features: normal; --df-font-size: 22px; --df-font-style: normal; --df-font-style-bold: normal; --df-font-style-bold-italic: italic; --df-font-style-italic: italic; --df-font-variation-axes: normal; --df-font-weight: 300; --df-font-weight-bold: 400; --df-font-weight-bold-italic: 400; --df-font-weight-italic: 300; --df-letter-spacing: -0.005em; --df-line-height: 1.22em; --df-paragraph-spacing: 0px; --df-text-alignment: start; --df-text-color: var(--token-1c1713-alt); --df-text-decoration: none; --df-text-stroke-color: initial; --df-text-stroke-width: initial; --df-text-transform: none; } }',
  '@media (max-width: 809px) and (min-width: 0px) { .text-lead-scope .text-lead:not(.rich-text-wrapper), .text-lead-scope .text-lead.rich-text-wrapper p { --df-font-family: "Newsreader", "Newsreader Placeholder", serif; --df-font-family-bold: "Newsreader", "Newsreader Placeholder", serif; --df-font-family-bold-italic: "Newsreader", "Newsreader Placeholder", serif; --df-font-family-italic: "Newsreader", "Newsreader Placeholder", serif; --df-font-open-type-features: normal; --df-font-size: 17px; --df-font-style: normal; --df-font-style-bold: normal; --df-font-style-bold-italic: italic; --df-font-style-italic: italic; --df-font-variation-axes: normal; --df-font-weight: 300; --df-font-weight-bold: 400; --df-font-weight-bold-italic: 400; --df-font-weight-italic: 300; --df-letter-spacing: 0em; --df-line-height: 1.25em; --df-paragraph-spacing: 0px; --df-text-alignment: start; --df-text-color: var(--token-1c1713-alt); --df-text-decoration: none; --df-text-stroke-color: initial; --df-text-stroke-width: initial; --df-text-transform: none; } }',
];
export const className = "text-lead-scope";
