"use client";

import { forwardRef, useCallback, useEffect, useRef, useState, type ComponentType } from "react";
import { useIsStaticRenderer } from "@/deframer";

// Header tone. The header stays fixed at the top of the window, so it passes over photos and over the
// light sections alike. Each item inside Left, Name and Right of Components/Navigation/Header looks at what
// is behind it: over a light section it swaps its cream colour for the dark Primary colour, over
// photos, video and dark sections it stays cream. It swaps the colour token itself, so every layer inside
// keeps using the project colours and buyers can still change them in the colour styles.
// Away from the top of the page the header is solid (see withHeaderReveal), and then every item is ink.

const CREAM = "--token-fbf5ec"; // Inverse
const DARK = "var(--token-1c1713-alt)"; // Primary
const PAPER = "var(--token-f5f2ee)"; // Paper
const LINE = "var(--token-1c1713-16)"; // Subtle
const SOLID = "data-calce-solid"; // on the header while it is solid
const SOLID_CHANGE = "calce-header-solid"; // window event when it turns solid or clear
const EASE = "cubic-bezier(0.25, 1, 0.5, 1)";
const FADE = ["color", "background-color", "border-color", "fill", "stroke"]
  .map((p) => `${p} 0.35s ${EASE}`)
  .join(",");
const css = `[data-calce-tone],[data-calce-tone] *{transition:${FADE}}`;
const MEDIA = "img,video,canvas";
const NEAR_MEDIA = ":scope>img,:scope>video,:scope>canvas,:scope>*>img,:scope>*>video,:scope>*>*>video";

