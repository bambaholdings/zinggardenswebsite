"use client";

// Smaller layer effects: flow (shared layout transitions), V1 stroke drawing,
// column masonry, useOnAppear and the original runtime's border-radius scale corrector.

import { Children, Fragment, forwardRef, isValidElement, memo, useEffect, useRef, type ReactElement, type ReactNode } from "react";
import { LayoutGroup, MotionConfig, addScaleCorrector, animate, frame, useMotionValue, useTransform, wrap } from "motion/react";
import { useLatest } from "./core";
import type { WithAnyProps } from "../types";

// ---------------------------------------------------------------------------
// Flow effect

/**
 * Layers with a flow effect animate layout changes with `flowEffectTransition`;
 * the outermost one opens a LayoutGroup so nested flow layers move together.
 */
export const withFlowFX = <T,>(Component: T): WithAnyProps<T> => forwardRef<any, any>(function WithFlowFX({ flowEffectEnabled, flowEffectTransition, isNestedFlowEffect, transition, ...props }, ref) {
  const Inner = Component as any;
  if (!flowEffectEnabled) return <Inner {...props} ref={ref} transition={transition} />;
  let element = <Inner {...props} ref={ref} />;
  if (flowEffectTransition) element = <MotionConfig transition={{ default: transition, layout: flowEffectTransition }}>{element}</MotionConfig>;
  if (!isNestedFlowEffect) element = <LayoutGroup>{element}</LayoutGroup>;
  return element;
}) as unknown as WithAnyProps<T>;

// ---------------------------------------------------------------------------
// V1 stroke effect (SVG path drawing)

/** Draws a path by animating its dash offset; loops ("repeat") or ping-pongs ("mirror"). */
export const withV1StrokeFX = <T,>(Component: T): WithAnyProps<T> => forwardRef<any, any>(function WithV1StrokeFX(props, ref) {
  const { strokeEffectLength, strokeEffectGap, strokeEffectOffset, strokeEffectLoop, strokeEffectTotalLength, strokeEffectLoopType, pathLengthTransition, ...rest } = props;
  const progress = useMotionValue(0);
  const total = strokeEffectTotalLength;
  const dash = useRef(`${total * strokeEffectLength} ${total * strokeEffectGap}`).current;
  const config = useLatest({ strokeEffectLoop, strokeEffectLoopType, pathLengthTransition });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      for (let index = 0; !cancelled; ) {
        const { strokeEffectLoop: loop, strokeEffectLoopType: loopType, pathLengthTransition: transition } = config.current;
        const mirror = loop && loopType === "mirror";
        const from = mirror ? wrap(0, 2, index) : index;
        const to = mirror ? wrap(0, 2, index + 1) : index + 1;
        await Promise.all([animate(progress, [from, to], transition), new Promise<void>((resolve) => frame.postRender(() => resolve()))]);
        if (!loop) break;
        if (loopType !== "repeat") index++;
      }
    })();
    return () => { cancelled = true; };
  }, []);

  const strokeDashoffset = useTransform(progress, (v) => strokeEffectOffset * total + (total - Math.max(v, 0.001) * total));
  const Inner = Component as any;
  return <Inner {...rest} strokeDasharray={dash} strokeDashoffset={strokeDashoffset} ref={ref} />;
}) as unknown as WithAnyProps<T>;

// ---------------------------------------------------------------------------
// Column masonry layout

const columnKey = (i: number) => `masonry-stack-${i}`;

function masonryChildren(children: ReactNode, parentIsDataRepeater: boolean) {
  const array = Children.toArray(children);
  if (!parentIsDataRepeater) return array;
  // CMS repeaters render one fragment per item.
  return array.flatMap((child) => (isValidElement(child) && child.type === Fragment ? Children.toArray((child as ReactElement<any>).props.children) : child));
}

/** Put items listed in `itemsOrder` (by `data-order-id`) first, in that order. */
function reorder(children: ReactNode[], itemsOrder: string[]) {
  const byId = new Map<string, ReactNode>();
  const remaining: ReactNode[] = [];
  const wanted = new Set(itemsOrder);
  for (const child of children) {
    const id = isValidElement(child) ? (child as ReactElement<any>).props["data-order-id"] : undefined;
    if (id && wanted.has(id)) byId.set(id, child);
    else remaining.push(child);
  }
  return [...itemsOrder.map((id) => byId.get(id)).filter(Boolean), ...remaining];
}

