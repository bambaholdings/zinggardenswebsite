"use client";

// Ticker (marquee) effect: `withTickerFX` + `TickerItem`.
//
// Markup follows the original runtime's published output: the layer becomes a flex
// container (overflow clipped on the ticker axis) holding a
// <ul> of <li class="ticker-item"> items. After measuring, the
// list is cloned as many times as needed to cover the visible length
// (<li class="clone-item" aria-hidden>), the whole list scrolls at
// `tickerEffectVelocity` px/s, and items that leave the start edge are
// re-projected one list length further so the strip never runs out.
// The list stays transparent until it has been measured, as on the original runtime.
// Keep the native list role: role="group" removes image names from an enclosing
// link's accessible name, unlike the published markup.

import {
  Children, Fragment, createContext, forwardRef, isValidElement, useContext, useLayoutEffect, useEffect, useRef, useState,
  type ReactElement, type ReactNode,
} from "react";
import {
  LayoutGroup, animate, motion, resize, useAnimationFrame, useInView, useMotionValue, usePageInView,
  useReducedMotion, useTransform, wrap, type MotionValue,
} from "motion/react";
import type { WithAnyProps } from "../types";

const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

type Axis = "x" | "y";
interface Bounds { start: number; end: number }

interface TickerState {
  direction: "ltr" | "rtl";
  visibleLength: number;
  inset: number;
  totalItemLength: number;
  containerLength: number;
  itemPositions: Bounds[];
  maxInset: number | null;
}

const INITIAL_STATE: TickerState = { direction: "ltr", visibleLength: 0, inset: 0, totalItemLength: 0, containerLength: 0, itemPositions: [], maxInset: null };
const NO_BOUNDS: Bounds = { start: 0, end: 0 };
const ALIGN: Record<string, string> = { start: "flex-start", end: "flex-end" };

// ---------------------------------------------------------------------------
// Layout strategies: how item positions and insets are measured per axis/direction.

interface Strategy {
  sign: 1 | -1;
  lengthProp: "offsetWidth" | "offsetHeight";
  viewportProp: "innerWidth" | "innerHeight";
  measure(item: HTMLElement, container: HTMLElement): Bounds;
  cumulativeInset(element: HTMLElement): number;
}

const offsetRight = (element: HTMLElement, container: HTMLElement | null) =>
  (container?.offsetWidth ?? window.innerWidth) - (element.offsetLeft + element.offsetWidth);

function strategyFor(axis: Axis, direction: "ltr" | "rtl"): Strategy {
  const inset = axis === "y" ? "offsetTop" : "offsetLeft";
  const length = axis === "y" ? "offsetHeight" : "offsetWidth";
  const base: Strategy = {
    sign: 1,
    lengthProp: length,
    viewportProp: axis === "y" ? "innerHeight" : "innerWidth",
    measure: (item) => ({ start: item[inset], end: item[inset] + item[length] }),
    cumulativeInset: (element) => {
      let offset = 0;
      for (let el: HTMLElement | null = element; el; el = el.offsetParent as HTMLElement | null) offset += el[inset];
      return offset;
    },
  };
  if (axis === "y" || direction === "ltr") return base;
  return {
    ...base,
    sign: -1,
    measure: (item, container) => {
      const start = offsetRight(item, container);
      return { start, end: start + item.offsetWidth };
    },
    cumulativeInset: (element) => {
      let offset = 0;
      for (let el: HTMLElement | null = element; el; el = el.offsetParent as HTMLElement | null) offset += offsetRight(el, el.offsetParent as HTMLElement | null);
      return offset;
    },
  };
}

/** How many extra copies of the list are needed to keep the visible length filled. */
function cloneCountFor(visibleLength: number, positions: Bounds[], gap: number) {
  const total = positions[positions.length - 1].end - positions[0].start;
  const largest = Math.max(...positions.map((p) => p.end - p.start));
  let count = 0;
  let filled = 0;
  while (filled < visibleLength) {
    filled = (total + gap) * (count + 1) - largest;
    count++;
  }
  return Math.max(count - 1, 0);
}

/** Children, with fragments flattened (CMS repeaters render fragments). */
function flattenItems(children: ReactNode): ReactNode[] {
  const items: ReactNode[] = [];
  Children.forEach(children, (child) => {
    if (isValidElement(child) && child.type === Fragment) items.push(...flattenItems((child as ReactElement<any>).props.children));
    else items.push(child);
  });
  return items;
}

