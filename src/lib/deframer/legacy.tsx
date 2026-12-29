"use client";

// The original runtime's legacy layout components still exported for hand-written code
// components: <Scroll> (native or drag/wheel-emulated scrolling) and <Page>
// (a pager that snaps to its children). Both build on the kit's <Frame>, with the
// same `data-component-type` markers the base stylesheet styles.
// Page effects (cube, coverflow, …) are editor-era options: pages slide.

import {
  Children,
  createContext,
  useContext,
  cloneElement,
  forwardRef,
  isValidElement,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactElement,
  type RefObject,
} from "react";
import { animate, isMotionValue, motion, useMotionValue, type MotionValue, type PanInfo } from "motion/react";
import { cx } from "./component";
import { Frame } from "./content-frame";
import { useMergedRef } from "./content-utils";

const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

type Direction = "vertical" | "horizontal" | "both";
type Offset = number | MotionValue<number> | undefined;

const offsetValue = (offset: Offset): number => (isMotionValue(offset) ? offset.get() : Number(offset) || 0);
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/** A code component node fills its slot; otherwise the Scroll keeps the size it was given. */
function containerSize(props: Record<string, any>) {
  if (props.__fromCanvasComponent) return {};
  return props.__fromCodeComponentNode ? { width: "100%", height: "100%" } : { width: props.width, height: props.height };
}

/** Keeps an element's scroll position on a content offset (number or MotionValue). */
function useScrollOffset(ref: RefObject<HTMLElement | null>, side: "scrollLeft" | "scrollTop", offset: Offset) {
  useIsomorphicLayoutEffect(() => {
    const apply = () => {
      if (ref.current) ref.current[side] = Math.abs(offsetValue(offset));
    };
    if (isMotionValue(offset)) {
      apply();
      return offset.on("change", apply);
    }
    if (offset) apply();
  }, [offset]);
}

// ---------------------------------------------------------------------------
// Scroll

/** Props Scroll handles itself (never passed on to the Frame). */
type ScrollOwnProps = {
  direction?: Direction;
  native?: boolean;
  contentOffsetX?: Offset;
  contentOffsetY?: Offset;
  scrollBarVisible?: boolean;
  dragEnabled?: boolean;
  wheelEnabled?: boolean;
  directionLock?: boolean;
  overdragEnabled?: boolean;
  resetOffset?: boolean;
  [prop: string]: any;
};

/** Native overflow scrolling (`native` Scroll). */
const NativeScroll = forwardRef<HTMLElement, ScrollOwnProps>(function NativeScroll(props, forwardedRef) {
  const {
    direction = "vertical", scrollBarVisible = false, contentOffsetX, contentOffsetY, className, onScroll, children,
    // Emulated-only options.
    native: _native, dragEnabled: _drag, wheelEnabled: _wheel, directionLock: _lock, overdragEnabled: _overdrag, resetOffset: _reset,
    scrollAnimate: _animate, dragTransition: _transition, dragMomentum: _momentum, dragElastic: _elastic,
    onScrollStart: _start, onScrollEnd: _end, onDragStart: _dragStart, onDrag: _onDrag, onDragEnd: _dragEnd, onUpdate: _update, onDirectionLock: _onLock,
    ...container
  } = props;
  const [ref, setRef] = useMergedRef<HTMLElement>(forwardedRef);
  useScrollOffset(ref, "scrollLeft", contentOffsetX);
  useScrollOffset(ref, "scrollTop", contentOffsetY);
  return (
    <Frame
      background="none"
      {...container}
      {...containerSize(container)}
      componentType="NativeScroll"
      className={cx(className, `direction-${direction}`, !scrollBarVisible && "scrollbar-hidden")}
      // Always a handler: a Frame without events ignores the pointer.
      onScroll={(event: Event) => onScroll?.(event)}
      layoutScroll
      ref={setRef}
    >
      {children}
    </Frame>
  );
});

