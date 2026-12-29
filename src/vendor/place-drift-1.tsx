"use client";

import { forwardRef, useCallback, useEffect, useRef, useState, type ComponentType } from "react";
import { useReducedMotion, useScroll, useTransform } from "motion/react";

// Scroll drift for the "Dining place" photos (Framer's own scroll effects don't run inside a component).
// The Image layer sticks out past the top and bottom of its frame by the same amount: 24px in the Drift
// variant, 0 in Still. The photo travels through all of that bleed while the frame crosses the screen, so the
// clip edge never shows, and a Still card has no bleed and never moves. Progress runs from the photo entering
// at the bottom of the screen to it leaving at the top, wherever the section sits on the page.
export function withPlaceDrift(Component: ComponentType<any>): ComponentType<any> {
  return forwardRef((props: any, ref: any) => {
    const local = useRef<HTMLElement | null>(null);
    const frame = useRef<HTMLElement | null>(null);
    const setRefs = useCallback(
      (node: HTMLElement | null) => {
        local.current = node;
        frame.current = node?.parentElement ?? null;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      },
      [ref],
    );
    const [bleed, setBleed] = useState(0);
    useEffect(() => {
      const el = local.current;
      const frame = el?.parentElement;
      if (!el || !frame || typeof ResizeObserver === "undefined") return;
      const measure = () => setBleed(Math.max(0, (el.offsetHeight - frame.offsetHeight) / 2));
      measure();
      const observer = new ResizeObserver(measure);
      observer.observe(el);
      observer.observe(frame);
      return () => observer.disconnect();
    }, []);
    // Measured on the frame, so the drift spans exactly the frame crossing the screen
    const { scrollYProgress } = useScroll({ target: frame, offset: ["start end", "end start"] });
    const y = useTransform(scrollYProgress, [0, 1], [-bleed, bleed]);
    if (useReducedMotion() || bleed === 0) return <Component ref={setRefs} {...props} />;
    return <Component ref={setRefs} {...props} style={{ ...props.style, y, willChange: "transform" }} />;
  });
}