/** `tickerEffectGap` is "row column" CSS gap text; pick the one along the axis. */
function gapFor(gap: unknown, axis: Axis): number | undefined {
  if (typeof gap === "number" && Number.isFinite(gap)) return gap;
  if (typeof gap !== "string") return undefined;
  const [row, column = row] = gap.split(" ");
  const value = parseInt(axis === "x" ? column : row);
  return Number.isNaN(value) ? undefined : value;
}

// ---------------------------------------------------------------------------
// Context

interface TickerContextValue { visibleLength: number; direction: "ltr" | "rtl"; inset: number }
const TickerContext = createContext<TickerContextValue>({ visibleLength: 0, direction: "ltr", inset: 0 });

interface TickerItemValue { props: { className: string; style: Record<string, any>; [aria: string]: unknown } }
const TickerItemContext = createContext<TickerItemValue | undefined>(undefined);

/** Positions one item (or clone) and re-projects it once it scrolls past the start edge. */
function TickerItemSlot({ children, offset, axis, listSize, itemCount, itemIndex, isClone, bounds, alignItems, reproject }: {
  children: ReactNode; offset: MotionValue<number>; axis: Axis; listSize: number; itemCount: number; itemIndex: number;
  isClone: boolean; bounds: Bounds; alignItems: string; reproject: boolean;
}) {
  const { direction, inset } = useContext(TickerContext);
  const { sign } = strategyFor(axis, direction);
  const projection = useTransform(() => {
    const current = offset.get();
    if (!reproject || (!bounds.start && !bounds.end) || !listSize) return 0;
    return current * sign + bounds.end <= -inset ? listSize * sign : 0;
  });
  const offAxisSize = alignItems === "stretch" ? "100%" : "fit-content";
  const aria = isClone ? { "aria-hidden": true } : { "aria-hidden": false, "aria-posinset": itemIndex + 1, "aria-setsize": itemCount };
  const props = {
    className: isClone ? "clone-item" : "ticker-item",
    style: {
      flexGrow: 0,
      flexShrink: 0,
      position: "relative",
      height: axis === "x" ? offAxisSize : undefined,
      width: axis === "y" ? offAxisSize : undefined,
      x: axis === "x" ? projection : 0,
      y: axis === "y" ? projection : 0,
    },
    ...aria,
  };
  return <TickerItemContext.Provider value={{ props }}>{children}</TickerItemContext.Provider>;
}

/** One ticker item: an <li> when rendered inside a ticker, its children otherwise. */
export function TickerItem({ width, height, isCarouselControl, children }: { width?: string | number; height?: string | number; isCarouselControl?: boolean; children?: ReactNode }) {
  const item = useContext(TickerItemContext);
  if (isCarouselControl) return null;
  if (!item || !children) return <>{children}</>;
  const { props } = item;
  return <motion.li {...props} style={{ ...props.style, width: width ?? "fit-content", height: height ?? "fit-content", alignSelf: width === "auto" || height === "auto" ? "stretch" : undefined }}>{children}</motion.li>;
}

// ---------------------------------------------------------------------------
// Ticker

interface TickerProps {
  as: any;
  items: ReactNode[];
  velocity: number;
  hoverFactor: number;
  gap?: number;
  axis: Axis;
  align: string;
  overflow: boolean;
  draggable: boolean;
  containerProps: Record<string, any>;
}

