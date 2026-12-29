import "@/styles/fonts/newsreader.css";
import "@/styles/fonts/gambetta-variable.css";
import "./h2.css";
import { fontStore } from "@/deframer";

fontStore.loadFonts([
  "GF;Newsreader-300",
  "FS;Gambetta-variable",
  "FS;Gambetta-variable italic",
  "GF;Newsreader-300italic",
]);
const variationAxes = [{ defaultValue: 300, maxValue: 700, minValue: 300, name: "Weight", tag: "wght" }];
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
        cssFamilyName: "Gambetta Variable",
        source: "fontshare",
        style: "normal",
        uiFamilyName: "Gambetta",
        url: "https://framerusercontent.com/third-party-assets/fontshare/wf/KF6223JOZFTD7NR7IMVECSOT3R43BE2B/TQPO7YGAI6O7DJGTUUZNDSZCZ45HM7AA/5ZRASRUCHEY46ZB6T6A2OKXSW5JB4C5M.woff2",
        variationAxes,
        weight: "400",
      },
      {
        cssFamilyName: "Gambetta Variable",
        source: "fontshare",
        style: "italic",
        uiFamilyName: "Gambetta",
        url: "https://framerusercontent.com/third-party-assets/fontshare/wf/PMNFESIVGZWELXBWOE4KEOW2HBZUTWQK/IPHBCP7PJIACKJKIVZ6R55WWL3JC7SGF/ZMIMUE36RZIMFJ34AVWZRQQEWM54OFWG.woff2",
        variationAxes,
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
  '.text-h2-scope .text-h2:not(.rich-text-wrapper), .text-h2-scope .text-h2.rich-text-wrapper h2 { --df-font-family: "Newsreader", "Newsreader Placeholder", serif; --df-font-family-bold: "Gambetta Variable", "Gambetta Variable Placeholder", serif; --df-font-family-bold-italic: "Gambetta Variable", "Gambetta Variable Placeholder", serif; --df-font-family-italic: "Newsreader", "Newsreader Placeholder", serif; --df-font-open-type-features: normal; --df-font-size: 46px; --df-font-style: normal; --df-font-style-bold: normal; --df-font-style-bold-italic: italic; --df-font-style-italic: italic; --df-font-variation-axes: normal; --df-font-weight: 300; --df-font-weight-bold: 400; --df-font-weight-bold-italic: 400; --df-font-weight-italic: 300; --df-letter-spacing: -0.015em; --df-line-height: 1.1em; --df-paragraph-spacing: 0px; --df-text-alignment: start; --df-text-color: var(--token-1c1713-alt); --df-text-decoration: none; --df-text-stroke-color: initial; --df-text-stroke-width: initial; --df-text-transform: none; --df-text-wrap: balance; }',
  '@media (max-width: 1199px) and (min-width: 810px) { .text-h2-scope .text-h2:not(.rich-text-wrapper), .text-h2-scope .text-h2.rich-text-wrapper h2 { --df-font-family: "Newsreader", "Newsreader Placeholder", serif; --df-font-family-bold: "Gambetta Variable", "Gambetta Variable Placeholder", serif; --df-font-family-bold-italic: "Gambetta Variable", "Gambetta Variable Placeholder", serif; --df-font-family-italic: "Newsreader", "Newsreader Placeholder", serif; --df-font-open-type-features: normal; --df-font-size: 38px; --df-font-style: normal; --df-font-style-bold: normal; --df-font-style-bold-italic: italic; --df-font-style-italic: italic; --df-font-variation-axes: normal; --df-font-weight: 300; --df-font-weight-bold: 400; --df-font-weight-bold-italic: 400; --df-font-weight-italic: 300; --df-letter-spacing: -0.015em; --df-line-height: 1.1em; --df-paragraph-spacing: 0px; --df-text-alignment: start; --df-text-color: var(--token-1c1713-alt); --df-text-decoration: none; --df-text-stroke-color: initial; --df-text-stroke-width: initial; --df-text-transform: none; --df-text-wrap: balance; } }',
  '@media (max-width: 809px) and (min-width: 0px) { .text-h2-scope .text-h2:not(.rich-text-wrapper), .text-h2-scope .text-h2.rich-text-wrapper h2 { --df-font-family: "Newsreader", "Newsreader Placeholder", serif; --df-font-family-bold: "Gambetta Variable", "Gambetta Variable Placeholder", serif; --df-font-family-bold-italic: "Gambetta Variable", "Gambetta Variable Placeholder", serif; --df-font-family-italic: "Newsreader", "Newsreader Placeholder", serif; --df-font-open-type-features: normal; --df-font-size: 30px; --df-font-style: normal; --df-font-style-bold: normal; --df-font-style-bold-italic: italic; --df-font-style-italic: italic; --df-font-variation-axes: normal; --df-font-weight: 300; --df-font-weight-bold: 400; --df-font-weight-bold-italic: 400; --df-font-weight-italic: 300; --df-letter-spacing: -0.01em; --df-line-height: 1.12em; --df-paragraph-spacing: 0px; --df-text-alignment: start; --df-text-color: var(--token-1c1713-alt); --df-text-decoration: none; --df-text-stroke-color: initial; --df-text-stroke-width: initial; --df-text-transform: none; --df-text-wrap: balance; } }',
];
export const className = "text-h2-scope";
