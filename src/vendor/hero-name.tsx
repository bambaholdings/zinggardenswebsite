"use client";

import * as React from "react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { addPropertyControls, ControlType, useIsStaticRenderer } from "@/deframer";
import { motion, useInView, useReducedMotion } from "motion/react";

interface HeroNameProps {
  text?: string;
  font?: React.CSSProperties & {
    fontFamily?: string;
    fontWeight?: number | string;
    fontStyle?: string;
    fontSize?: string | number;
    letterSpacing?: string | number;
    lineHeight?: string | number;
    textAlign?: any;
    fontFeatureSettings?: string;
    fontVariationSettings?: string;
  };
  color?: string;
  tag?: "p" | "div" | "span";
  trigger?: "load" | "inView" | "end";
  distance?: number;
  delay?: number;
  duration?: number;
  stagger?: number;
  rise?: number;
  style?: React.CSSProperties;

  // Given by instances, though the component no longer has them (unused).
  name?: any;
}

const FALLBACK: React.CSSProperties = {
  fontFamily: '"Cormorant Garamond", serif',
  fontWeight: 300,
  letterSpacing: "0.04em",
  lineHeight: "0.8em",
};

// Rough width of a short capitalised name in ems, used until the real font is measured
const ESTIMATE_EM = 3.3;

const CORMORANT_300 =
  "https://fonts.gstatic.com/s/cormorantgaramond/v21/co3umX5slCNuHLi8bLeY9MK7whWMhyjypVO7abI26QOD_qE6GnbEi_s4Mfs.woff2";

// Declared in the component itself so the Light cut exists in every document,
// including the Framer canvas sandbox, which otherwise falls back to a system serif
const FONT_FACE = `@font-face{font-family:"Cormorant Garamond";font-style:normal;font-weight:300;font-display:swap;src:url(${CORMORANT_300}) format("woff2")}`;

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Fits the name to the full width of its box and reveals it letter by letter,
 * each letter rising out of its own baseline.
 *
 */