const Ticker = forwardRef<HTMLElement, TickerProps>(function Ticker({ as: Container, items, velocity, hoverFactor, gap = 10, axis, align, overflow, draggable, containerProps }, forwardedRef) {
  const containerRef = useRef<HTMLElement | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);
  const [state, setState] = useState<TickerState>(INITIAL_STATE);
  const alignItems = ALIGN[align] ?? align;
  const offset = useMotionValue(0);
  const velocityFactor = useMotionValue(1);
  const hovering = useRef(false);
  const lastDragEnd = useRef(0);
  const dragMomentum = useRef(false);
  const dragging = useRef(false);

  // The rendered offset wraps within one list length (+gap) so it never drifts.
  const renderedOffset = useTransform(() => {
    const length = state.totalItemLength + gap + state.inset;
    return state.direction === "rtl" ? wrap(length, state.inset, offset.get()) : wrap(-length, -state.inset, offset.get());
  });

  const isInViewport = useInView(containerRef, { margin: "100px" });
  const isPageVisible = usePageInView();
  const isInView = isInViewport && isPageVisible;
  const reduceMotion = useReducedMotion();
  const strategy = strategyFor(axis, state.direction);

  const measure = () => {
    const container = containerRef.current;
    const list = listRef.current;
    if (!container || !list) return;
    const direction = getComputedStyle(container).direction === "rtl" ? "rtl" : "ltr";
    const { measure: measureItem, lengthProp, viewportProp, cumulativeInset } = strategyFor(axis, direction);
    const elements = list.querySelectorAll<HTMLElement>(".ticker-item");
    if (!elements.length) return;
    const itemPositions = Array.from(elements, (element) => measureItem(element, container));
    const containerLength = Math.min(container[lengthProp], window[viewportProp]);
    const visibleLength = overflow ? window[viewportProp] : containerLength;
    const totalItemLength = itemPositions[itemPositions.length - 1].end - itemPositions[0].start;
    const computed = getComputedStyle(container);
    const paddingStart = parseInt(axis === "x" ? computed.paddingLeft : computed.paddingTop) || 0;
    const inset = overflow ? cumulativeInset(elements[0]) : paddingStart;
    setState((previous) => {
      const unchanged = previous.visibleLength === visibleLength && previous.totalItemLength === totalItemLength && previous.inset === inset &&
        previous.direction === direction && previous.itemPositions.length === itemPositions.length &&
        previous.itemPositions.every((p, i) => p.start === itemPositions[i].start && p.end === itemPositions[i].end);
      return unchanged ? previous : { direction, visibleLength, itemPositions, totalItemLength, inset, containerLength, maxInset: null };
    });
  };

  useIsomorphicLayoutEffect(() => {
    if (!isInView || !containerRef.current) return;
    measure();
    const stopViewport = overflow ? resize(measure) : undefined;
    const stopContainer = resize(containerRef.current, measure);
    return () => {
      stopViewport?.();
      stopContainer();
    };
  }, [items.length, isInView, overflow]);

  const isMeasured = state.totalItemLength > 0;

  // Advance by velocity px/s; hovering scales the speed, dragging takes over until the fling settles.
  // Like the original runtime, a draggable ticker runs from mount whatever the viewport or the
  // reduced-motion preference; a plain one waits until measured and in view.
  useAnimationFrame((_, delta) => {
    if (draggable) {
      const target = velocity * strategy.sign * (hovering.current ? hoverFactor : 1);
      if (performance.now() <= lastDragEnd.current) return;
      if (dragMomentum.current && Math.abs(offset.getVelocity()) >= Math.abs(target)) return;
      if (dragMomentum.current) {
        offset.stop();
        dragMomentum.current = false;
      }
      offset.set(offset.get() - (delta / 1000) * target);
      return;
    }
    if (!isMeasured || !isInView || reduceMotion) return;
    offset.set(offset.get() - (delta / 1000) * velocity * strategy.sign * velocityFactor.get());
  });

  const cloneCount = isMeasured && state.visibleLength ? cloneCountFor(state.visibleLength, state.itemPositions, gap) : 0;
  const listSize = isMeasured ? (state.totalItemLength + gap) * (cloneCount + 1) : 0;

  const clones = Array.from({ length: cloneCount }, (_, i) => (
    <LayoutGroup key={`ticker-group-${i}`} id={`ticker-group-${i}`}>
      {items.map((item, index) => {
        const original = state.itemPositions[index];
        const shift = (state.totalItemLength + gap) * (i + 1);
        const bounds = original ? { start: original.start + shift, end: original.end + shift } : NO_BOUNDS;
        return (
          <TickerItemSlot key={`clone-${i}-${index}`} offset={renderedOffset} axis={axis} listSize={listSize} itemCount={items.length} itemIndex={index} isClone bounds={bounds} alignItems={alignItems} reproject>
            {item}
          </TickerItemSlot>
        );
      })}
    </LayoutGroup>
  ));

  const setContainer = (node: HTMLElement | null) => {
    containerRef.current = node;
    if (typeof forwardedRef === "function") forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };

  const { onPointerEnter, onPointerLeave, onMouseEnter, onMouseLeave, onClickCapture, ...rest } = containerProps;
  const dragProps = draggable ? {
    drag: axis,
    _dragX: axis === "x" ? offset : undefined,
    _dragY: axis === "y" ? offset : undefined,
    dragMomentum: true,
    dragConstraints: {},
    onDragStart: () => { dragging.current = true; },
    onDragEnd: () => {
      lastDragEnd.current = performance.now();
      dragMomentum.current = true;
      setTimeout(() => { dragging.current = false; }, 5);
    },
  } : {};

  return (
    <TickerContext.Provider value={state}>
      <Container
        {...rest}
        ref={setContainer}
        style={{
          overflowX: !overflow && axis === "x" ? "clip" : undefined,
          overflowY: !overflow && axis === "y" ? "clip" : undefined,
          display: "flex",
          position: "relative",
          ...containerProps.style,
        }}
        onPointerEnter={(event: any) => {
          if (!draggable) animate(velocityFactor, hoverFactor);
          onPointerEnter?.(event);
        }}
        onPointerLeave={(event: any) => {
          if (!draggable) animate(velocityFactor, 1);
          onPointerLeave?.(event);
        }}
        onMouseEnter={(event: any) => { hovering.current = true; onMouseEnter?.(event); }}
        onMouseLeave={(event: any) => { hovering.current = false; onMouseLeave?.(event); }}
        onClickCapture={(event: any) => {
          // A drag that ends over a link must not click it.
          if (dragging.current && event.target !== event.currentTarget) {
            event.preventDefault();
            event.stopPropagation();
          }
          onClickCapture?.(event);
        }}
      >
        <motion.ul
          ref={listRef}
          {...dragProps}
          style={{
            display: "flex",
            position: "relative",
            listStyleType: "none",
            padding: 0,
            margin: 0,
            justifyContent: "flex-start",
            flexDirection: axis === "x" ? "row" : "column",
            gap: `${gap}px`,
            x: axis === "x" ? renderedOffset : 0,
            y: axis === "y" ? renderedOffset : 0,
            opacity: isMeasured ? 1 : 0,
            alignItems,
            willChange: isMeasured && isInView ? "transform" : undefined,
            width: "100%",
            height: "100%",
            maxHeight: "100%",
            maxWidth: "100%",
          }}
        >
          {items.map((item, index) => (
            <TickerItemSlot key={`original-${index}`} offset={renderedOffset} axis={axis} listSize={listSize} itemCount={items.length} itemIndex={index} isClone={false} bounds={state.itemPositions[index] ?? NO_BOUNDS} alignItems={alignItems} reproject>
              {item}
            </TickerItemSlot>
          ))}
          {clones}
        </motion.ul>
      </Container>
    </TickerContext.Provider>
  );
});

