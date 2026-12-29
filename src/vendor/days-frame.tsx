"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { addPropertyControls, ControlType, useIsStaticRenderer } from "@/deframer";

type Photo = { src?: string; srcSet?: string; alt?: string };

interface Day {
  photo?: Photo;
  title?: string;
  place?: string;
  focusX: number;
  focusY: number;
}

interface DaysFrameProps {
  day1Photo?: Photo;
  day1Title?: string;
  day1Place?: string;
  day2Photo?: Photo;
  day2Title?: string;
  day2Place?: string;
  day3Photo?: Photo;
  day3Title?: string;
  day3Place?: string;
  day4Photo?: Photo;
  day4Title?: string;
  day4Place?: string;
  day5Photo?: Photo;
  day5Title?: string;
  day5Place?: string;
  day6Photo?: Photo;
  day6Title?: string;
  day6Place?: string;
  daysShown?: number;
  photoFocus?: string;
  showNumeral?: boolean;
  titleTag?: "h3" | "h4" | "p";
  titleFont?: CSSProperties & {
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
  placeFont?: CSSProperties & {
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
  numeralFont?: CSSProperties & {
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
  tabletTitleSize?: number;
  tabletPlaceSize?: number;
  phoneTitleSize?: number;
  phonePlaceSize?: number;
  stageColor?: string;
  textColor?: string;
  frameColor?: string;
  shade?: string;
  shadeSoft?: string;
  placeOpacity?: number;
  frameOpacity?: number;
  frameInset?: number;
  ruleGap?: number;
  cornerSize?: number;
  wordsInset?: number;
  wordsBottom?: number;
  titleWidth?: number;
  titleGap?: number;
  startWidth?: number;
  photoPush?: number;
  scrollPerDay?: number;
  endHold?: number;
  blindLanding?: number;
  smoothing?: number;
  minHeight?: number;
  canvasPosition?: number;
  style?: CSSProperties;

  // Also given by instances (property controls, layout):
  [control: string]: any;
}

const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
const SERIF = `"Newsreader", "Georgia", serif`;
const SANS = `"Hanken Grotesk", "Helvetica Neue", sans-serif`;
// Framer's breakpoints: the stage is full bleed, so its width is the screen width
const TABLET = 1200;
const PHONE = 810;
const ROMAN = ["I", "II", "III", "IV", "V", "VI"];

// Shown until a photo is picked for a day, so a fresh instance never renders empty
const FALLBACK_IMAGES = [
  "https://framerusercontent.com/images/hFQY4ZRixJR9ph3DRVCO4VBulo.webp",
  "https://framerusercontent.com/images/xC8qtIHxJ0i1rFKbJ0IOapOjGc.webp",
  "https://framerusercontent.com/images/cCgIXXBfgkFXPFPr1FSBMfetmg.webp",
  "https://framerusercontent.com/images/K2y8LirCE7llo59rzGSYxOo0Qog.webp",
  "https://framerusercontent.com/images/bGQrUEFe5vgaSYhde3BuEPcoiak.webp",
  "https://framerusercontent.com/images/OOg5RhumFgz0fO95Gey1Mezn4U.webp",
];

const DEFAULTS = [
  {
    title: "Morning swim",
    place: "The pool is quiet until ten, when breakfast ends",
    alt: "An open window onto the pool among the olive trees",
  },
  {
    title: "Olive harvest",
    place: "Pick with Marco in the groves every October",
    alt: "Hands sorting olives into a crate at harvest",
  },
  {
    title: "Lunch with Lucia",
    place: "Learn to make orecchiette in the old kitchen",
    alt: "Hands shaping fresh pasta on a floured table",
  },
  {
    title: "The sea",
    place: "Swim off the rocks, twenty minutes by car",
    alt: "A swimmer resting on the rocks above the Adriatic",
  },
  {
    title: "Sunset in the groves",
    place: "A five minute walk from the house",
    alt: "Old olive trees in the evening light",
  },
  {
    title: "Alberobello",
    place: "Dinner among the trulli, twenty-five minutes away",
    alt: "A lantern-lit lane in Alberobello at night",
  },
];

// Where each photo is cropped from, as "x y" pairs in %, one per day
const DEFAULT_FOCUS = "50 58, 50 60, 50 50, 64 50, 55 50, 50 62";

// Each photo covers the stage, and on phone and tablet the stage is taller than the photo, so the photo is
// drawn wider than the screen: the stage height times the photo's own shape. These sizes tell the browser that
// width, so it picks a sharp enough file from the srcSet instead of one sized for the screen width. The stage is
// the full screen width and max(100vh, Min height) tall, and the slow creep (grow) scales the photo up a little more.
// Framer's image URLs carry the original width and height; without them the photo stays at the screen width.
const coverSizes = (src: string | undefined, minHeight: number, grow: number) => {
  const w = Number(/[?&]width=(\d+)/.exec(src || "")?.[1]) || 0;
  const h = Number(/[?&]height=(\d+)/.exec(src || "")?.[1]) || 0;
  if (!w || !h) return "100vw";
  const a = w / h;
  const short = Math.round(a * minHeight * 100) / 100;
  return [
    // A screen shorter than Min height: the stage keeps Min height, so the photo is at least that height times its shape
    `(max-height: ${minHeight - 0.02}px) and (max-width: ${short}px) ${Math.ceil(short * grow)}px`,
    // A screen narrower than the photo's shape: the photo is drawn at the stage height times its shape
    `(max-aspect-ratio: ${w}/${h}) ${Math.ceil(a * 100 * grow)}vh`,
    // Otherwise the photo is as wide as the screen
    `${Math.ceil(100 * grow)}vw`,
  ].join(", ");
};

type Geo = { hold: number };

/**
 * Six days as framed full-bleed photos. A fine double rule runs around the whole picture, its corners
 * cut in with a quarter circle like a printed card, and stays still while the days change beneath it.
 * As the stage scrolls into view it opens from a framed width to edge to edge; then it pins, and each
 * next day draws down from the top like a blind. Each day's name, place and numeral live inside its own
 * photo, so the blind's edge passes down through them. Every photo creeps in slowly while on screen.
 *
 */
export default function DaysFrame(props: DaysFrameProps) {
  const {
    daysShown = 6,
    photoFocus = DEFAULT_FOCUS,
    showNumeral = true,
    titleTag = "h3",
    titleFont,
    placeFont,
    numeralFont,
    tabletTitleSize = 41,
    tabletPlaceSize = 22,
    phoneTitleSize = 30,
    phonePlaceSize = 17,
    stageColor = "#281D14",
    textColor = "#FBF5EC",
    frameColor = "",
    shade = "rgba(30, 22, 15, 0.6)",
    shadeSoft = "rgba(30, 22, 15, 0.3)",
    placeOpacity = 0.75,
    frameOpacity = 0,
    frameInset = 32,
    ruleGap = 5,
    cornerSize = 24,
    wordsInset = 88,
    wordsBottom = 84,
    titleWidth = 760,
    titleGap = 10,
    startWidth = 70,
    photoPush = 5,
    scrollPerDay = 0.9,
    endHold = 12,
    blindLanding = 30,
    smoothing = 0.12,
    minHeight = 560,
    canvasPosition = 0,
    style,
  } = props;

  const focusPairs = String(photoFocus || "")
    .split(",")
    .map((pair) => pair.trim().split(/\s+/).map(Number));
  const all: Day[] = DEFAULTS.map((d, n) => {
    const k = n + 1;
    const [fx, fy] = focusPairs[n] || [];
    return {
      photo: (props as any)[`day${k}Photo`],
      title: (props as any)[`day${k}Title`] ?? d.title,
      place: (props as any)[`day${k}Place`] ?? d.place,
      focusX: Number.isFinite(fx) ? fx : 50,
      focusY: Number.isFinite(fy) ? fy : 50,
    };
  });
  const list = all.slice(0, Math.round(clamp(daysShown, 1, 6)));
  const N = list.length;

  const isStatic = useIsStaticRenderer();
  const pinned = !isStatic;
  // Fonts change line heights, so the stage re-measures when they change
  const fontKey = JSON.stringify([titleFont, placeFont, numeralFont]);
  // One class per instance for the scoped size rules below
  const scope = "df" + useId().replace(/[^a-zA-Z0-9]/g, "");
  // First paint (and the static canvas/SSR render) already shows the day picked by Canvas position
  const startRaw = isStatic && N > 1 ? clamp(canvasPosition / 100) * (N - 1) : 0;
  const startDay = Math.min(N - 1, Math.floor(startRaw) + (startRaw - Math.floor(startRaw) >= 0.5 ? 1 : 0));
  // How far in from each side the stage starts, before it opens to full bleed
  const entrySide = (100 - clamp(startWidth, 10, 100)) / 2;

  const pinRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const panelsRef = useRef<HTMLDivElement>(null);
  const geo = useRef<Geo | null>(null);
  const [travel, setTravel] = useState(0);

  useEffect(() => {
    const pin = pinRef.current;
    const stage = stageRef.current;
    const panelsEl = panelsRef.current;
    if (!pin || !stage || !panelsEl) return;
    const reduced =
      typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const creep = reduced ? 0 : clamp(photoPush / 100, 0, 0.3);
    const ease = clamp(blindLanding / 100);
    const root = document.documentElement;
    const panels = Array.from(panelsEl.children) as HTMLElement[];
    const imgs = panels.map((c) => c.firstElementChild as HTMLElement);
    let raf = 0;
    let visible = false;
    let alive = true;
    let cur = -1;
    let last = 0;
    let opened = -1;

    // Draw the stage for a scroll position p: 0 = first day, 1 = last day
    const apply = (p: number) => {
      if (!geo.current) return;
      // Inside the end holds p runs a little past 0 and 1, so the end photos keep creeping in
      const span = Math.max(1, N - 1);
      const life = p * span;
      const raw = clamp(p) * span;
      const i = Math.max(0, Math.min(N - 2, Math.floor(raw)));
      let t = N < 2 ? 0 : clamp(raw - i);
      // Never flat: the blind only slows a little as it lands
      t = t + (smooth(t) - t) * ease;
      if (reduced) t = t < 0.5 ? 0 : 1;
      // Blind: the photos never move. The next day draws down from the top over the current one,
      // and because each day's words sit inside its own photo, the edge passes down through them
      panels.forEach((panel, n) => {
        const st = panel.style;
        if (n !== i && n !== i + 1) {
          // Parked but hidden, so the lazy loader still sees it
          st.visibility = "hidden";
          return;
        }
        st.visibility = "visible";
        const cut = n === i + 1 ? (1 - t) * 100 : 0;
        st.clipPath = cut <= 0 ? "none" : `inset(0 0 ${cut.toFixed(3)}% 0)`;
        // Each photo creeps in over its whole time on screen: from the moment its blind starts
        // until the next one has fully covered it
        const k = clamp((life - (n - 1)) / 2);
        imgs[n].style.transform = `scale(${(1 + creep * k).toFixed(4)})`;
      });
    };

    // Opening on the way in: 0 while the stage's top is at the bottom of the screen,
    // 1 just before it reaches the top and pins. The stage is clipped in from both sides until then.
    const entry = () => {
      if (!pinned || reduced || entrySide <= 0) return 1;
      const vh = window.innerHeight || 1;
      return clamp((vh - pin.getBoundingClientRect().top) / (vh * 0.9));
    };
    const applyEntry = (e: number) => {
      const k = Math.round(smooth(e) * 1000) / 1000;
      if (k === opened) return;
      opened = k;
      const side = ((1 - k) * entrySide).toFixed(3);
      stage.style.clipPath = k >= 1 ? "none" : `inset(0 ${side}% 0 ${side}%)`;
    };

    const measure = () => {
      const SH = stage.clientHeight;
      if (!stage.clientWidth || !SH) return;
      const hold = SH * clamp(endHold / 100, 0, 1);
      geo.current = { hold };
      setTravel(pinned ? Math.round(Math.max(0, N - 1) * SH * scrollPerDay + 2 * hold) : 0);
    };

    const target = () => {
      if (!pinned) return clamp(canvasPosition / 100);
      const g = geo.current;
      const run = pin.offsetHeight - stage.offsetHeight;
      const hold = g ? Math.min(g.hold, run / 4) : 0;
      if (run <= 0) return 0;
      // A short hold at both ends, so the first and last day are fully shown before the section moves on.
      // The value runs a little past 0 and 1 there, which drives the slow drift of the end photos.
      const span = Math.max(1, run - 2 * hold);
      return clamp((-pin.getBoundingClientRect().top - hold) / span, -hold / span, 1 + hold / span);
    };

    // Touch and smooth-scroll pages (Lenis) already glide, so the blind follows the scroll directly there;
    // easing on top of them adds lag. Only a plain stepped mouse wheel gets the extra easing.
    const coarse = window.matchMedia?.("(pointer: coarse)").matches;
    const glides = () =>
      coarse || root.classList.contains("lenis-smooth") || root.classList.contains("lenis");
    const loop = (now: number) => {
      const p = target();
      const dt = last ? Math.min(64, now - last) : 16;
      last = now;
      const k =
        reduced || smoothing <= 0 || glides() ? 1 : 1 - Math.pow(1 - clamp(smoothing, 0.01, 1), dt / 16.67);
      const next = cur < 0 ? p : cur + (p - cur) * k;
      if (Math.abs(next - cur) > 0.00002) {
        cur = Math.abs(p - next) < 0.00005 ? p : next;
        apply(cur);
      }
      applyEntry(entry());
      raf = visible ? requestAnimationFrame(loop) : 0;
      if (!raf) last = 0;
    };

    const refresh = () => {
      measure();
      cur = target();
      apply(cur);
      applyEntry(entry());
    };

    const ro = new ResizeObserver(refresh);
    ro.observe(stage);
    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? false;
      if (visible && !raf && pinned) raf = requestAnimationFrame(loop);
    });
    io.observe(pin);
    refresh();
    document.fonts?.ready.then(() => alive && refresh());

    return () => {
      alive = false;
      ro.disconnect();
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [
    pinned,
    N,
    photoPush,
    scrollPerDay,
    endHold,
    blindLanding,
    smoothing,
    minHeight,
    canvasPosition,
    entrySide,
    fontKey,
  ]);

  const TitleTag = titleTag;
  const stageHeight = `max(100vh, ${minHeight}px)`;
  // How much the slow creep enlarges a photo by the end of its time on screen
  const grow = 1 + clamp(photoPush / 100, 0, 0.3);
  const px = (v: unknown, fallback: number) =>
    typeof v === "number" ? `${v}px` : typeof v === "string" && v ? v : `${fallback}px`;

  // The frame: two rules, each corner cut in with a quarter circle centred on the outer corner.
  // The inner rule's arc shares that centre, so the two rules stay parallel all the way round.
  const g = Math.max(0, ruleGap);
  const R = Math.max(4, cornerSize);
  const Ri = R + g;
  const d = Math.sqrt(Ri * Ri - g * g);
  const C = Math.ceil(Ri) + 1;
  const cornerPath =
    `M${R},0.5 A${R - 0.5},${R - 0.5} 0 0 1 0.5,${R}` +
    (g > 0 ? ` M${d.toFixed(2)},${g + 0.5} A${Ri - 0.5},${Ri - 0.5} 0 0 1 ${g + 0.5},${d.toFixed(2)}` : "");

  // Sizes per breakpoint are CSS against the stage's own width (a container query), so phone and tablet
  // are right from the first paint, on the published page and on each canvas breakpoint alike
  const css = `
.${scope} .df-stage { container-type: inline-size; }
.${scope} .df-fit { --m: ${frameInset}px; --title: ${px(titleFont?.fontSize, 52)}; --place: ${px(placeFont?.fontSize, 24)}; --wx: ${wordsInset}px; --wy: ${wordsBottom}px; position: absolute; inset: 0; pointer-events: none; }
.${scope} .df-words { position: absolute; left: var(--wx); right: var(--wx); bottom: var(--wy); display: flex; justify-content: space-between; align-items: flex-end; gap: 40px; }
@container (max-width: ${TABLET - 0.02}px) {
  .${scope} .df-fit { --m: ${Math.round(frameInset * 0.75)}px; --title: ${tabletTitleSize}px; --place: ${tabletPlaceSize}px; --wx: ${Math.round(wordsInset * 0.7)}px; --wy: ${Math.round(wordsBottom * 0.8)}px; }
}
@container (max-width: ${PHONE - 0.02}px) {
  .${scope} .df-fit { --m: ${Math.round(frameInset * 0.375)}px; --title: ${phoneTitleSize}px; --place: ${phonePlaceSize}px; --wx: 32px; --wy: 44px; }
  .${scope} .df-words { flex-direction: column; align-items: flex-start; gap: 16px; }
}
.${scope} .df-sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
`;

  const rule: CSSProperties = { position: "absolute", background: frameColor };
  // Straight runs of both rules, stopping where the corner arcs take over
  const runs: CSSProperties[] = [
    {
      left: `calc(var(--m) + ${R}px)`,
      right: `calc(var(--m) + ${R}px)`,
      top: "var(--m)",
      height: 1,
    },
    {
      left: `calc(var(--m) + ${R}px)`,
      right: `calc(var(--m) + ${R}px)`,
      bottom: "var(--m)",
      height: 1,
    },
    {
      top: `calc(var(--m) + ${R}px)`,
      bottom: `calc(var(--m) + ${R}px)`,
      left: "var(--m)",
      width: 1,
    },
    {
      top: `calc(var(--m) + ${R}px)`,
      bottom: `calc(var(--m) + ${R}px)`,
      right: "var(--m)",
      width: 1,
    },
  ];
  if (g > 0) {
    const o = `calc(var(--m) + ${g}px)`;
    const s = `calc(var(--m) + ${d.toFixed(2)}px)`;
    runs.push(
      { left: s, right: s, top: o, height: 1 },
      { left: s, right: s, bottom: o, height: 1 },
      { top: s, bottom: s, left: o, width: 1 },
      { top: s, bottom: s, right: o, width: 1 },
    );
  }
  const corners: CSSProperties[] = [
    { left: "var(--m)", top: "var(--m)" },
    { right: "var(--m)", top: "var(--m)", transform: "scaleX(-1)" },
    { left: "var(--m)", bottom: "var(--m)", transform: "scaleY(-1)" },
    { right: "var(--m)", bottom: "var(--m)", transform: "scale(-1, -1)" },
  ];

  const titleStyle: CSSProperties = {
    fontFamily: SERIF,
    fontWeight: 300,
    lineHeight: 1.08,
    letterSpacing: "-0.015em",
    ...(titleFont || {}),
    fontSize: "var(--title)",
  };
  const placeStyle: CSSProperties = {
    fontFamily: SERIF,
    fontWeight: 300,
    lineHeight: 1.35,
    ...(placeFont || {}),
    fontSize: "var(--place)",
  };
  const numeralStyle: CSSProperties = {
    fontFamily: SANS,
    fontWeight: 300,
    fontSize: 15,
    lineHeight: 1.45,
    ...(numeralFont || {}),
  };

  return (
    <div className={scope} style={{ ...style, position: "relative", width: "100%" }}>
      <style>{css}</style>
      {/* The days as one readable list for screen readers and search; the drawn stage below repeats it visually */}
      <ol className="df-sr">
        {list.map((d, n) => (
          <li key={n}>
            <TitleTag>{d.title}</TitleTag>
            {d.place && <p>{d.place}</p>}
            {(d.photo?.alt || !d.photo?.src) && (
              <span role="img" aria-label={d.photo?.alt || DEFAULTS[n].alt} />
            )}
          </li>
        ))}
      </ol>
      <div
        ref={pinRef}
        style={{
          position: "relative",
          width: "100%",
          height: pinned ? `calc(${stageHeight} + ${travel}px)` : stageHeight,
        }}
      >
        <div
          ref={stageRef}
          className="df-stage"
          aria-hidden="true"
          style={{
            position: pinned ? "sticky" : "relative",
            top: 0,
            width: "100%",
            height: "100vh",
            minHeight,
            overflow: "clip",
            background: stageColor,
            clipPath: pinned && entrySide > 0 ? `inset(0 ${entrySide}% 0 ${entrySide}%)` : "none",
            willChange: pinned ? "clip-path" : undefined,
          }}
        >
          <div ref={panelsRef} style={{ position: "absolute", inset: 0, zIndex: 0 }}>
            {list.map((d, n) => {
              const src = d.photo?.src || FALLBACK_IMAGES[n % FALLBACK_IMAGES.length];
              return (
                <div
                  key={n}
                  data-day-photo={n}
                  style={{
                    position: "absolute",
                    inset: 0,
                    overflow: "hidden",
                    zIndex: n + 1,
                    visibility: n === startDay ? "visible" : "hidden",
                    willChange: pinned ? "clip-path" : undefined,
                  }}
                >
                  <img
                    src={src}
                    srcSet={d.photo?.src ? d.photo.srcSet : undefined}
                    sizes={coverSizes(d.photo?.src, minHeight, grow)}
                    alt=""
                    loading={n < 2 ? "eager" : "lazy"}
                    decoding="async"
                    draggable={false}
                    style={{
                      position: "absolute",
                      inset: 0,
                      width: "100%",
                      height: "100%",
                      maxWidth: "none",
                      objectFit: "cover",
                      objectPosition: `${d.focusX}% ${d.focusY}%`,
                      transformOrigin: `${d.focusX}% ${d.focusY}%`,
                      willChange: pinned ? "transform" : undefined,
                    }}
                  />
                  {/* A light shade overall, deeper at the foot where the words sit */}
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      pointerEvents: "none",
                      background: `linear-gradient(to bottom, ${shadeSoft} 0%, ${shadeSoft} 45%, ${shade} 100%)`,
                      opacity: 1,
                    }}
                  />
                  {/* The words belong to this photo, so the blind's edge cuts through them */}
                  <div className="df-fit">
                    <div className="df-words">
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: titleGap,
                          maxWidth: titleWidth,
                        }}
                      >
                        <p
                          style={
                            {
                              margin: 0,
                              color: textColor,
                              textWrap: "balance",
                              ...titleStyle,
                            } as CSSProperties
                          }
                        >
                          {d.title}
                        </p>
                        {d.place && (
                          <p
                            style={
                              {
                                margin: 0,
                                color: textColor,
                                opacity: placeOpacity,
                                textWrap: "balance",
                                ...placeStyle,
                              } as CSSProperties
                            }
                          >
                            {d.place}
                          </p>
                        )}
                      </div>
                      {showNumeral && (
                        <span
                          style={{
                            color: textColor,
                            opacity: placeOpacity,
                            flex: "none",
                            ...numeralStyle,
                          }}
                        >
                          {ROMAN[n]}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* The frame stays still above every day */}
          <div className="df-fit" style={{ zIndex: 20, opacity: frameOpacity }}>
            {runs.map((r, n) => (
              <span key={n} style={{ ...rule, ...r }} />
            ))}
            {corners.map((c, n) => (
              <svg
                key={n}
                width={C}
                height={C}
                viewBox={`0 0 ${C} ${C}`}
                style={{
                  position: "absolute",
                  overflow: "visible",
                  ...c,
                }}
              >
                <path d={cornerPath} fill="none" stroke={frameColor} strokeWidth={1} />
              </svg>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const dayControls = (k: number) => ({
  [`day${k}Photo`]: {
    type: ControlType.ResponsiveImage,
    title: `Day ${k} photo`,
  },
  [`day${k}Title`]: {
    type: ControlType.String,
    title: `Day ${k} title`,
    defaultValue: DEFAULTS[k - 1].title,
  },
  [`day${k}Place`]: {
    type: ControlType.String,
    title: `Day ${k} place`,
    defaultValue: DEFAULTS[k - 1].place,
    displayTextArea: true,
  },
});

addPropertyControls(DaysFrame, {
  ...dayControls(1),
  ...dayControls(2),
  ...dayControls(3),
  ...dayControls(4),
  ...dayControls(5),
  ...dayControls(6),
  daysShown: {
    type: ControlType.Number,
    title: "Days shown",
    defaultValue: 6,
    min: 2,
    max: 6,
    step: 1,
    displayStepper: true,
  },
  photoFocus: {
    type: ControlType.String,
    title: "Photo focus",
    description: 'Crop point per photo as "x y" in %, comma separated',
    defaultValue: DEFAULT_FOCUS,
  },
  showNumeral: {
    type: ControlType.Boolean,
    title: "Numeral",
    description: "Roman numeral of the day, bottom right",
    defaultValue: true,
  },
  titleTag: {
    type: ControlType.Enum,
    title: "Title tag",
    options: ["h3", "h4", "p"],
    defaultValue: "h3",
  },
  titleFont: {
    type: ControlType.Font,
    title: "Title font",
    controls: "extended",
    defaultFontType: "serif",
    defaultValue: {
      fontSize: 52,
      lineHeight: "1.08em",
      letterSpacing: "-0.015em",
    },
  },
  placeFont: {
    type: ControlType.Font,
    title: "Place font",
    controls: "extended",
    defaultFontType: "serif",
    defaultValue: { fontSize: 24, lineHeight: "1.35em" },
  },
  numeralFont: {
    type: ControlType.Font,
    title: "Numeral font",
    controls: "extended",
    defaultFontType: "sans-serif",
    defaultValue: { fontSize: 15, lineHeight: "1.45em" },
  },
  tabletTitleSize: {
    type: ControlType.Number,
    title: "Tablet title size",
    defaultValue: 41,
    min: 16,
    max: 120,
    step: 1,
    unit: "px",
  },
  tabletPlaceSize: {
    type: ControlType.Number,
    title: "Tablet place size",
    defaultValue: 22,
    min: 12,
    max: 48,
    step: 1,
    unit: "px",
  },
  phoneTitleSize: {
    type: ControlType.Number,
    title: "Phone title size",
    defaultValue: 30,
    min: 16,
    max: 80,
    step: 1,
    unit: "px",
  },
  phonePlaceSize: {
    type: ControlType.Number,
    title: "Phone place size",
    defaultValue: 17,
    min: 12,
    max: 32,
    step: 1,
    unit: "px",
  },
  stageColor: {
    type: ControlType.Color,
    title: "Stage color",
    defaultValue: "#281D14",
  },
  textColor: {
    type: ControlType.Color,
    title: "Text color",
    defaultValue: "#FBF5EC",
  },
  frameColor: {
    type: ControlType.Color,
    title: "Frame color",
    defaultValue: "#FBF5EC",
  },
  shade: {
    type: ControlType.Color,
    title: "Shade",
    description: "At the foot, behind the words",
    defaultValue: "rgba(30, 22, 15, 0.6)",
  },
  shadeSoft: {
    type: ControlType.Color,
    title: "Shade soft",
    description: "Over the rest of the photo",
    defaultValue: "rgba(30, 22, 15, 0.3)",
  },
  placeOpacity: {
    type: ControlType.Number,
    title: "Place opacity",
    defaultValue: 0.75,
    min: 0.3,
    max: 1,
    step: 0.05,
  },
  frameOpacity: {
    type: ControlType.Number,
    title: "Frame opacity",
    defaultValue: 0.55,
    min: 0,
    max: 1,
    step: 0.05,
  },
  frameInset: {
    type: ControlType.Number,
    title: "Frame inset",
    defaultValue: 32,
    min: 8,
    max: 120,
    step: 1,
    unit: "px",
  },
  ruleGap: {
    type: ControlType.Number,
    title: "Rule gap",
    description: "Space between the two rules; 0 for one rule",
    defaultValue: 5,
    min: 0,
    max: 24,
    step: 1,
    unit: "px",
  },
  cornerSize: {
    type: ControlType.Number,
    title: "Corner size",
    description: "Radius of the cut-in corners",
    defaultValue: 24,
    min: 4,
    max: 80,
    step: 1,
    unit: "px",
  },
  wordsInset: {
    type: ControlType.Number,
    title: "Words inset",
    defaultValue: 88,
    min: 24,
    max: 240,
    step: 4,
    unit: "px",
  },
  wordsBottom: {
    type: ControlType.Number,
    title: "Words bottom",
    defaultValue: 84,
    min: 24,
    max: 240,
    step: 4,
    unit: "px",
  },
  titleWidth: {
    type: ControlType.Number,
    title: "Title width",
    defaultValue: 760,
    min: 200,
    max: 1440,
    step: 10,
    unit: "px",
  },
  titleGap: {
    type: ControlType.Number,
    title: "Title gap",
    defaultValue: 10,
    min: 0,
    max: 60,
    step: 1,
    unit: "px",
  },
  startWidth: {
    type: ControlType.Number,
    title: "Start width",
    description: "Width of the stage as it enters the screen, before it opens edge to edge",
    defaultValue: 70,
    min: 10,
    max: 100,
    step: 1,
    unit: "%",
  },
  photoPush: {
    type: ControlType.Number,
    title: "Photo push",
    description: "How far each photo slowly zooms in while it is on screen",
    defaultValue: 5,
    min: 0,
    max: 20,
    step: 0.5,
    unit: "%",
  },
  scrollPerDay: {
    type: ControlType.Number,
    title: "Scroll per day",
    defaultValue: 0.9,
    min: 0.3,
    max: 2,
    step: 0.05,
    unit: "×",
  },
  endHold: {
    type: ControlType.Number,
    title: "End hold",
    defaultValue: 12,
    min: 0,
    max: 60,
    step: 1,
    unit: "%",
  },
  blindLanding: {
    type: ControlType.Number,
    title: "Blind landing",
    defaultValue: 30,
    min: 0,
    max: 80,
    step: 1,
    unit: "%",
  },
  smoothing: {
    type: ControlType.Number,
    title: "Smoothing",
    description: "Wheel easing when the page has no smooth scroll",
    defaultValue: 0.12,
    min: 0,
    max: 1,
    step: 0.01,
  },
  minHeight: {
    type: ControlType.Number,
    title: "Min height",
    defaultValue: 560,
    min: 400,
    max: 1200,
    step: 10,
    unit: "px",
  },
  canvasPosition: {
    type: ControlType.Number,
    title: "Canvas position",
    defaultValue: 0,
    min: 0,
    max: 100,
    step: 1,
    unit: "%",
  },
});
