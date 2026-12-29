"use client";

import { forwardRef, useCallback, useEffect, useRef, useState, type ComponentType } from "react";

// Footer Ground overrides. The layers stay native inside Components/Footer Ground:
//   Land                    the photo window at the foot of the footer        → withLandWindow
//   Land › Pinned           photo, shade and small print                      → withPinnedLand
//   Place › Local time      "It is 14:30 here now."                           → withLocalTime
// On the site the Pinned layer is held to the bottom of the window and clipped to the Land frame, so the photo stays
// still and the cream part above slides away to reveal it. At the end of the page the Land frame reaches the bottom of
// the window and both line up exactly as they do on the canvas. On the canvas everything sits in place.
// Land and Pinned work as a pair: Land measures its own height and Pinned takes that height once it is held in place.

// the house's time zone for the live time line
// the time inside the Local time text, replaced with the time there now

export function withLandWindow(Component: ComponentType<any>): ComponentType<any> {
  return forwardRef((props: any, ref: any) => {
    const own = useRef<HTMLElement | null>(null);
    const [height, setHeight] = useState(0);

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
      if (!el || typeof ResizeObserver === "undefined") return;
      const update = () => setHeight(el.offsetHeight);
      update();
      const observer = new ResizeObserver(update);
      observer.observe(el);
      return () => observer.disconnect();
    }, []);

    return (
      <Component
        {...props}
        ref={setRefs}
        style={{
          ...props.style,
          clipPath: "inset(0)",
          ...(height ? { "--calce-land-h": `${height}px` } : {}),
        }}
      />
    );
  });
}

export function withPinnedLand(Component: ComponentType<any>): ComponentType<any> {
  return forwardRef((props: any, ref: any) => {
    const [pinned, setPinned] = useState(false);

    // Held in place only after the page has loaded, so the first paint matches the canvas.
    useEffect(() => setPinned(true), []);

    if (!pinned) return <Component {...props} ref={ref} />;
    return (
      <Component
        {...props}
        ref={ref}
        style={{
          ...props.style,
          position: "fixed",
          top: "auto",
          right: 0,
          bottom: 0,
          left: 0,
          width: "auto",
          height: "var(--calce-land-h, 100%)",
        }}
      />
    );
  });
}