// Relative luminance of a computed colour, or null when it is mostly transparent
function luminance(colour: string): number | null {
  const n = colour.match(/[\d.]+/g)?.map(Number);
  if (!n || n.length < 3) return null;
  const srgb = colour.startsWith("color(");
  const alpha = n.length > 3 ? n[3] : 1;
  if (alpha < 0.5) return null;
  const [r, g, b] = n.slice(0, 3).map((v) => {
    const c = srgb ? v : v / 255;
    return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function covers(el: Element, x: number, y: number) {
  const r = el.getBoundingClientRect();
  return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
}

// true over a light surface, false over a photo or a dark surface, null when the layer shows what is under it
function surface(el: Element, x: number, y: number): boolean | null {
  if (el.matches(MEDIA)) return false;
  for (const media of el.querySelectorAll(NEAR_MEDIA) as NodeListOf<HTMLElement>)
    if (covers(media, x, y)) return false;
  const style = getComputedStyle(el);
  if (style.backgroundImage.includes("url(")) return false;
  const l = luminance(style.backgroundColor);
  return l === null ? null : l > 0.4;
}

function isLightAt(own: HTMLElement, x: number, y: number) {
  for (const hit of document.elementsFromPoint(x, y)) {
    if (own.contains(hit) || hit.contains(own)) continue;
    const light = surface(hit, x, y);
    if (light !== null) return light;
  }
  // Nothing of its own behind it: the page colour
  for (let p = own.parentElement; p; p = p.parentElement) {
    const l = luminance(getComputedStyle(p).backgroundColor);
    if (l !== null) return l > 0.4;
  }
  return false;
}

// Left and Right fill half the header each, so their middle is often empty space over a different
// background. Each item inside (the menu box, each Book link) is judged by what is behind itself:
// three points across it, and the majority wins.
function isLightBehind(own: HTMLElement, item: HTMLElement) {
  const r = item.getBoundingClientRect();
  if (!r.width || !r.height) return false;
  const y = r.top + r.height / 2;
  let light = 0;
  for (const f of [0.2, 0.5, 0.8]) if (isLightAt(own, r.left + r.width * f, y)) light++;
  return light >= 2;
}

// On the Header instance in the layout template. Scrolling down slides the header up out of view,
// scrolling up brings it back. Near the top of the page, and while a header link has keyboard focus,
// it always stays in view.
// Below the top of the page it comes back solid: Paper with a hairline along its bottom edge, so it never
// sits see-through on text or photos. It turns solid while it is out of view (or right away when it is
// already in view, such as after a reload halfway down), stays solid while it slides away, and only turns
// clear again back at the top, so the heroes look exactly as before.
const TOP = 120; // px from the top of the page where the header never hides and stays clear
const NUDGE = 6; // px of scroll in one direction before it reacts, so small wobbles don't toggle it
const SLIDE = 500; // ms the slide takes

export function withHeaderReveal(Component: ComponentType<any>): ComponentType<any> {
  return forwardRef((props: any, ref: any) => {
    const isStatic = useIsStaticRenderer();
    const own = useRef<HTMLElement | null>(null);
    const [hidden, setHidden] = useState(false);
    const [solid, setSolid] = useState(false);
    const solidNow = useRef(false);

    const setRefs = useCallback(
      (el: HTMLElement | null) => {
        own.current = el;
        if (el && solidNow.current) el.setAttribute(SOLID, "");
        if (typeof ref === "function") ref(el);
        else if (ref) ref.current = el;
      },
      [ref],
    );

    useEffect(() => {
      if (isStatic) return;
      let last = window.scrollY;
      let frame = 0;
      const reveal = () => {
        setHidden(false);
        setSolid(true);
      };
      const check = () => {
        frame = 0;
        const y = window.scrollY;
        const moved = y - last;
        if (y < TOP) {
          setHidden(false);
          setSolid(false);
        } else if (own.current?.contains(document.activeElement)) reveal();
        else if (moved > NUDGE) setHidden(true);
        else if (moved < -NUDGE) reveal();
        if (y < TOP || Math.abs(moved) > NUDGE) last = y;
      };
      const queue = () => {
        if (!frame) frame = requestAnimationFrame(check);
      };
      const show = () => {
        if (window.scrollY < TOP) setHidden(false);
        else reveal();
      };
      // Opened partway down the page: the header starts in view, so it starts solid
      if (window.scrollY >= TOP) setSolid(true);
      window.addEventListener("scroll", queue, { passive: true });
      own.current?.addEventListener("focusin", show);
      return () => {
        cancelAnimationFrame(frame);
        window.removeEventListener("scroll", queue);
        own.current?.removeEventListener("focusin", show);
      };
    }, [isStatic]);

    // Once it has slid out of view below the top, it turns solid, ready for the way back
    useEffect(() => {
      if (isStatic || !hidden) return;
      const timer = window.setTimeout(() => {
        if (window.scrollY >= TOP) setSolid(true);
      }, SLIDE);
      return () => window.clearTimeout(timer);
    }, [hidden, isStatic]);

    // Marks the header for withHeaderTone and asks it to look again straight away
    useEffect(() => {
      if (isStatic) return;
      solidNow.current = solid;
      if (solid) own.current?.setAttribute(SOLID, "");
      else own.current?.removeAttribute(SOLID);
      window.dispatchEvent(new Event(SOLID_CHANGE));
    }, [solid, isStatic]);

    if (isStatic) return <Component {...props} ref={ref} />;
    // Background and hairline are always set, clear at the top, so both fade back out there. Leaving them
    // off would keep the hairline, because the header's motion layer holds on to its last shadow.
    return (
      <Component
        {...props}
        ref={setRefs}
        style={{
          ...props.style,
          backgroundColor: solid ? PAPER : "transparent",
          boxShadow: `inset 0 -1px 0 ${solid ? LINE : "transparent"}`,
          transform: hidden ? "translateY(-100%)" : "translateY(0)",
          transition: `transform ${SLIDE / 1000}s ${EASE}, background-color 0.35s ${EASE}, box-shadow 0.35s ${EASE}`,
        }}
      />
    );
  });
}

// On Left, Wordmark › Name and Right inside Components/Navigation/Header
export function withHeaderTone(Component: ComponentType<any>): ComponentType<any> {
  return forwardRef((props: any, ref: any) => {
    const isStatic = useIsStaticRenderer();
    const own = useRef<HTMLElement | null>(null);

    const setRefs = useCallback(
      (el: HTMLElement | null) => {
        own.current = el;
        if (typeof ref === "function") ref(el);
        else if (ref) ref.current = el;
      },
      [ref],
    );

    useEffect(() => {
      const el = own.current;
      if (!el || isStatic) return;
      el.setAttribute("data-calce-tone", "");
      let frame = 0;
      const check = () => {
        frame = 0;
        // On the solid header every item is ink, whatever is behind it
        const solid = el.closest(`[${SOLID}]`) !== null;
        // A text layer has no item children, so it is judged as a whole
        const items = el.children.length ? (Array.from(el.children) as HTMLElement[]) : [el];
        for (const item of items) {
          if (solid || isLightBehind(el, item)) item.style.setProperty(CREAM, DARK);
          else item.style.removeProperty(CREAM);
        }
      };
      const queue = () => {
        if (!frame) frame = requestAnimationFrame(check);
      };
      const now = () => {
        cancelAnimationFrame(frame);
        check();
      };
      check();
      window.addEventListener("scroll", queue, { passive: true });
      window.addEventListener("resize", queue);
      window.addEventListener(SOLID_CHANGE, now);
      // Catches changes without a scroll, such as photos loading or the menu closing
      const timer = window.setInterval(queue, 800);
      return () => {
        cancelAnimationFrame(frame);
        window.clearInterval(timer);
        window.removeEventListener("scroll", queue);
        window.removeEventListener("resize", queue);
        window.removeEventListener(SOLID_CHANGE, now);
        el.removeAttribute("data-calce-tone");
        for (const item of Array.from(el.children) as HTMLElement[]) item.style.removeProperty(CREAM);
        el.style.removeProperty(CREAM);
      };
    }, [isStatic]);

    if (isStatic) return <Component {...props} ref={ref} />;
    return (
      <>
        <style>{css}</style>
        <Component {...props} ref={setRefs} />
      </>
    );
  });
}