/** Drag-to-scroll with wheel support, the content moved by transforms (default Scroll). */
const EmulatedScroll = forwardRef<HTMLElement, ScrollOwnProps>(function EmulatedScroll(props, forwardedRef) {
  const {
    direction = "vertical", contentOffsetX, contentOffsetY, dragEnabled = true, wheelEnabled = true, directionLock = false,
    overdragEnabled = true, dragMomentum, dragElastic, dragTransition, scrollAnimate,
    onScroll, onScrollStart, onScrollEnd, onDragStart, onDrag, onDragEnd, onDirectionLock,
    native: _native, scrollBarVisible: _scrollBar, resetOffset: _reset, onUpdate: _update,
    style, children, ...container
  } = props;
  const [ref, setRef] = useMergedRef<HTMLElement>(forwardedRef);
  const contentRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(-Math.abs(offsetValue(contentOffsetX)));
  const y = useMotionValue(-Math.abs(offsetValue(contentOffsetY)));
  const callbacks = useRef({ onScroll, onScrollStart, onScrollEnd });
  callbacks.current = { onScroll, onScrollStart, onScrollEnd };

  // Offsets given as motion values keep driving the content.
  useEffect(() => (isMotionValue(contentOffsetX) ? contentOffsetX.on("change", (v) => x.set(-Math.abs(v))) : undefined), [contentOffsetX, x]);
  useEffect(() => (isMotionValue(contentOffsetY) ? contentOffsetY.on("change", (v) => y.set(-Math.abs(v))) : undefined), [contentOffsetY, y]);

  // onScroll with the content position, whatever moved it (drag, wheel, offsets).
  useEffect(() => {
    const report = () => {
      const point = { x: x.get(), y: y.get() };
      callbacks.current.onScroll?.({ point, offset: point, velocity: { x: x.getVelocity(), y: y.getVelocity() } });
    };
    const stops = [x.on("change", report), y.on("change", report)];
    return () => stops.forEach((stop) => stop());
  }, [x, y]);

  // Wheel scrolling, within the content's bounds; at a bound the page scrolls instead.
  useEffect(() => {
    const element = ref.current;
    const content = contentRef.current;
    if (!element || !content || !wheelEnabled) return;
    const onWheel = (event: WheelEvent) => {
      const minX = Math.min(0, element.clientWidth - content.offsetWidth);
      const minY = Math.min(0, element.clientHeight - content.offsetHeight);
      const deltaX = direction === "horizontal" && !event.deltaX ? event.deltaY : event.deltaX;
      const nextX = direction === "vertical" ? x.get() : clamp(x.get() - deltaX, minX, 0);
      const nextY = direction === "horizontal" ? y.get() : clamp(y.get() - event.deltaY, minY, 0);
      if (nextX === x.get() && nextY === y.get()) return;
      event.preventDefault();
      x.stop();
      y.stop();
      x.set(nextX);
      y.set(nextY);
    };
    element.addEventListener("wheel", onWheel, { passive: false });
    return () => element.removeEventListener("wheel", onWheel);
  }, [ref, direction, wheelEnabled, x, y]);

  const empty = Children.count(children) === 0;
  return (
    <Frame
      background="none"
      {...container}
      {...containerSize(container)}
      componentType="Scroll"
      style={{ ...style, willChange: "transform", overflow: "hidden" }}
      onScroll={() => {}}
      layoutScroll
      ref={setRef}
    >
      <motion.div
        data-component-type="ScrollContentWrapper"
        ref={contentRef}
        animate={scrollAnimate}
        drag={dragEnabled ? (direction === "both" ? true : direction === "horizontal" ? "x" : "y") : false}
        dragDirectionLock={directionLock}
        dragElastic={dragElastic ?? (overdragEnabled ? 0.5 : 0)}
        dragMomentum={dragMomentum}
        dragTransition={dragTransition}
        dragConstraints={ref}
        onDirectionLock={onDirectionLock}
        onDragStart={(event, info: PanInfo) => {
          onDragStart?.(event, info);
          callbacks.current.onScrollStart?.(info);
        }}
        onDrag={onDrag}
        onDragEnd={onDragEnd}
        onDragTransitionEnd={() => callbacks.current.onScrollEnd?.({ point: { x: x.get(), y: y.get() } })}
        style={{
          x,
          y,
          position: "relative",
          display: empty ? "block" : "inline-block",
          width: direction !== "vertical" && !empty ? "auto" : "100%",
          height: direction !== "horizontal" && !empty ? "auto" : "100%",
          minWidth: "100%",
          minHeight: "100%",
          overflow: "visible",
          backgroundColor: "transparent",
          willChange: "transform",
        }}
      >
        {children}
      </motion.div>
    </Frame>
  );
});

