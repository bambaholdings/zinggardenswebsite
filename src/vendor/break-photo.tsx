"use client";

import { forwardRef, useCallback, useEffect, useRef, type ComponentType } from "react";

// A break photo that lies underneath the page: the window clips its children with clip-path, which (unlike
// overflow) also clips fixed children, and the photo is fixed to the screen. The page above slides off it, the
// line rides with the page, and the next section slides back over it. Pure CSS while scrolling, so no jitter.
// The canvas skips overrides, so there both layers stay as drawn (photo filling the window).

function useMergedRef(ref: any) {
  const local = useRef<HTMLElement | null>(null);
  const setRefs = useCallback(
    (node: HTMLElement | null) => {
      local.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    },
    [ref],
  );
  return [local, setRefs] as const;
}

export function withBreakWindow(Component: ComponentType<any>): ComponentType<any> {
  return forwardRef((props: any, ref: any) => (
    <Component
      ref={ref}
      {...props}
      style={{ ...props.style, clipPath: "inset(0)", WebkitClipPath: "inset(0)" }}
    />
  ));
}

export function withBreakPhoto(Component: ComponentType<any>): ComponentType<any> {
  return forwardRef((props: any, ref: any) => {
    const [local, setRefs] = useMergedRef(ref);
    // a transformed ancestor would turn "fixed" into "absolute"; in that case leave the photo filling the window
    useEffect(() => {
      let el = local.current?.parentElement;
      while (el && el !== document.body) {
        const cs = getComputedStyle(el);
        const wc = cs.willChange;
        if (
          cs.transform !== "none" ||
          cs.filter !== "none" ||
          cs.perspective !== "none" ||
          wc.includes("transform") ||
          wc.includes("filter") ||
          /paint|layout|strict|content/.test(cs.contain)
        ) {
          local.current?.style.setProperty("position", "absolute");
          local.current?.style.setProperty("height", "100%");
          return;
        }
        el = el.parentElement;
      }
    }, []);
    return (
      <Component
        ref={setRefs}
        {...props}
        style={{
          ...props.style,
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: "auto",
          width: "100%",
          height: "100lvh",
          pointerEvents: "none",
        }}
      />
    );
  });
}
