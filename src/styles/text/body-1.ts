import "@/styles/fonts/hanken-grotesk.css";
import "./body-1.css";
import { fontStore } from "@/deframer";

fontStore.loadFonts([
  "GF;Hanken Grotesk-300",
  "GF;Hanken Grotesk-regular",
  "GF;Hanken Grotesk-italic",
  "GF;Hanken Grotesk-300italic",
]);
export const fonts = [
  {
    explicitInter: true,
    fonts: [
      {
        cssFamilyName: "Hanken Grotesk",
        source: "google",
        style: "normal",
        uiFamilyName: "Hanken Grotesk",
        url: "https://fonts.gstatic.com/s/hankengrotesk/v12/ieVq2YZDLWuGJpnzaiwFXS9tYvBRzyFLlZg_f_Nc7WZa5PpNzXhRKA.woff2",
        weight: "300",
      },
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
        style: "italic",
        uiFamilyName: "Hanken Grotesk",
        url: "https://fonts.gstatic.com/s/hankengrotesk/v12/ieVo2YZDLWuGJpnzaiwFXS9tYtpY_d6T_POl0fRJeyWyovBM731BKMSK.woff2",
        weight: "400",
      },
      {
        cssFamilyName: "Hanken Grotesk",
        source: "google",
        style: "italic",
        uiFamilyName: "Hanken Grotesk",
        url: "https://fonts.gstatic.com/s/hankengrotesk/v12/ieVo2YZDLWuGJpnzaiwFXS9tYtpY_d6T_POl0fRJeyXsovBM731BKMSK.woff2",
        weight: "300",
      },
    ],
  },
];
export const css = [
  '.text-body-1-scope .text-body-1:not(.rich-text-wrapper), .text-body-1-scope .text-body-1.rich-text-wrapper p { --df-font-family: "Hanken Grotesk", "Hanken Grotesk Placeholder", sans-serif; --df-font-family-bold: "Hanken Grotesk", "Hanken Grotesk Placeholder", sans-serif; --df-font-family-bold-italic: "Hanken Grotesk", "Hanken Grotesk Placeholder", sans-serif; --df-font-family-italic: "Hanken Grotesk", "Hanken Grotesk Placeholder", sans-serif; --df-font-open-type-features: normal; --df-font-size: 17px; --df-font-style: normal; --df-font-style-bold: normal; --df-font-style-bold-italic: italic; --df-font-style-italic: italic; --df-font-variation-axes: normal; --df-font-weight: 300; --df-font-weight-bold: 400; --df-font-weight-bold-italic: 400; --df-font-weight-italic: 300; --df-letter-spacing: 0em; --df-line-height: 1.6em; --df-paragraph-spacing: 0px; --df-text-alignment: start; --df-text-color: var(--token-6a6056); --df-text-decoration: none; --df-text-stroke-color: initial; --df-text-stroke-width: initial; --df-text-transform: none; --df-text-wrap: balance; }',
  '@media (max-width: 1199px) and (min-width: 810px) { .text-body-1-scope .text-body-1:not(.rich-text-wrapper), .text-body-1-scope .text-body-1.rich-text-wrapper p { --df-font-family: "Hanken Grotesk", "Hanken Grotesk Placeholder", sans-serif; --df-font-family-bold: "Hanken Grotesk", "Hanken Grotesk Placeholder", sans-serif; --df-font-family-bold-italic: "Hanken Grotesk", "Hanken Grotesk Placeholder", sans-serif; --df-font-family-italic: "Hanken Grotesk", "Hanken Grotesk Placeholder", sans-serif; --df-font-open-type-features: normal; --df-font-size: 17px; --df-font-style: normal; --df-font-style-bold: normal; --df-font-style-bold-italic: italic; --df-font-style-italic: italic; --df-font-variation-axes: normal; --df-font-weight: 300; --df-font-weight-bold: 400; --df-font-weight-bold-italic: 400; --df-font-weight-italic: 300; --df-letter-spacing: 0em; --df-line-height: 1.6em; --df-paragraph-spacing: 0px; --df-text-alignment: start; --df-text-color: var(--token-6a6056); --df-text-decoration: none; --df-text-stroke-color: initial; --df-text-stroke-width: initial; --df-text-transform: none; --df-text-wrap: balance; } }',
  '@media (max-width: 809px) and (min-width: 0px) { .text-body-1-scope .text-body-1:not(.rich-text-wrapper), .text-body-1-scope .text-body-1.rich-text-wrapper p { --df-font-family: "Hanken Grotesk", "Hanken Grotesk Placeholder", sans-serif; --df-font-family-bold: "Hanken Grotesk", "Hanken Grotesk Placeholder", sans-serif; --df-font-family-bold-italic: "Hanken Grotesk", "Hanken Grotesk Placeholder", sans-serif; --df-font-family-italic: "Hanken Grotesk", "Hanken Grotesk Placeholder", sans-serif; --df-font-open-type-features: normal; --df-font-size: 16px; --df-font-style: normal; --df-font-style-bold: normal; --df-font-style-bold-italic: italic; --df-font-style-italic: italic; --df-font-variation-axes: normal; --df-font-weight: 300; --df-font-weight-bold: 400; --df-font-weight-bold-italic: 400; --df-font-weight-italic: 300; --df-letter-spacing: 0em; --df-line-height: 1.6em; --df-paragraph-spacing: 0px; --df-text-alignment: start; --df-text-color: var(--token-6a6056); --df-text-decoration: none; --df-text-stroke-color: initial; --df-text-stroke-width: initial; --df-text-transform: none; --df-text-wrap: balance; } }',
];
export const className = "text-body-1-scope";
