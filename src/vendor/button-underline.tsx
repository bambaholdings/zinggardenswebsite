"use client";

import { forwardRef, useCallback, useEffect, useRef, type ComponentType } from "react";
import { animate, useInView, useMotionValue, useReducedMotion } from "motion/react";

// Underline for the Button component. It draws in from the left the first time
// the button comes into view, and on hover it slides off to the right and
// redraws from the left. The hover listens on the button itself (the layer's
// parent), so the whole label is the hover target, not just the 1px line.
const DRAW_EASE = [0.33, 1, 0.68, 1] as const;
const HOVER_EASE = [0.25, 1, 0.5, 1] as const;

// On the "Underline" layer inside Components/Buttons/Button
export function withUnderlineDraw(Component: ComponentType<any>): ComponentType<any> {
  return forwardRef((props: any, ref: any) => {
    const local = useRef<HTMLElement | null>(null);
    // The view check watches the button, not the line: a line scaled to zero
    // inside a clipped button never counts as visible, so it would never draw
    const host = useRef<HTMLElement | null>(null);
    const setRefs = useCallback(
      (node: HTMLElement | null) => {
        local.current = node;
        host.current = node?.parentElement ?? null;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      },
      [ref],
    );
    const reduceMotion = useReducedMotion();
    const scaleX = useMotionValue(reduceMotion ? 1 : 0);
    const originX = useMotionValue(0);
    const inView = useInView(host, { once: true, margin: "0px 0px -8% 0px" });
    const drawn = useRef(false);

    useEffect(() => {
      if (reduceMotion) {
        scaleX.set(1);
        drawn.current = true;
        return;
      }
      if (!inView) return;
      originX.set(0);
      const draw = animate(scaleX, 1, { duration: 0.8, ease: DRAW_EASE, delay: 0.15 });
      draw.then(() => {
        drawn.current = true;
      });
      return () => draw.stop();
    }, [inView, reduceMotion]);

    useEffect(() => {
      const button = host.current;
      if (!button || reduceMotion) return;
      let run = 0;
      let current: { stop: () => void } | null = null;
      const onEnter = () => {
        if (!drawn.current) return;
        const id = ++run;
        current?.stop();
        originX.set(1);
        const out = animate(scaleX, 0, { duration: 0.22, ease: HOVER_EASE });
        current = out;
        out.then(() => {
          if (id !== run) return;
          originX.set(0);
          current = animate(scaleX, 1, { duration: 0.32, ease: HOVER_EASE });
        });
      };
      button.addEventListener("pointerenter", onEnter);
      return () => {
        run++;
        button.removeEventListener("pointerenter", onEnter);
        current?.stop();
      };
    }, [reduceMotion]);

    return <Component ref={setRefs} {...props} style={{ ...props.style, scaleX, originX }} />;
  });
}