function HeroName(
  props: HeroNameProps & {
    [
      ControlDefaultKey in
        | "text"
        | "color"
        | "tag"
        | "trigger"
        | "distance"
        | "delay"
        | "duration"
        | "stagger"
        | "rise"
    ]-?: HeroNameProps[ControlDefaultKey] extends infer ControlDefaultValue
      ? ControlDefaultValue extends undefined
        ? never
        : ControlDefaultValue
      : never;
  },
) {
  const {
    text = "BOUTIQUE HOMES",
    font,
    color = "#FBF5EC",
    tag = "p",
    trigger = "load",
    distance = 400,
    delay = 0.3,
    duration = 0.9,
    stagger = 0.08,
    rise = 110,
    style,
  } = props;

  const isStatic = useIsStaticRenderer();
  const reduced = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(rootRef, { once: true, amount: 0.3 });
  const [em, setEm] = useState<number | null>(null);
  const [boxWidth, setBoxWidth] = useState(0);
  const [atEnd, setAtEnd] = useState(false);

  const { fontSize: _ignored, ...type } = {
    ...FALLBACK,
    ...(font || {}),
  } as React.CSSProperties;
  const letters = Array.from(text || "");
  const animate = !isStatic && !reduced;

  // Measure the name at 1000px in the chosen font; the ratio is width independent
  useIsoLayoutEffect(() => {
    let cancelled = false;
    const read = () => {
      const el = measureRef.current;
      if (!el || cancelled) return;
      // offsetWidth is layout size, so the Framer canvas zoom doesn't skew it
      const w = el.offsetWidth;
      if (w > 0) setEm(w / 1000);
    };
    read();
    const fonts = typeof document !== "undefined" ? document.fonts : undefined;
    if (fonts) {
      const spec = `${type.fontStyle || "normal"} ${type.fontWeight || 400} 100px ${type.fontFamily}`;
      fonts.load(spec, text).then(read, read);
      fonts.ready.then(read);
      fonts.addEventListener("loadingdone", read);
    }
    return () => {
      cancelled = true;
      if (fonts) fonts.removeEventListener("loadingdone", read);
    };
  }, [text, type.fontFamily, type.fontWeight, type.fontStyle, type.letterSpacing]);

  // Size from the box's layout width (zoom independent); cqw only until it is known
  useIsoLayoutEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const update = () => setBoxWidth(el.offsetWidth);
    update();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const size = boxWidth > 0 ? `${boxWidth / (em || ESTIMATE_EM)}px` : `${100 / (em || ESTIMATE_EM)}cqw`;
  // "Page end" is for a name held at the foot of the page (a pinned footer), which is always in view:
  // it plays once the reader is within the set distance of the bottom of the page
  useEffect(() => {
    if (trigger !== "end" || atEnd || typeof window === "undefined") return;
    const check = () => {
      const bottom = window.scrollY + window.innerHeight;
      if (bottom >= document.documentElement.scrollHeight - distance) setAtEnd(true);
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [trigger, distance, atEnd]);

  const started = trigger === "load" || (trigger === "inView" ? inView : atEnd);
  const play = em !== null && started;
  const Tag = tag as any;

  const word = (measure: boolean) =>
    letters.map((ch, i) => {
      const last = i === letters.length - 1;
      const glyph = ch === " " ? " " : ch;
      const spacing = last ? { letterSpacing: 0 } : null;
      if (measure || !animate) {
        return (
          <span key={i} style={{ display: "inline-block", ...spacing }}>
            {glyph}
          </span>
        );
      }
      return (
        <span
          key={i}
          aria-hidden="true"
          style={{
            display: "inline-block",
            overflow: "hidden",
            verticalAlign: "top",
            paddingTop: "0.14em",
            marginTop: "-0.14em",
            paddingBottom: "0.06em",
            marginBottom: "-0.06em",
            ...spacing,
          }}
        >
          <motion.span
            style={{
              display: "inline-block",
              willChange: "transform",
            }}
            initial={{ y: `${rise}%` }}
            animate={{ y: play ? "0%" : `${rise}%` }}
            transition={{
              duration,
              ease: [0.25, 1, 0.5, 1] as [number, number, number, number],
              delay: delay + i * stagger,
            }}
          >
            {glyph}
          </motion.span>
        </span>
      );
    });

  return (
    <div
      ref={rootRef}
      style={
        {
          ...style,
          position: "relative",
          containerType: "inline-size",
          width: "100%",
        } as React.CSSProperties
      }
    >
      <style>{FONT_FACE}</style>
      <span
        ref={measureRef}
        aria-hidden="true"
        style={{
          ...type,
          position: "absolute",
          left: 0,
          top: 0,
          fontSize: 1000,
          whiteSpace: "nowrap",
          visibility: "hidden",
          pointerEvents: "none",
        }}
      >
        {word(true)}
      </span>
      <Tag
        aria-label={animate ? text : undefined}
        style={{
          ...type,
          margin: 0,
          fontSize: size,
          color,
          whiteSpace: "nowrap",
          textAlign: "left",
        }}
      >
        {word(false)}
      </Tag>
    </div>
  );
}
declare namespace HeroName {
  type ControlDefaultCheck<
    T extends {
      [
        ControlDefaultKey in
          | "text"
          | "color"
          | "tag"
          | "trigger"
          | "distance"
          | "delay"
          | "duration"
          | "stagger"
          | "rise"
      ]-?: HeroNameProps[ControlDefaultKey] extends infer ControlDefaultValue
        ? ControlDefaultValue extends undefined
          ? never
          : ControlDefaultValue
        : never;
    },
  > = T;
  type ControlDefaultValues = ControlDefaultCheck<{
    text: "CALCE";
    color: "#FBF5EC";
    tag: "p";
    trigger: "load";
    distance: 400;
    delay: 0.3;
    duration: 0.9;
    stagger: 0.08;
    rise: 110;
  }>;
  let defaultProps: {
    [
      ControlDefaultKey in
        | "text"
        | "color"
        | "tag"
        | "trigger"
        | "distance"
        | "delay"
        | "duration"
        | "stagger"
        | "rise"
    ]-?: HeroNameProps[ControlDefaultKey] extends infer ControlDefaultValue
      ? ControlDefaultValue extends undefined
        ? never
        : ControlDefaultValue
      : never;
  };
}
export { HeroName as default };

addPropertyControls(HeroName, {
  // "name" is reserved: Framer passes the layer name under it
  text: { type: ControlType.String, title: "Name", defaultValue: "CALCE" },
  font: {
    type: ControlType.Font,
    title: "Font",
    controls: "extended",
    defaultFontType: "serif",
    displayFontSize: false,
    defaultValue: { letterSpacing: "0.04em", lineHeight: "0.8em" },
  },
  color: { type: ControlType.Color, title: "Color", defaultValue: "#FBF5EC" },
  tag: {
    type: ControlType.Enum,
    title: "Tag",
    options: ["p", "div", "span"],
    optionTitles: ["Paragraph", "Div", "Span"],
    defaultValue: "p",
  },
  trigger: {
    type: ControlType.Enum,
    title: "Start",
    options: ["load", "inView", "end"],
    optionTitles: ["On load", "In view", "Page end"],
    displaySegmentedControl: true,
    defaultValue: "load",
  },
  distance: {
    type: ControlType.Number,
    title: "Distance",
    description: "Plays when the reader is this close to the bottom of the page.",
    defaultValue: 400,
    min: 0,
    max: 1200,
    step: 10,
    unit: "px",
    hidden: (props: HeroNameProps) => props.trigger !== "end",
  },
  delay: {
    type: ControlType.Number,
    title: "Delay",
    defaultValue: 0.3,
    min: 0,
    max: 2,
    step: 0.05,
    unit: "s",
  },
  duration: {
    type: ControlType.Number,
    title: "Duration",
    defaultValue: 0.9,
    min: 0.2,
    max: 2,
    step: 0.05,
    unit: "s",
  },
  stagger: {
    type: ControlType.Number,
    title: "Stagger",
    defaultValue: 0.08,
    min: 0,
    max: 0.3,
    step: 0.01,
    unit: "s",
  },
  rise: {
    type: ControlType.Number,
    title: "Rise",
    defaultValue: 110,
    min: 0,
    max: 150,
    step: 5,
    unit: "%",
  },
});
