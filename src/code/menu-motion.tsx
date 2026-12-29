"use client";

import {
  forwardRef,
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ComponentType,
} from "react";
import { useIsStaticRenderer } from "@/deframer";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";

// Full-screen menu, modelled on elementis.co. The panel is a native component
// ("Components/Menu"); these overrides only open, close and animate it.
// Desktop and tablet: the dimmer fades in, the sheet wipes up from the bottom,
// the photo follows a beat later and settles from a slight zoom, then the
// links rise one after another. Phone: the sheet slides in from the right.
// Closing pulls the sheet back up (or out to the right on phone).

const SHEET_EASE = [0.76, 0, 0.24, 1] as const;
const SETTLE_EASE = [0.25, 1, 0.5, 1] as const;

const PHONE = "(max-width: 809.98px)";
// Long enough for the slowest closing animation before the menu is hidden
const CLOSE_TOTAL = 800;

type Listener = () => void;
const menu = {
  open: false,
  listeners: new Set<Listener>(),
  root: null as HTMLElement | null,
  trigger: null as HTMLElement | null,
  close: null as HTMLElement | null,
  items: new Set<HTMLElement>(),
  // Hovered "Menu link" (null = none); its own Photo shows in the photo panel
  hovered: null as HTMLElement | null,
  links: new Set<HTMLElement>(),
  riseLinks: new Set<HTMLElement>(),
};

function useHovered() {
  return useSyncExternalStore(
    subscribe,
    () => menu.hovered,
    () => null,
  );
}

// Each Menu link carries its photo in a hidden layer named "Photo"; read the
// image Framer rendered there so the photo panel can show it at full size
type LinkPhoto = { el: HTMLElement; src: string; srcSet?: string };
function linkPhotos(): LinkPhoto[] {
  const out: LinkPhoto[] = [];
  for (const el of menu.links) {
    if (el.offsetParent === null) continue;
    const img = el.querySelector<HTMLImageElement>('[data-name="Photo"] img');
    const src = img?.currentSrc || img?.src;
    if (src) out.push({ el, src, srcSet: img?.srcset || undefined });
  }
  return out;
}

function setOpen(open: boolean) {
  if (menu.open === open) return;
  menu.open = open;
  if (!open) {
    unlockScroll();
    menu.hovered = null;
  }
  menu.listeners.forEach((l) => l());
}

function subscribe(l: Listener) {
  menu.listeners.add(l);
  return () => {
    menu.listeners.delete(l);
  };
}

function useMenuOpen() {
  return useSyncExternalStore(
    subscribe,
    () => menu.open,
    () => false,
  );
}

function isPhone() {
  return typeof window !== "undefined" && window.matchMedia(PHONE).matches;
}

// Position of an element among its registered siblings, in document order
function itemIndex(el: HTMLElement | null, set: Set<HTMLElement> = menu.items) {
  if (!el) return 0;
  const visible = [...set].filter((e) => e.offsetParent !== null);
  visible.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
  return Math.max(0, visible.indexOf(el));
}

// Scroll lock that also holds Lenis: wheel and touch never reach its listeners,
// and only scroll natively when they start inside the menu itself.
let locked = false;
function blockScroll(e: Event) {
  e.stopPropagation();
  const target = e.target as Node | null;
  if (!menu.root || !target || !menu.root.contains(target)) e.preventDefault();
}
function lockScroll() {
  if (locked || typeof window === "undefined") return;
  locked = true;
  document.documentElement.style.overflow = "hidden";
  window.addEventListener("wheel", blockScroll, { capture: true, passive: false });
  window.addEventListener("touchmove", blockScroll, { capture: true, passive: false });
  (window as any).lenis?.stop?.();
}
function unlockScroll() {
  if (!locked) return;
  locked = false;
  document.documentElement.style.overflow = "";
  window.removeEventListener("wheel", blockScroll, { capture: true } as any);
  window.removeEventListener("touchmove", blockScroll, { capture: true } as any);
  (window as any).lenis?.start?.();
}

function useMergedRef(ref: any, onNode: (node: HTMLElement | null) => void) {
  return useCallback(
    (node: HTMLElement | null) => {
      onNode(node);
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    },
    [ref],
  );
}

// Snapshots and thumbnails show the open menu, without motion
function withStaticOpen(Animated: ComponentType<any>, Component: ComponentType<any>): ComponentType<any> {
  return forwardRef((props: any, ref: any) => {
    if (useIsStaticRenderer()) return <Component ref={ref} {...props} />;
    return <Animated ref={ref} {...props} />;
  });
}

