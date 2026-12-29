"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, FocusEvent, PointerEvent as ReactPointerEvent } from "react";
import { addPropertyControls, ControlType, useIsStaticRenderer } from "@/deframer";

// "Everything at the house" on Home: eight places as the panes of one window.
// At rest every pane shows its own place. Resting on a pane turns the whole window
// into that place, seen through the glazing bars, pane by pane outward from the one
// under the pointer; its name, hours and line appear under the window. Leaving turns
// every pane back. The panes come in one after another as the window scrolls into view.
// Section heading and description stay native text above this component.

type Photo = { src?: string; srcSet?: string; alt?: string };
type Place = { photo: Photo; name: string; line: string; hours: string };

interface WindowPanesProps {
  place1Photo?: Photo;
  place1Name?: string;
  place1Line?: string;
  place1Hours?: string;
  place2Photo?: Photo;
  place2Name?: string;
  place2Line?: string;
  place2Hours?: string;
  place3Photo?: Photo;
  place3Name?: string;
  place3Line?: string;
  place3Hours?: string;
  place4Photo?: Photo;
  place4Name?: string;
  place4Line?: string;
  place4Hours?: string;
  place5Photo?: Photo;
  place5Name?: string;
  place5Line?: string;
  place5Hours?: string;
  place6Photo?: Photo;
  place6Name?: string;
  place6Line?: string;
  place6Hours?: string;
  place7Photo?: Photo;
  place7Name?: string;
  place7Line?: string;
  place7Hours?: string;
  place8Photo?: Photo;
  place8Name?: string;
  place8Line?: string;
  place8Hours?: string;
  paneFont?: CSSProperties & {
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
  nameFont?: CSSProperties & {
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
  hoursFont?: CSSProperties & {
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
  lineFont?: CSSProperties & {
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
  tabletNameSize?: number;
  phoneNameSize?: number;
  textColor?: string;
  secondaryColor?: string;
  labelColor?: string;
  paneColor?: string;
  shade?: string;
  clear?: string;
  barWidth?: number;
  entrance?: boolean;
  canvasPlace?: number;
  style?: CSSProperties;

  // Given by instances, though the component no longer has them (unused).
  name?: any;
}

const EASE = "cubic-bezier(0.25, 1, 0.5, 1)";
const TURN = 500; // ms each pane takes to turn
const RIPPLE = 60; // ms between panes, per pane of distance
const SERIF = `"Newsreader", "Georgia", serif`;
const SANS = `"Hanken Grotesk", "Helvetica Neue", sans-serif`;
// The component sits inside the section's padded content, so tiers follow its own width:
// desktop content is 1120+, tablet 730–1119, phone below that
const TABLET = 1100;
const PHONE = 700;

// Shown until a photo is picked for a place, so a fresh instance never renders empty
const DEFAULTS: {
  name: string;
  line: string;
  hours: string;
  src: string;
  alt: string;
}[] = [
  {
    name: "The pool",
    line: "Salt water, 20 metres, among the olive trees.",
    hours: "8 am to 8 pm",
    src: "https://framerusercontent.com/images/OpatmveXK0gisTCTDrrGvffd0.webp",
    alt: "Stone pool beside the farmhouse",
  },
  {
    name: "Bath house",
    line: "A warm pool, steam and treatments in the old oil vaults.",
    hours: "7 am to 9 pm",
    src: "https://framerusercontent.com/images/nEo2s2nudyEMs4DhVPaVMiCyBI.webp",
    alt: "Vaulted dome of the bath house",
  },
  {
    name: "Olive grove walks",
    line: "Two marked loops through 900 old trees.",
    hours: "3 and 7 km",
    src: "https://framerusercontent.com/images/lLCGY1odAMGPm5vNiNSL8wNbNE.webp",
    alt: "Path through an arch of old olive trees",
  },
  {
    name: "Bicycles",
    line: "White roads to the sea and the old towns.",
    hours: "Free for guests",
    src: "https://framerusercontent.com/images/E5Bsl3cFkuUlnJtTMIwbBU9U4c.webp",
    alt: "Country lane between dry stone walls at sunset",
  },
  {
    name: "Beach club",
    line: "Umbrellas, a cool towel and lunch by the water.",
    hours: "15 minutes by car",
    src: "https://framerusercontent.com/images/gLxk0BfyTn6Ogork0QziX6j6ik.webp",
    alt: "Clear water beside a wooden jetty",
  },
  {
    name: "Cooking lessons",
    line: "Pick in the garden, then make orecchiette with the chef.",
    hours: "Thursdays at 5 pm",
    src: "https://framerusercontent.com/images/tsbrO9OcZlVM6xii69rh2IzvZQ.webp",
    alt: "Hands shaping dough at the cooking class",
  },
  {
    name: "Cooking lessons",
    line: "Pick in the garden, then make orecchiette with the chef.",
    hours: "Thursdays at 5 pm",
    src: "https://framerusercontent.com/images/tsbrO9OcZlVM6xii69rh2IzvZQ.webp",
    alt: "Hands shaping dough at the cooking class",
  },
  {
    name: "Cooking lessons",
    line: "Pick in the garden, then make orecchiette with the chef.",
    hours: "Thursdays at 5 pm",
    src: "https://framerusercontent.com/images/tsbrO9OcZlVM6xii69rh2IzvZQ.webp",
    alt: "Hands shaping dough at the cooking class",
  },
];

const CLOSED = 0;
const OPEN = 1;

function placesFrom(p: WindowPanesProps): Place[] {
  const raw = p as unknown as Record<string, unknown>;
  return DEFAULTS.map((d, i) => {
    const n = i + 1;
    const photo = (raw[`place${n}Photo`] as Photo | undefined) || undefined;
    return {
      photo: photo?.src ? photo : { src: d.src, alt: d.alt },
      name: (raw[`place${n}Name`] as string) ?? d.name,
      line: (raw[`place${n}Line`] as string) ?? d.line,
      hours: (raw[`place${n}Hours`] as string) ?? d.hours,
    };
  });
}

function reducedMotion() {
  return typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

export default function WindowPanes(props: WindowPanesProps) {
  const {
    paneFont,
    nameFont,
    hoursFont,
    lineFont,
    tabletNameSize,
    phoneNameSize,
    textColor,
    secondaryColor,
    labelColor,
    paneColor,
    shade,
    clear,
    barWidth,
    entrance,
    canvasPlace,
    style,
  } = props;
  const places = placesFrom(props);
  const isStatic = useIsStaticRenderer();

  const rootRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const paneRefs = useRef<(HTMLDivElement | null)[]>([]);
  const sliceRefs = useRef<(HTMLDivElement | null)[][]>(places.map(() => []));
  const current = useRef(-1);
  const lastPointer = useRef("mouse");

  const [width, setWidth] = useState(1120);
  const [box, setBox] = useState<{
    w: number;
    h: number;
    offs: { x: number; y: number }[];
  }>({ w: 0, h: 0, offs: [] });
  const [revealed, setRevealed] = useState(false);
  const [armed, setArmed] = useState(false); // slices are only loaded once the window is near the screen
  const [lit, setLit] = useState(-1);
  const [detail, setDetail] = useState(-1);
  const [fading, setFading] = useState(false);

  const frozen = isStatic;
  const cols = width >= PHONE ? 4 : 2;
  const rows = 8 / cols;
  const tier = width >= TABLET ? "desktop" : width >= PHONE ? "tablet" : "phone";
  const height =
    cols === 4
      ? Math.round(Math.min(660, Math.max(400, width * 0.5)))
      : Math.round(Math.min(760, Math.max(520, width * 1.7)));
  const bar = tier === "phone" ? Math.max(2, barWidth - 2) : barWidth;
  const shown = frozen ? (canvasPlace > 0 ? canvasPlace - 1 : -1) : lit;
  const detailShown = frozen ? shown : detail;

  // Size follows the component's own width
  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => {
      const w = Math.round(root.clientWidth);
      setWidth((old) => (old === w ? old : w));
    });
    ro.observe(root);
    return () => ro.disconnect();
  }, []);

  // Where each pane sits in the window, so its slices line up into one picture
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || typeof ResizeObserver === "undefined") return;
    const measure = () => {
      const w = grid.clientWidth;
      const h = grid.clientHeight;
      const offs = paneRefs.current.map((p) => ({
        x: p ? p.offsetLeft : 0,
        y: p ? p.offsetTop : 0,
      }));
      setBox((old) =>
        old.w === w &&
        old.h === h &&
        old.offs.length === offs.length &&
        old.offs.every((o, i) => o.x === offs[i].x && o.y === offs[i].y)
          ? old
          : { w, h, offs },
      );
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(grid);
    return () => ro.disconnect();
  }, [cols]);