/** The original runtime's <Scroll>: `native` uses the browser's scrolling, otherwise drag and wheel move the content. */
export const Scroll = forwardRef<HTMLElement, ScrollOwnProps>(function Scroll(props, ref) {
  return props.native ? <NativeScroll {...props} ref={ref} /> : <EmulatedScroll directionLock={false} {...props} ref={ref} />;
});

// ---------------------------------------------------------------------------
// Page

type Alignment = "start" | "center" | "end";
const flexAlign = (alignment: Alignment) => (alignment === "start" ? "flex-start" : alignment === "end" ? "flex-end" : "center");

/** Index of a page, wrapping negative indices from the end (-1 = last page). */
const boundedPage = (index: number, count: number) =>
  count === 0 ? 0 : index >= 0 ? Math.min(index, count - 1) : ((index % count) + count) % count;

/** The spring the original runtime snaps pages with. */
const pageSpring = { type: "spring", stiffness: 500, damping: 50 } as const;

/**
 * The original runtime's <Page>: its children laid out in a row (or column), dragged and
 * snapped one page at a time (several with `momentum`). `currentPage` selects
 * a page; `onChangePage(current, previous)` reports changes.
 */
export const Page = forwardRef<HTMLElement, Record<string, any>>(function Page(props, forwardedRef) {
  const {
    direction = "horizontal", contentWidth = "stretch", contentHeight = "stretch", alignment = "start",
    currentPage = 0, animateCurrentPageUpdate = true, gap = 10, padding = 0,
    paddingTop, paddingRight, paddingBottom, paddingLeft, paddingPerSide: _perSide,
    momentum = false, dragEnabled = true, directionLock = false, wheelEnabled = false,
    background = "transparent", overflow = "hidden",
    onChangePage, onScrollStart, onScroll, onScrollEnd, onDragStart, onDrag, onDragEnd,
    defaultEffect: _defaultEffect, effect: _effect, contentOffsetX: _offsetX, contentOffsetY: _offsetY,
    onDirectionLock: _onLock, onUpdate: _update, __fromCodeComponentNode, style, children, ...rest
  } = props;
  const horizontal = direction === "horizontal";
  const axis = horizontal ? "x" : "y";
  const [containerRef, setRef] = useMergedRef<HTMLElement>(forwardedRef);
  const trackRef = useRef<HTMLDivElement>(null);
  const offset = useMotionValue(0);
  const pages = Children.toArray(children).filter(isValidElement) as ReactElement<any>[];
  const pageRef = useRef(boundedPage(currentPage, pages.length));
  const [bounds, setBounds] = useState({ min: 0, max: 0 });

  /** Each page's start along the axis (relative to the first) and the furthest the track may move. */
  const measure = () => {
    const track = trackRef.current;
    const container = containerRef.current;
    if (!track || !container) return { starts: [] as number[], maxOffset: 0 };
    const wrappers = [...track.children] as HTMLElement[];
    const origin = wrappers[0] ? (horizontal ? wrappers[0].offsetLeft : wrappers[0].offsetTop) : 0;
    const starts = wrappers.map((page) => (horizontal ? page.offsetLeft : page.offsetTop) - origin);
    const contentEnd = horizontal ? track.scrollWidth : track.scrollHeight;
    const visible = horizontal ? container.clientWidth : container.clientHeight;
    return { starts, maxOffset: Math.max(0, contentEnd - visible) };
  };
  const offsetForPage = (index: number) => {
    const { starts, maxOffset } = measure();
    return -Math.min(starts[boundedPage(index, starts.length)] ?? 0, maxOffset);
  };
  const changePage = (index: number) => {
    const previous = pageRef.current;
    pageRef.current = index;
    if (index !== previous) onChangePage?.(index, previous);
  };
  const snapTo = (index: number, animated: boolean, velocity = 0) => {
    const target = offsetForPage(index);
    if (animated) animate(offset, target, { ...pageSpring, velocity, onComplete: () => onScrollEnd?.({ point: { [axis]: offset.get() } }) });
    else offset.set(target);
  };

  // Layout: drag bounds follow the measured content; resizes keep the current page in place.
  useIsomorphicLayoutEffect(() => {
    const update = () => {
      setBounds({ min: -measure().maxOffset, max: 0 });
      snapTo(pageRef.current, false);
    };
    update();
    if (typeof ResizeObserver === "undefined" || !containerRef.current) return;
    const observer = new ResizeObserver(update);
    observer.observe(containerRef.current);
    if (trackRef.current) observer.observe(trackRef.current);
    return () => observer.disconnect();
  }, [direction, gap, pages.length, contentWidth, contentHeight]);

  // A new `currentPage` prop moves to that page.
  const mounted = useRef(false);
  useEffect(() => {
    const index = boundedPage(currentPage, pages.length);
    if (mounted.current) {
      changePage(index);
      snapTo(index, animateCurrentPageUpdate);
    }
    mounted.current = true;
  }, [currentPage]);

  // Wheel: one page per gesture.
  useEffect(() => {
    const element = containerRef.current;
    if (!element || !wheelEnabled) return;
    let locked = false;
    const onWheel = (event: WheelEvent) => {
      const delta = horizontal && Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      if (Math.abs(delta) < 4) return;
      event.preventDefault();
      if (locked) return;
      locked = true;
      setTimeout(() => (locked = false), 500);
      const index = boundedPage(pageRef.current + Math.sign(delta), pages.length);
      if (pageRef.current + Math.sign(delta) !== index) return;
      changePage(index);
      snapTo(index, true);
    };
    element.addEventListener("wheel", onWheel, { passive: false });
    return () => element.removeEventListener("wheel", onWheel);
  }, [wheelEnabled, horizontal, pages.length]);

  /** Nearest page to where the drag would come to rest; without momentum at most one page from where it started. */
  const pageAfterDrag = (start: number, velocity: number) => {
    const { starts } = measure();
    if (starts.length === 0) return 0;
    const restingAt = start + 0.8 * velocity; // motion's inertia: power 0.8
    const byDistance = (position: number) => starts.map((page, index) => ({ index, distance: Math.abs(page + position) })).sort((a, b) => a.distance - b.distance);
    if (momentum) return byDistance(restingAt)[0].index;
    const candidates = byDistance(start).slice(0, 2).map(({ index }) => index);
    return candidates.sort((a, b) => Math.abs(starts[a] + restingAt) - Math.abs(starts[b] + restingAt))[0];
  };

  const sides = [paddingTop, paddingRight, paddingBottom, paddingLeft].map((side) => side ?? padding);
  const stretchWidth = contentWidth === "stretch";
  const stretchHeight = contentHeight === "stretch";
  return (
    <Frame
      preserve3d={false}
      {...rest}
      {...(__fromCodeComponentNode && !rest.__fromCanvasComponent ? { width: "100%", height: "100%" } : {})}
      background={background}
      componentType="PageWrapper"
      style={{ pointerEvents: undefined, ...style, overflow }}
      ref={setRef}
    >
      <motion.div
        data-component-type="Page"
        ref={trackRef}
        drag={dragEnabled && pages.length > 1 ? axis : false}
        dragDirectionLock={directionLock}
        dragConstraints={horizontal ? { left: bounds.min, right: bounds.max } : { top: bounds.min, bottom: bounds.max }}
        dragMomentum={false}
        onDragStart={(event, info) => {
          offset.stop();
          onScrollStart?.(info);
          onDragStart?.(event, info);
        }}
        onDrag={(event, info) => {
          onScroll?.(info);
          onDrag?.(event, info);
        }}
        onDragEnd={(event, info) => {
          const velocity = info.velocity[axis];
          const index = pageAfterDrag(offset.get(), velocity);
          changePage(index);
          onDragEnd?.(event, info);
          snapTo(index, true, velocity);
        }}
        style={{
          [axis]: offset,
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: horizontal ? "row" : "column",
          padding: sides.map((side) => `${side}px`).join(" "),
          transformStyle: "preserve-3d",
        }}
      >
        {pages.map((child, index) => (
          <div
            key={child.key ?? index}
            data-component-type="PageContentWrapper"
            style={{
              position: "relative",
              flex: "0 0 auto",
              display: "flex",
              flexDirection: horizontal ? "row" : "column",
              alignItems: flexAlign(alignment),
              width: stretchWidth || !horizontal ? "100%" : "auto",
              height: stretchHeight || horizontal ? "100%" : "auto",
              [horizontal ? "marginRight" : "marginBottom"]: index === pages.length - 1 ? 0 : gap,
            }}
          >
            {cloneElement(child, {
              ...(stretchWidth ? { width: "100%" } : {}),
              ...(stretchHeight ? { height: "100%" } : {}),
              style: { ...child.props.style, position: "relative", left: undefined, right: undefined, top: undefined, bottom: undefined },
            })}
          </div>
        ))}
      </motion.div>
    </Frame>
  );
});