const FOCUSABLE = 'a[href], button, [tabindex]:not([tabindex="-1"])';

// On the Menu instance in the layout template (1px tall, clicks pass through,
// so it stays out of the way on the canvas). Hidden until opened; while open
// it locks scroll, closes on Esc and keeps keyboard focus inside the menu.
export function withMenu(Component: ComponentType<any>): ComponentType<any> {
  return forwardRef((props: any, ref: any) => {
    // Never drawn on the canvas or in thumbnails; edit it in Components/Menu
    if (useIsStaticRenderer())
      return <Component ref={ref} {...props} style={{ ...props.style, display: "none" }} />;
    return <MenuRoot Component={Component} forwardedRef={ref} {...props} />;
  });
}

function MenuRoot({ Component, forwardedRef: ref, ...props }: any) {
  const open = useMenuOpen();
  const [shown, setShown] = useState(false);
  const setRefs = useMergedRef(ref, (node) => {
    menu.root = node;
  });

  useEffect(() => {
    if (open) {
      setShown(true);
      return;
    }
    const t = window.setTimeout(() => setShown(false), CLOSE_TOTAL);
    return () => window.clearTimeout(t);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    lockScroll();
    const focusTimer = window.setTimeout(() => menu.close?.focus({ preventScroll: true }), 50);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      if (e.key !== "Tab" || !menu.root) return;
      const els = [...menu.root.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
        (el) => el.offsetParent !== null,
      );
      if (!els.length) return;
      const first = els[0];
      const last = els[els.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKey);
      unlockScroll();
      menu.trigger?.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <Component
      ref={setRefs}
      {...props}
      aria-hidden={!open}
      style={{
        ...props.style,
        // The instance itself is a 1px strip that ignores clicks (Framer's
        // wrapper around it can't be reached from here); the menu pins
        // itself to the viewport instead
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100dvh",
        visibility: shown ? "visible" : "hidden",
        pointerEvents: open ? "auto" : "none",
      }}
    />
  );
}

// On the menu mark in the Header
export function withMenuTrigger(Component: ComponentType<any>): ComponentType<any> {
  return forwardRef((props: any, ref: any) => {
    const open = useMenuOpen();
    const setRefs = useMergedRef(ref, (node) => {
      if (node) menu.trigger = node;
    });
    return (
      <Component
        ref={setRefs}
        {...props}
        role="button"
        tabIndex={0}
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => setOpen(!menu.open)}
        onKeyDown={(e: any) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setOpen(!menu.open);
          }
        }}
      />
    );
  });
}

// On the Close button inside the menu
export function withMenuClose(Component: ComponentType<any>): ComponentType<any> {
  return forwardRef((props: any, ref: any) => {
    const setRefs = useMergedRef(ref, (node) => {
      menu.close = node;
    });
    return <Component ref={setRefs} {...props} onClick={() => setOpen(false)} />;
  });
}

// On the dimmer behind the sheet
export function withMenuDim(Component: ComponentType<any>): ComponentType<any> {
  return withStaticOpen(
    forwardRef((props: any, ref: any) => {
      const open = useMenuOpen();
      const reduceMotion = useReducedMotion();
      const opacity = useMotionValue(0);
      useEffect(() => {
        const c = animate(opacity, open ? 1 : 0, {
          duration: reduceMotion ? 0 : open ? 0.8 : 0.6,
          ease: SETTLE_EASE,
        });
        return () => c.stop();
      }, [open, reduceMotion]);
      return (
        <Component ref={ref} {...props} onClick={() => setOpen(false)} style={{ ...props.style, opacity }} />
      );
    }),
    Component,
  );
}

// Shared wipe for the sheet and the photo: up from the bottom on open,
// back up on close; on phone the sheet slides in from the right instead
function useWipe(open: boolean, delay: number, slideOnPhone: boolean) {
  const reduceMotion = useReducedMotion();
  const top = useMotionValue(100);
  const bottom = useMotionValue(0);
  const x = useMotionValue("0%");
  const clipPath = useTransform([top, bottom], ([t, b]: number[]) => `inset(${t}% 0% ${b}% 0%)`);
  useEffect(() => {
    const phone = slideOnPhone && isPhone();
    const run: { stop: () => void }[] = [];
    if (reduceMotion) {
      top.set(open ? 0 : 100);
      bottom.set(0);
      x.set("0%");
      return;
    }
    if (phone) {
      top.set(0);
      bottom.set(0);
      if (open) x.set("100%");
      run.push(animate(x, open ? "0%" : "100%", { duration: open ? 0.7 : 0.5, ease: SETTLE_EASE }));
    } else {
      x.set("0%");
      if (open) {
        bottom.set(0);
        top.set(100);
        run.push(animate(top, 0, { duration: 0.9, ease: SHEET_EASE, delay }));
      } else {
        top.set(0);
        run.push(animate(bottom, 100, { duration: 0.7, ease: SHEET_EASE, delay: delay / 2 }));
      }
    }
    return () => run.forEach((c) => c.stop());
  }, [open, reduceMotion]);
  return { clipPath, x };
}