  // Panes come in one after another when the window scrolls into view
  useEffect(() => {
    if (frozen) return;
    const grid = gridRef.current;
    if (!grid) return;
    if (!entrance || reducedMotion() || typeof IntersectionObserver === "undefined") {
      setRevealed(true);
      setArmed(true);
      return;
    }
    const near = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setArmed(true);
          near.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );
    const view = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setRevealed(true);
          view.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    near.observe(grid);
    view.observe(grid);
    return () => {
      near.disconnect();
      view.disconnect();
    };
  }, [frozen, entrance]);

  // The words under the window fade out, change and fade back in
  useEffect(() => {
    if (frozen || lit === detail) return;
    setFading(true);
    const t = window.setTimeout(() => {
      setDetail(lit);
      setFading(false);
    }, 160);
    return () => window.clearTimeout(t);
  }, [lit, detail, frozen]);

  const turn = useCallback(
    (k: number) => {
      if (k === current.current) return;
      const from = current.current;
      current.current = k;
      setArmed(true);
      setLit(k);
      const reduce = reducedMotion();
      const origin = k >= 0 ? k : from;
      sliceRefs.current.forEach((slices, i) => {
        const d =
          reduce || origin < 0
            ? 0
            : (Math.abs((i % cols) - (origin % cols)) +
                Math.abs(Math.floor(i / cols) - Math.floor(origin / cols))) *
              RIPPLE;
        const t = reduce ? 0 : TURN;
        slices.forEach((s, j) => {
          if (!s) return;
          if (j === k) {
            // this pane turns to the new place, on top
            s.style.zIndex = "3";
            s.style.transition = `opacity ${t}ms ${EASE} ${d}ms`;
            s.style.opacity = String(OPEN);
          } else if (s.style.opacity === String(OPEN)) {
            if (k >= 0) {
              // the old place stays underneath until the new one has covered it
              s.style.zIndex = "2";
              s.style.transition = `opacity 0s linear ${d + t}ms`;
            } else {
              s.style.transition = `opacity ${t}ms ${EASE} ${d}ms`;
            }
            s.style.opacity = String(CLOSED);
          }
        });
      });
    },
    [cols],
  );

  // Panes re-flow between 4 × 2 and 2 × 4, so start from rest
  useEffect(() => {
    current.current = -1;
    setLit(-1);
    sliceRefs.current.forEach((slices) =>
      slices.forEach((s) => {
        if (!s) return;
        s.style.transition = "none";
        s.style.opacity = String(CLOSED);
      }),
    );
  }, [cols]);

  // A hover that came before the slices existed plays once they are there
  useEffect(() => {
    if (!armed || box.w === 0 || current.current < 0) return;
    const k = current.current;
    if (sliceRefs.current[0]?.[k]?.style.opacity === String(OPEN)) return;
    current.current = -1;
    turn(k);
  }, [armed, box.w, turn]);

  const onPaneEnter = (i: number) => (e: ReactPointerEvent) => {
    if (e.pointerType === "mouse") turn(i);
  };
  const onPaneDown = (e: ReactPointerEvent) => {
    lastPointer.current = e.pointerType;
  };
  // Touch: tap a pane to look through it, tap it again to close
  const onPaneClick = (i: number) => () => {
    if (lastPointer.current === "mouse") turn(i);
    else turn(current.current === i ? -1 : i);
  };
  const onGridLeave = (e: ReactPointerEvent) => {
    if (e.pointerType === "mouse") turn(-1);
  };
  const onGridBlur = (e: FocusEvent) => {
    if (!gridRef.current?.contains(e.relatedTarget as Node)) turn(-1);
  };

  const font = (f: CSSProperties | undefined, fallback: CSSProperties, size?: number): CSSProperties => {
    const merged: CSSProperties = { ...fallback, ...(f || {}) };
    if (size !== undefined) merged.fontSize = size;
    return merged;
  };
  const px = (v: CSSProperties["fontSize"], fb: number) =>
    typeof v === "number" ? v : parseFloat(String(v ?? "")) || fb;
  // Caption and Body 1 are one pixel smaller on phones
  const small = (f: CSSProperties | undefined, fb: number) =>
    tier === "phone" ? px(f?.fontSize, fb) - 1 : undefined;
  const nameSize = tier === "desktop" ? undefined : tier === "tablet" ? tabletNameSize : phoneNameSize;

  const paneStyle = font(
    paneFont,
    {
      fontFamily: SANS,
      fontWeight: 300,
      fontSize: 15,
      lineHeight: "1.3em",
    },
    small(paneFont, 15),
  );
  const nameStyle = font(
    nameFont,
    {
      fontFamily: SERIF,
      fontWeight: 300,
      fontSize: 30,
      lineHeight: "1.15em",
      letterSpacing: "-0.01em",
    },
    nameSize,
  );
  const hoursStyle = font(
    hoursFont,
    {
      fontFamily: SANS,
      fontWeight: 300,
      fontSize: 15,
      lineHeight: "1.45em",
    },
    small(hoursFont, 15),
  );
  const lineStyle = font(
    lineFont,
    {
      fontFamily: SANS,
      fontWeight: 300,
      fontSize: 17,
      lineHeight: "1.6em",
    },
    small(lineFont, 17),
  );
  const nPx = px(nameStyle.fontSize, 30);
  const hPx = px(hoursStyle.fontSize, 15);
  const lPx = px(lineStyle.fontSize, 17);
  // Room for a name, the hours and the line (two lines of it on phones), so nothing below jumps
  const detailHeight = Math.ceil(nPx * 1.15 + hPx * 1.45 + lPx * 1.6 * (tier === "phone" ? 2 : 1) + 8);
  const gapAbove = tier === "desktop" ? 32 : tier === "tablet" ? 28 : 20;

  const show = revealed || frozen;
  const paneDelay = (i: number) => 0.1 + ((i % cols) + Math.floor(i / cols)) * 0.08;
  const lastDelay = 0.1 + (cols - 1 + rows - 1) * 0.08;
  const d = detailShown >= 0 ? places[detailShown] : null;
  const open = frozen ? shown >= 0 : lit >= 0;

  return (
    <div
      ref={rootRef}
      style={{
        position: "relative",
        width: "100%",
        ...style,
        height: "auto",
      }}
    >
      <div
        ref={gridRef}
        onPointerLeave={onGridLeave}
        onBlur={onGridBlur}
        style={{
          position: "relative",
          display: "grid",
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
          gridTemplateRows: `repeat(${rows}, 1fr)`,
          gap: bar,
          height,
        }}
      >
        {places.map((p, i) => (
          <div
            key={i}
            ref={(el) => {
              paneRefs.current[i] = el;
            }}
            tabIndex={0}
            onPointerEnter={onPaneEnter(i)}
            onPointerDown={onPaneDown}
            onClick={onPaneClick(i)}
            onFocus={(e) => {
              // keyboard focus only; a tap also focuses, and its click decides
              if ((e.target as HTMLElement).matches?.(":focus-visible")) turn(i);
            }}
            style={{
              position: "relative",
              overflow: "hidden",
              background: paneColor,
              cursor: "default",
              outlineOffset: -3,
              opacity: show ? 1 : 0,
              transform: show ? "none" : "translateY(24px)",
              transition: frozen
                ? "none"
                : `opacity 0.6s ${EASE} ${paneDelay(i)}s, transform 0.6s ${EASE} ${paneDelay(i)}s`,
            }}
          >
            <img
              src={p.photo.src}
              srcSet={p.photo.srcSet}
              sizes={`${Math.ceil(width / cols)}px`}
              alt={p.photo.alt || ""}
              draggable={false}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
                transform: !frozen && lit === i ? "scale(1)" : "scale(1.05)",
                transition: `transform 1.2s ${EASE}`,
              }}
            />
            {(armed || frozen) &&
              box.w > 0 &&
              places.map((q, j) => (
                <div
                  key={j}
                  ref={(el) => {
                    sliceRefs.current[i][j] = el;
                  }}
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    inset: 0,
                    overflow: "hidden",
                    opacity: frozen ? (shown === j ? 1 : 0) : CLOSED,
                    zIndex: frozen && shown === j ? 3 : undefined,
                  }}
                >
                  <img
                    src={q.photo.src}
                    srcSet={q.photo.srcSet}
                    sizes={`${Math.ceil(box.w)}px`}
                    alt=""
                    draggable={false}
                    style={{
                      position: "absolute",
                      maxWidth: "none",
                      width: box.w,
                      height: box.h,
                      left: -(box.offs[i]?.x ?? 0),
                      top: -(box.offs[i]?.y ?? 0),
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                </div>
              ))}
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 0,
                height: "50%",
                zIndex: 9,
                pointerEvents: "none",
                // two layers of the shade: dense right under the label, gone by mid-pane
                background: `linear-gradient(to top, ${shade}, ${clear}), linear-gradient(to top, ${shade}, ${clear} 55%)`,
                // while a place is open only its own pane keeps a shade, so the view isn't striped
                opacity: shown >= 0 && shown !== i ? 0 : 1,
                transition: `opacity 0.35s ${EASE}`,
              }}
            />
            <h3
              style={{
                ...paneStyle,
                position: "absolute",
                left: tier === "phone" ? 12 : 18,
                right: 12,
                bottom: tier === "phone" ? 12 : 14,
                zIndex: 10,
                margin: 0,
                color: labelColor,
                textAlign: "left",
                opacity: shown >= 0 && shown !== i ? 0 : 1,
                transition: `opacity 0.35s ${EASE}`,
              }}
            >
              {p.name}
            </h3>
          </div>
        ))}
      </div>
      {/* Under the window: closed at rest, opens smoothly while a place is shown */}
      <div
        style={{
          display: "grid",
          gridTemplateRows: open ? "1fr" : "0fr",
          transition: frozen ? "none" : `grid-template-rows 0.45s ${EASE}`,
        }}
      >
        <div style={{ overflow: "hidden", minHeight: 0 }}>
          <div
            aria-live="polite"
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: 2,
              paddingTop: gapAbove,
              boxSizing: "border-box",
              minHeight: detailHeight + gapAbove,
              opacity: show && open && !fading ? 1 : 0,
              transform: show ? "none" : "translateY(24px)",
              transition: frozen
                ? "none"
                : fading
                  ? `opacity 0.16s ${EASE}`
                  : `opacity 0.3s ${EASE} ${revealed && detail === -1 && lit === -1 ? lastDelay + 0.12 : 0}s, transform 0.6s ${EASE} ${lastDelay + 0.12}s`,
            }}
          >
            {d ? (
              <>
                <p
                  style={
                    {
                      ...nameStyle,
                      margin: 0,
                      color: textColor,
                      textWrap: "balance",
                    } as CSSProperties
                  }
                >
                  {d.name}
                </p>
                <span
                  style={{
                    ...hoursStyle,
                    color: secondaryColor,
                  }}
                >
                  {d.hours}
                </span>
                <p
                  style={
                    {
                      ...lineStyle,
                      margin: "4px 0 0",
                      color: secondaryColor,
                      maxWidth: 560,
                      textWrap: "balance",
                    } as CSSProperties
                  }
                >
                  {d.line}
                </p>
              </>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

const placeControls: Record<string, any> = {};
DEFAULTS.forEach((d, i) => {
  const n = i + 1;
  placeControls[`place${n}Photo`] = {
    type: ControlType.ResponsiveImage,
    title: `Place ${n} photo`,
  };
  placeControls[`place${n}Name`] = {
    type: ControlType.String,
    title: `Place ${n} name`,
    defaultValue: d.name,
  };
  placeControls[`place${n}Line`] = {
    type: ControlType.String,
    title: `Place ${n} line`,
    defaultValue: d.line,
    displayTextArea: true,
  };
  placeControls[`place${n}Hours`] = {
    type: ControlType.String,
    title: `Place ${n} hours`,
    defaultValue: d.hours,
  };
});

addPropertyControls(WindowPanes, {
  ...placeControls,
  paneFont: {
    type: ControlType.Font,
    title: "Pane font",
    controls: "extended",
    defaultFontType: "sans-serif",
    defaultValue: { fontSize: "15px", lineHeight: "1.3em" },
  },
  nameFont: {
    type: ControlType.Font,
    title: "Name font",
    controls: "extended",
    defaultFontType: "serif",
    defaultValue: {
      fontSize: "30px",
      lineHeight: "1.15em",
      letterSpacing: "-0.01em",
    },
  },
  hoursFont: {
    type: ControlType.Font,
    title: "Hours font",
    controls: "extended",
    defaultFontType: "sans-serif",
    defaultValue: { fontSize: "15px", lineHeight: "1.45em" },
  },
  lineFont: {
    type: ControlType.Font,
    title: "Line font",
    controls: "extended",
    defaultFontType: "sans-serif",
    defaultValue: { fontSize: "17px", lineHeight: "1.6em" },
  },
  tabletNameSize: {
    type: ControlType.Number,
    title: "Tablet name size",
    defaultValue: 26,
    min: 12,
    max: 80,
    step: 1,
    unit: "px",
  },
  phoneNameSize: {
    type: ControlType.Number,
    title: "Phone name size",
    defaultValue: 22,
    min: 12,
    max: 80,
    step: 1,
    unit: "px",
  },
  textColor: {
    type: ControlType.Color,
    title: "Text",
    defaultValue: "#1C1713",
  },
  secondaryColor: {
    type: ControlType.Color,
    title: "Secondary",
    defaultValue: "#4D443C",
  },
  labelColor: {
    type: ControlType.Color,
    title: "Pane label",
    defaultValue: "#FBF5EC",
  },
  paneColor: {
    type: ControlType.Color,
    title: "Pane",
    defaultValue: "#ECE5DA",
  },
  shade: {
    type: ControlType.Color,
    title: "Shade",
    defaultValue: "rgba(30, 22, 15, 0.6)",
  },
  clear: {
    type: ControlType.Color,
    title: "Shade end",
    defaultValue: "rgba(30, 22, 15, 0)",
  },
  barWidth: {
    type: ControlType.Number,
    title: "Glazing bars",
    defaultValue: 6,
    min: 0,
    max: 24,
    step: 1,
    unit: "px",
  },
  entrance: {
    type: ControlType.Boolean,
    title: "Entrance",
    defaultValue: true,
  },
  canvasPlace: {
    type: ControlType.Number,
    title: "Canvas place",
    description: "0 shows the window at rest on the canvas; 1–8 shows that place through the whole window.",
    defaultValue: 0,
    min: 0,
    max: 8,
    step: 1,
    displayStepper: true,
  },
});
