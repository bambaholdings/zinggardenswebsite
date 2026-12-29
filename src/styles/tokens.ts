// Design tokens (colour styles) from the published site, light and dark.
// Each colour style is named after its name in the design where the site publishes it,
// else after its light value (--token-1c1713-16: #1c171329, 16% opacity).
// Components find colour styles by the --token- prefix, so it stays.
// Rendered by <SiteStyles siteCSS={designTokens} /> in src/root.tsx.

export const designTokens: string[] = [
  `body{
  --token-f5f2ee:#f5f2ee;
  --token-d7d4cc:#d7d4cc;
  --token-1c1713:#1c1713;
  --token-1c1713-alt:#1c1713;
  --token-6a6056:#6a6056;
  --token-fbf5ec:#fbf5ec;
  --token-1c1713-16:#1c171329;
  --token-1c1713-40:#1c171366;
  --token-ba5625:#ba5625;
  --token-1e160f-60:#1e160f99;
  --token-1e160f-30:#1e160f4d;
  --token-1e160f-0:#1e160f00;
  --token-281d14:#281d14
}`,
];