// On the Sheet
export function withMenuSheet(Component: ComponentType<any>): ComponentType<any> {
  return withStaticOpen(
    forwardRef((props: any, ref: any) => {
      const open = useMenuOpen();
      const { clipPath, x } = useWipe(open, 0, true);
      return <Component ref={ref} {...props} style={{ ...props.style, clipPath, x }} />;
    }),
    Component,
  );
}

// On the Photo frame (hidden on phone)
export function withMenuPhoto(Component: ComponentType<any>): ComponentType<any> {
  return withStaticOpen(
    forwardRef((props: any, ref: any) => {
      const open = useMenuOpen();
      const { clipPath } = useWipe(open, 0.08, false);
      return <Component ref={ref} {...props} style={{ ...props.style, clipPath }} />;
    }),
    Component,
  );
}

// On the Image inside the Photo frame: settles from a slight zoom
export function withMenuZoom(Component: ComponentType<any>): ComponentType<any> {
  return withStaticOpen(
    forwardRef((props: any, ref: any) => {
      const open = useMenuOpen();
      const reduceMotion = useReducedMotion();
      const scale = useMotionValue(1.2);
      useEffect(() => {
        if (!open) return;
        if (reduceMotion) {
          scale.set(1);
          return;
        }
        scale.set(1.2);
        const c = animate(scale, 1, { duration: 1.3, ease: SETTLE_EASE });
        return () => c.stop();
      }, [open, reduceMotion]);
      return <Component ref={ref} {...props} style={{ ...props.style, scale }} />;
    }),
    Component,
  );
}

// Appear timings copied from the site's own effects: section H2s use a word
// "skew settle" (rise 40px from a 5deg skew, 0.9s, 0.12s apart), blocks rise
// 16px and captions 8px over 0.6s, all on the 0.25,1,0.5,1 ease
type Rise = "link" | "block" | "caption";
const RISE: Record<Rise, { y: number; skew: number; duration: number }> = {
  link: { y: 40, skew: 5, duration: 0.9 },
  block: { y: 16, skew: 0, duration: 0.6 },
  caption: { y: 8, skew: 0, duration: 0.6 },
};

function riseDelay(kind: Rise, el: HTMLElement | null) {
  const start = isPhone() ? 0.3 : 0.45;
  if (kind === "caption") return start;
  if (kind === "link") return start + 0.08 + itemIndex(el, menu.riseLinks) * 0.12;
  return start + 0.35 + itemIndex(el, menu.items) * 0.1;
}

function useRise(ref: any, kind: Rise) {
  const open = useMenuOpen();
  const reduceMotion = useReducedMotion();
  const local = useRef<HTMLElement | null>(null);
  const set = kind === "link" ? menu.riseLinks : kind === "block" ? menu.items : null;
  const { y: fromY, skew: fromSkew, duration } = RISE[kind];
  const y = useMotionValue(fromY);
  const skewY = useMotionValue(fromSkew);
  const opacity = useMotionValue(0);
  const setRefs = useMergedRef(ref, (node) => {
    if (local.current) set?.delete(local.current);
    local.current = node;
    if (node) set?.add(node);
  });
  useEffect(
    () => () => {
      if (local.current) set?.delete(local.current);
    },
    [],
  );
  useEffect(() => {
    const run: { stop: () => void }[] = [];
    if (reduceMotion) {
      y.set(0);
      skewY.set(0);
      opacity.set(open ? 1 : 0);
      return;
    }
    if (open) {
      const delay = riseDelay(kind, local.current);
      y.set(fromY);
      skewY.set(fromSkew);
      opacity.set(0);
      const t = { duration, ease: SETTLE_EASE, delay };
      run.push(animate(y, 0, t), animate(skewY, 0, t), animate(opacity, 1, t));
    } else {
      run.push(animate(opacity, 0, { duration: 0.2, ease: SETTLE_EASE }));
    }
    return () => run.forEach((c) => c.stop());
  }, [open, reduceMotion]);
  return { setRefs, y, skewY, opacity, local };
}

