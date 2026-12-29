// Published as JavaScript, without types: what it exports is typed `any`.
"use client";

import { fontStore } from "@/deframer";

fontStore.loadFonts([
  "GF;Hanken Grotesk-regular",
  "GF;Hanken Grotesk-700",
  "GF;Hanken Grotesk-700italic",
  "GF;Hanken Grotesk-italic",
]);
export const fonts: any = [
  {
    explicitInter: true,
    fonts: [
      {
        cssFamilyName: "Hanken Grotesk",
        source: "google",
        style: "normal",
        uiFamilyName: "Hanken Grotesk",
        url: "https://fonts.gstatic.com/s/hankengrotesk/v12/ieVq2YZDLWuGJpnzaiwFXS9tYvBRzyFLlZg_f_Ncs2Za5PpNzXhRKA.woff2",
        weight: "400",
      },
      {
        cssFamilyName: "Hanken Grotesk",
        source: "google",
        style: "normal",
        uiFamilyName: "Hanken Grotesk",
        url: "https://fonts.gstatic.com/s/hankengrotesk/v12/ieVq2YZDLWuGJpnzaiwFXS9tYvBRzyFLlZg_f_NcVGFa5PpNzXhRKA.woff2",
        weight: "700",
      },
      {
        cssFamilyName: "Hanken Grotesk",
        source: "google",
        style: "italic",
        uiFamilyName: "Hanken Grotesk",
        url: "https://fonts.gstatic.com/s/hankengrotesk/v12/ieVo2YZDLWuGJpnzaiwFXS9tYtpY_d6T_POl0fRJeyVVpfBM731BKMSK.woff2",
        weight: "700",
      },
      {
        cssFamilyName: "Hanken Grotesk",
        source: "google",
        style: "italic",
        uiFamilyName: "Hanken Grotesk",
        url: "https://fonts.gstatic.com/s/hankengrotesk/v12/ieVo2YZDLWuGJpnzaiwFXS9tYtpY_d6T_POl0fRJeyWyovBM731BKMSK.woff2",
        weight: "400",
      },
    ],
  },
];
export const css: any = [
  '.df-1tCW0 .df-styles-preset-1jmd83m:not(.rich-text-wrapper), .df-1tCW0 .df-styles-preset-1jmd83m.rich-text-wrapper p { --df-font-family: "Hanken Grotesk", "Hanken Grotesk Placeholder", sans-serif; --df-font-family-bold: "Hanken Grotesk", "Hanken Grotesk Placeholder", sans-serif; --df-font-family-bold-italic: "Hanken Grotesk", "Hanken Grotesk Placeholder", sans-serif; --df-font-family-italic: "Hanken Grotesk", "Hanken Grotesk Placeholder", sans-serif; --df-font-open-type-features: normal; --df-font-size: 17px; --df-font-style: normal; --df-font-style-bold: normal; --df-font-style-bold-italic: italic; --df-font-style-italic: italic; --df-font-variation-axes: normal; --df-font-weight: 400; --df-font-weight-bold: 700; --df-font-weight-bold-italic: 700; --df-font-weight-italic: 400; --df-letter-spacing: 0px; --df-line-height: 1.3em; --df-paragraph-spacing: 0px; --df-text-alignment: start; --df-text-color: var(--token-fbf5ec); --df-text-decoration: none; --df-text-stroke-color: initial; --df-text-stroke-width: initial; --df-text-transform: none; }',
  '@media (max-width: 1199px) and (min-width: 810px) { .df-1tCW0 .df-styles-preset-1jmd83m:not(.rich-text-wrapper), .df-1tCW0 .df-styles-preset-1jmd83m.rich-text-wrapper p { --df-font-family: "Hanken Grotesk", "Hanken Grotesk Placeholder", sans-serif; --df-font-family-bold: "Hanken Grotesk", "Hanken Grotesk Placeholder", sans-serif; --df-font-family-bold-italic: "Hanken Grotesk", "Hanken Grotesk Placeholder", sans-serif; --df-font-family-italic: "Hanken Grotesk", "Hanken Grotesk Placeholder", sans-serif; --df-font-open-type-features: normal; --df-font-size: 17px; --df-font-style: normal; --df-font-style-bold: normal; --df-font-style-bold-italic: italic; --df-font-style-italic: italic; --df-font-variation-axes: normal; --df-font-weight: 400; --df-font-weight-bold: 700; --df-font-weight-bold-italic: 700; --df-font-weight-italic: 400; --df-letter-spacing: 0px; --df-line-height: 1.3em; --df-paragraph-spacing: 0px; --df-text-alignment: start; --df-text-color: var(--token-fbf5ec); --df-text-decoration: none; --df-text-stroke-color: initial; --df-text-stroke-width: initial; --df-text-transform: none; } }',
  '@media (max-width: 809px) and (min-width: 0px) { .df-1tCW0 .df-styles-preset-1jmd83m:not(.rich-text-wrapper), .df-1tCW0 .df-styles-preset-1jmd83m.rich-text-wrapper p { --df-font-family: "Hanken Grotesk", "Hanken Grotesk Placeholder", sans-serif; --df-font-family-bold: "Hanken Grotesk", "Hanken Grotesk Placeholder", sans-serif; --df-font-family-bold-italic: "Hanken Grotesk", "Hanken Grotesk Placeholder", sans-serif; --df-font-family-italic: "Hanken Grotesk", "Hanken Grotesk Placeholder", sans-serif; --df-font-open-type-features: normal; --df-font-size: 16px; --df-font-style: normal; --df-font-style-bold: normal; --df-font-style-bold-italic: italic; --df-font-style-italic: italic; --df-font-variation-axes: normal; --df-font-weight: 400; --df-font-weight-bold: 700; --df-font-weight-bold-italic: 700; --df-font-weight-italic: 400; --df-letter-spacing: 0px; --df-line-height: 1.3em; --df-paragraph-spacing: 0px; --df-text-alignment: start; --df-text-color: var(--token-fbf5ec); --df-text-decoration: none; --df-text-stroke-color: initial; --df-text-stroke-width: initial; --df-text-transform: none; } }',
];
export const className: any = "df-1tCW0";