let flexboxGapSupported: boolean | undefined;
let flexboxGapChecked = false;

/** Whether this browser lays out `gap` in flex containers (measured once, as the original runtime does). */
function isFlexboxGapSupported(): boolean {
  if (flexboxGapSupported !== undefined) return flexboxGapSupported;
  const probe = document.createElement("div");
  Object.assign(probe.style, { position: "absolute", display: "flex", flexDirection: "column", rowGap: "1px" });
  probe.appendChild(document.createElement("div"));
  probe.appendChild(document.createElement("div"));
  document.body.appendChild(probe);
  const supported = probe.scrollHeight === 1;
  probe.parentNode?.removeChild(probe);
  flexboxGapSupported = supported;
  return supported;
}

/** Once per page: marks <body> `flexbox-gap-not-supported` (base.css then spaces legacy stacks with margins). */
export function installFlexboxGapWorkaroundIfNeeded(): void {
  if (flexboxGapChecked) return;
  flexboxGapChecked = true;
  if (!isFlexboxGapSupported()) document.body.classList.add("flexbox-gap-not-supported");
}

let libraryFeatures: Record<string, unknown> = {};

/** The publish's library feature flags (autobahnNavigation, motionDivToDiv, …), set once by the entry. */
export function setLibraryFeatures(features: Record<string, unknown>): void {
  libraryFeatures = features;
}

/** The library feature flags the entry set. */
export function getLibraryFeatures(): Record<string, unknown> {
  return libraryFeatures;
}

const LibraryFeaturesContext = createContext<Record<string, unknown> | undefined>(undefined);
LibraryFeaturesContext.displayName = "LibraryFeaturesContext";

/** The later form of setLibraryFeatures: the entry provides the publish's feature flags to the tree. */
export const LibraryFeaturesProvider = LibraryFeaturesContext.Provider;

/** The feature flags provided above (or those set with setLibraryFeatures). */
export function useLibraryFeatures(): Record<string, unknown> {
  return useContext(LibraryFeaturesContext) ?? libraryFeatures;
}