// On the contact blocks and the Book button: rise in after the links
export function withMenuItem(Component: ComponentType<any>): ComponentType<any> {
  return withStaticOpen(
    forwardRef((props: any, ref: any) => {
      const { setRefs, y, opacity } = useRise(ref, "block");
      return <Component ref={setRefs} {...props} style={{ ...props.style, y, opacity }} />;
    }),
    Component,
  );
}

// On the small label above the links

// On each section link: rises in like an item, and closes the menu on click.
// Hovering it shows its own photo in the photo panel.
// The scroll lock is released in the capture phase, before the link scrolls.

// On the Underline inside each section link (native opacity 0, so it stays
// hidden on the canvas): draws in from the left on hover or keyboard focus,
// slides off to the right when the pointer leaves
export function withMenuUnderline(Component: ComponentType<any>): ComponentType<any> {
  return forwardRef((props: any, ref: any) => {
    const isStatic = useIsStaticRenderer();
    const reduceMotion = useReducedMotion();
    const local = useRef<HTMLElement | null>(null);
    const scaleX = useMotionValue(0);
    const originX = useMotionValue(0);
    const width = useMotionValue<number | string>("100%");
    const setRefs = useMergedRef(ref, (node) => {
      local.current = node;
    });
    useEffect(() => {
      const host = local.current?.parentElement;
      if (!host || isStatic) return;
      let current: { stop: () => void } | null = null;
      const to = (on: boolean) => {
        current?.stop();
        // The link row fills the column, so the line spans just the label
        const label = host.querySelector<HTMLElement>('[data-name="Label"]');
        if (on) width.set(label ? label.offsetWidth : host.scrollWidth);
        originX.set(on ? 0 : 1);
        current = animate(scaleX, on ? 1 : 0, {
          duration: reduceMotion ? 0 : on ? 0.35 : 0.3,
          ease: SETTLE_EASE,
        });
      };
      const on = () => to(true);
      const off = () => to(false);
      host.addEventListener("pointerenter", on);
      host.addEventListener("pointerleave", off);
      host.addEventListener("focus", on);
      host.addEventListener("blur", off);
      return () => {
        current?.stop();
        host.removeEventListener("pointerenter", on);
        host.removeEventListener("pointerleave", off);
        host.removeEventListener("focus", on);
        host.removeEventListener("blur", off);
      };
    }, [isStatic, reduceMotion]);
    if (isStatic) return <Component ref={ref} {...props} />;
    return (
      <Component
        ref={setRefs}
        {...props}
        style={{ ...props.style, opacity: 1, scaleX, originX, width, right: "auto" }}
      />
    );
  });
}

// On the "Photo" thumbnail inside Components/Menu link. The thumbnail is there so
// each link shows its photo while editing; on the site it stays hidden and the
// menu's Hover photo frame shows the same image full size instead

// On the "Hover photo" frame in the photo panel, above the default photo:
// shows the hovered link's photo, crossfading and settling from a slight zoom
export function withMenuHoverPhoto(Component: ComponentType<any>): ComponentType<any> {
  return forwardRef((props: any, ref: any) => {
    const isStatic = useIsStaticRenderer();
    const open = useMenuOpen();
    const hovered = useHovered();
    const reduceMotion = useReducedMotion();
    const [photos, setPhotos] = useState<LinkPhoto[]>([]);
    // Collect once the links have rendered, and again on hover in case a
    // lazy image only resolved its source later
    useEffect(() => {
      if (!open || isStatic) return;
      const t = window.setTimeout(() => setPhotos(linkPhotos()), 100);
      return () => window.clearTimeout(t);
    }, [open, isStatic]);
    useEffect(() => {
      if (hovered) setPhotos(linkPhotos());
    }, [hovered]);
    if (isStatic) return <Component ref={ref} {...props} />;
    const d = reduceMotion ? 0 : 1;
    return (
      <Component ref={ref} {...props}>
        {photos.map((p, i) => {
          const active = p.el === hovered;
          return (
            <motion.img
              key={i + p.src}
              src={p.src}
              srcSet={p.srcSet}
              sizes="45vw"
              alt=""
              draggable={false}
              initial={false}
              animate={{ opacity: active ? 1 : 0, scale: active ? 1 : 1.06 }}
              transition={{
                opacity: { duration: 0.6 * d, ease: SETTLE_EASE },
                scale: active ? { duration: 1.1 * d, ease: SETTLE_EASE } : { duration: 0, delay: 0.6 * d },
              }}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                pointerEvents: "none",
              }}
            />
          );
        })}
      </Component>
    );
  });
}