const ColumnMasonry = memo(function ColumnMasonry({ trackCount, rowGap, parentIsDataRepeater = false, itemsOrder, children }: {
  trackCount: number; rowGap?: number; parentIsDataRepeater?: boolean; itemsOrder?: string[]; children: ReactNode;
}) {
  let items = masonryChildren(children, parentIsDataRepeater);
  if (itemsOrder?.length) items = reorder(items, itemsOrder);
  const tracks: ReactNode[][] = Array.from({ length: Math.max(trackCount, 1) }, () => []);
  items.forEach((child, index) => tracks[trackCount > 0 ? index % trackCount : 0].push(child));
  return <>{tracks.map((track, i) => <div key={columnKey(i)} style={{ display: "flex", flexDirection: "column", rowGap, width: "100%" }}>{track}</div>)}</>;
});

/** Distributes children round-robin into `trackCount` flex columns inside the layer's grid. */
export const withColumnMasonryLayout = <T,>(Component: T): WithAnyProps<T> => forwardRef<any, any>(function WithColumnMasonryLayout({ columnMasonryLayoutEnabled, trackCount = 1, rowGap, parentIsDataRepeater, itemsOrder, children, style, ...rest }, ref) {
  const Inner = Component as any;
  if (!columnMasonryLayoutEnabled) return <Inner ref={ref} style={style} {...rest}>{children}</Inner>;
  return (
    <Inner ref={ref} style={{ ...style, gridTemplateColumns: `repeat(${trackCount}, 1fr)` }} {...rest}>
      <ColumnMasonry trackCount={trackCount} rowGap={rowGap} parentIsDataRepeater={parentIsDataRepeater} itemsOrder={itemsOrder}>{children}</ColumnMasonry>
    </Inner>
  );
}) as unknown as WithAnyProps<T>;

// ---------------------------------------------------------------------------
// useOnAppear

/** Runs `callback` once the component has appeared (mounted on the page). */
/** Generated pages call it without a handler when none is set (\`useOnAppear(undefined)\`). */
export function useOnAppear(callback: (() => void) | undefined) {
  const latest = useLatest(callback);
  useEffect(() => latest.current?.(), []);
}

// ---------------------------------------------------------------------------
// Border radius scale correction

const CALC = "calc(";

function toPercent(pixels: number, axis: { min: number; max: number }) {
  return axis.max === axis.min ? 0 : (pixels / (axis.max - axis.min)) * 100;
}

/**
 * Like motion's default corrector, but also handles `calc(<px> * …)` radii
 * (the original runtime emits those for proportional corner radii) during layout animations.
 */
const correctBorderRadius = {
  correct: (latest: string | number, node: any) => {
    if (!node.target) return latest;
    if (typeof latest === "string") {
      if (latest.startsWith(CALC)) {
        const [first, ...rest] = latest.slice(CALC.length).split("*");
        if (first === undefined || !/^-?[\d.]+px$/.test(first.trim())) return latest;
        const pixels = parseFloat(first);
        const wrapCalc = (percent: number) => `${CALC}${percent}%*${rest.join("*")}`;
        return `${wrapCalc(toPercent(pixels, node.target.x))} ${wrapCalc(toPercent(pixels, node.target.y))}`;
      }
      if (!/^-?[\d.]+px$/.test(latest.trim())) return latest;
      latest = parseFloat(latest);
    }
    return `${toPercent(latest, node.target.x)}% ${toPercent(latest, node.target.y)}%`;
  },
};

let patched = false;
export function patchBorderRadiusScaleCorrector() {
  if (patched) return;
  patched = true;
  addScaleCorrector({
    borderRadius: { ...correctBorderRadius, applyTo: ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomLeftRadius", "borderBottomRightRadius"] },
    borderTopLeftRadius: correctBorderRadius,
    borderTopRightRadius: correctBorderRadius,
    borderBottomLeftRadius: correctBorderRadius,
    borderBottomRightRadius: correctBorderRadius,
  } as any);
}