/**
 * Turns a stack into a ticker when `tickerEffectEnabled` is set (per variant /
 * breakpoint); otherwise renders the layer untouched.
 */
export const withTickerFX = <T,>(Component: T): WithAnyProps<T> => forwardRef<any, any>(function WithTickerFX(props, ref) {
  const Inner = Component as any;
  if (!props.tickerEffectEnabled) return <Inner ref={ref} {...stripTickerProps(props)} />;
  const {
    children, tickerEffectEnabled, tickerEffectDraggable, tickerEffectStackDirection, tickerEffectXOverflow, tickerEffectYOverflow,
    tickerEffectOverflow, tickerEffectGap, tickerEffectDirectionModifier, tickerEffectHoverModifier, tickerEffectPosition,
    tickerEffectIsDataRepeater, tickerEffectVelocity, tickerEffectAlign, style, ...rest
  } = props;
  const axis: Axis = String(tickerEffectStackDirection ?? "").startsWith("column") ? "y" : "x";
  const overflowSetting = (axis === "x" ? tickerEffectXOverflow : tickerEffectYOverflow) ?? tickerEffectOverflow ?? "visible";
  const items = flattenItems(children);
  return (
    <Ticker
      ref={ref}
      as={Inner}
      items={items}
      axis={axis}
      gap={gapFor(tickerEffectGap, axis)}
      align={tickerEffectAlign ?? "center"}
      overflow={overflowSetting === "visible"}
      draggable={!!tickerEffectDraggable}
      velocity={(tickerEffectVelocity ?? 100) * (tickerEffectDirectionModifier === "reverse" ? -1 : 1)}
      hoverFactor={typeof tickerEffectHoverModifier === "number" && Number.isFinite(tickerEffectHoverModifier) ? tickerEffectHoverModifier / 100 : 1}
      containerProps={{
        ...rest,
        style: {
          ...style,
          // CMS-fed tickers expose their item count for fractional sizing fallbacks.
          "--ticker-cms-total-children": tickerEffectIsDataRepeater ? items.length : undefined,
          // Position comes from the effect (the layer class would otherwise force it).
          position: tickerEffectPosition,
        },
      }}
    />
  );
}) as unknown as WithAnyProps<T>;

/** Ticker options must not reach the DOM when the effect is off for this variant. */
function stripTickerProps(props: Record<string, any>) {
  const rest: Record<string, any> = {};
  for (const key in props) if (!key.startsWith("tickerEffect")) rest[key] = props[key];
  return rest;
}

