"use client";

// Motion effects — the layer effects the original runtime's codegen wires through HOCs.
//
//   withFX                      appear / scroll transform / parallax / loop /
//                               presence effects from `__fx_*` props
//                               (effects/with-fx.tsx)
//   withOptimizedAppearEffect   appear-on-load layers (`initial` → `animate`)
//   optimizeAppear(…)           codegen markers; return their value
//   optimizeAppearTransformTemplate
//   withVariantAppearEffect     switch variant in view / on scroll targets /
//                               on scroll direction (effects/variant-appear.tsx)
//   withTickerFX, TickerItem    marquee (effects/ticker.tsx)
//   withFlowFX, withV1StrokeFX, withColumnMasonryLayout, useOnAppear,
//   patchBorderRadiusScaleCorrector                (effects/layout-effects.tsx)
//   withParallaxTransform       deprecated alias of withFX
//
// Server render paints every effect in its initial state (e.g. an appear
// layer starts at its `enter` opacity/offset), so there is no flash of final
// content; effects start once the page hydrates. `prefers-reduced-motion` is
// honoured when the site opts in via <MotionConfig reducedMotion="user">
// (the original runtime's "respect reduced motion" site setting): transforms then jump to
// their final value and only opacity animates, as on the original runtime.
//
// Text appear helper for RichText `textEffect` (effects/appear.tsx):
//
//   import { useTextAppearEffect } from "./effects";
//   const fx = useTextAppearEffect(textEffect, containerRef);
//   fx.tokenization  // "character" | "word" | "line" | "element" | undefined (no effect)
//   fx.tokenStyle    // initial inline style for every token: on the original runtime, tokens render
//                    //   as <span style="display:inline-block;opacity:…;transform:…">
//                    //   (no display for "element")
//   fx.token         // callback ref: put it on every token span (or every block
//                    //   element for "element"); tokens play in document order,
//                    //   "line" groups tokens by rendered line
//   The hook plays the effect on mount / in view (threshold, repeat) / scroll target.
//   Lower level: textEffectTokenStyle(textEffect), playTextAppearEffect(elements, textEffect, reduce).

export { withFX, withParallaxTransform } from "./effects/with-fx";
export {
  withOptimizedAppearEffect, optimizeAppear, optimizeAppearTransformTemplate,
  useTextAppearEffect, playTextAppearEffect, textEffectTokenStyle,
  type TextAppearEffectConfig, type TextAppearTokenization,
} from "./effects/appear";
export { withVariantAppearEffect } from "./effects/variant-appear";
export { withTickerFX, TickerItem } from "./effects/ticker";
export { withFlowFX, withV1StrokeFX, withColumnMasonryLayout, useOnAppear, patchBorderRadiusScaleCorrector } from "./effects/layout-effects";
