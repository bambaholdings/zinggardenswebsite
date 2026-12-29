"use client";

// Motion's SVG render props retain raw styles from the first render. A code
// override that renders fitted text hidden, then reveals it in an effect, keeps
// an invisible SVG even after its style prop changes. Stable MotionValues let
// the SVG renderer subscribe to the changes, as its HTML renderer already does.

import { useLayoutEffect, useRef } from "react";
import { isMotionValue, motionValue, type MotionValue, type MotionStyle } from "motion/react";

// The Webflow conversion's A/B switch, set when its bundles are built (ssr.ts, islands.ts). Not read from the environment:
// a kit module naming Node's globals makes the Vite hosts add their browser polyfills after the page has loaded.
declare const __RW_S37_OFF__: boolean | undefined;
const S37_OFF = typeof __RW_S37_OFF__ === "undefined" || __RW_S37_OFF__;

const isVariable = (key: string) => key.startsWith("--");

/** Live styles for an SVG, preserving caller-owned values and native animations. */
export function useSVGStyle(style: MotionStyle | undefined): MotionStyle {
  const tracked = useRef(new Map<string, { value: MotionValue; input: unknown }>());
  // (1001, S37: motion's server render of an svg leaves out custom properties held in motion values (siwa's footer
  // wordmark, a fit-text RichText whose `--texts-color` comes from the footer's Texts Color prop: missing from the HTML,
  // the text black until hydration and for good on Webflow, invisible on the dark home). So the first render, the
  // server's and the one hydrating it, hands custom properties over plain. React's copy of them then never changes
  // (see above): from its first change on, a property is a motion value too, which motion does write to the element.)
  const plain = useRef<Map<string, unknown> | null>(null);
  plain.current ??= new Map(S37_OFF ? [] : Object.entries(style ?? {}).filter(([key, input]) => isVariable(key) && input !== undefined && !isMotionValue(input)));
  const result: Record<string, any> = { ...style };
  for (const [key, input] of plain.current) {
    const next = (style as Record<string, any> | undefined)?.[key];
    if (Object.is(next, input)) continue;
    plain.current.delete(key);
    // Gone since the first render: the empty value takes it off the element.
    if (next === undefined) tracked.current.set(key, { value: motionValue(""), input: next });
  }
  for (const [key, input] of Object.entries(style ?? {})) {
    if (input === undefined || plain.current.has(key) || tracked.current.has(key)) continue;
    if (!isMotionValue(input)) tracked.current.set(key, { value: motionValue(input ?? ""), input });
    // A caller's value that goes away leaves its last custom property on the element: kept to empty it then.
    else if (isVariable(key)) tracked.current.set(key, { value: motionValue(""), input: undefined });
  }
  for (const [key, entry] of tracked.current) {
    const input = (style as Record<string, any> | undefined)?.[key];
    result[key] = isMotionValue(input) ? input : entry.value;
  }
  useLayoutEffect(() => {
    for (const [key, entry] of tracked.current) {
      const input = (style as Record<string, any> | undefined)?.[key];
      if (isMotionValue(input) || Object.is(input, entry.input)) continue;
      // Update only when the incoming style changes. Resetting an unchanged
      // value on every render would overwrite an initial/animate animation.
      entry.input = input;
      entry.value.set(input ?? "");
    }
  });
  return result as MotionStyle;
}
