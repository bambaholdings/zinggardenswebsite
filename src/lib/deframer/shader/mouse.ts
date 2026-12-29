// Pointer input for shaders with `mouse: "enabledByDefault"`: the pointer
// position in the shader's uv space (y up), its velocity, and smoothed hover /
// pressed amounts, sampled every animation frame into a ref the render loop
// reads (u_mousePosition, u_mouseHover, u_mousePointerDown).

import { useCallback, useEffect, useRef, type RefObject } from "react";
import { frame, hover, motionValue, press, resize, useMotionValue, useSpring, useTransform, useVelocity, type MotionValue, type SpringOptions } from "motion/react";
import { NO_MOUSE, OFFSCREEN, type ShaderMouse } from "./renderer";

export interface ShaderMouseOptions {
  enabled?: boolean;
  /** Spring smoothing; `duration` in seconds. Default: no smoothing. */
  springOptions?: SpringOptions;
}

// One window-level pointer tracker shared by every shader.
let pointer: { x: MotionValue<number>; y: MotionValue<number> } | undefined;

function sharedPointer() {
  if (pointer || typeof window === "undefined") return pointer;
  const tracked = { x: motionValue(0), y: motionValue(0) };
  let clientX = 0;
  let clientY = 0;
  const flush = () => {
    tracked.x.set(clientX);
    tracked.y.set(clientY);
  };
  const track = (event: PointerEvent | DragEvent) => {
    clientX = event.clientX;
    clientY = event.clientY;
    frame.update(flush);
  };
  // Touch pointers would "teleport" the effect; only real mice drive it.
  window.addEventListener("pointermove", (event) => event.pointerType === "mouse" && track(event));
  window.addEventListener("dragover", track);
  pointer = tracked;
  return pointer;
}

function springOptions(options: SpringOptions | undefined): SpringOptions {
  const resolved = options ?? { duration: 0 };
  return resolved.duration === undefined ? resolved : { ...resolved, duration: resolved.duration * 1000 };
}

/** Pointer → uv inside `rect`; off-screen sentinel when the element has no size. */
function toUV(rect: DOMRect | null, clientX: number, clientY: number): [number, number] {
  if (!rect || rect.width <= 0 || rect.height <= 0) return [OFFSCREEN, OFFSCREEN];
  return [(clientX - rect.left) / rect.width, 1 - (clientY - rect.top) / rect.height];
}

export function useShaderMouse(elementRef: RefObject<HTMLElement | null>, options: ShaderMouseOptions | undefined): RefObject<ShaderMouse> {
  const mouse = useRef<ShaderMouse>(NO_MOUSE);
  const enabled = options?.enabled ?? false;
  const spring = springOptions(options?.springOptions);
  const rect = useRef<DOMRect | null>(null);
  const measure = useCallback(() => {
    if (elementRef.current) rect.current = elementRef.current.getBoundingClientRect();
  }, [elementRef]);

  const shared = enabled ? sharedPointer() : undefined;
  const idleX = useMotionValue(0);
  const idleY = useMotionValue(0);
  const clientX = shared?.x ?? idleX;
  const clientY = shared?.y ?? idleY;
  const targetX = useTransform(clientX, (x) => toUV(rect.current, x, clientY.get())[0]);
  const targetY = useTransform(clientY, (y) => toUV(rect.current, clientX.get(), y)[1]);
  const pressed = useMotionValue(0);
  const hovered = useMotionValue(0);
  const x = useSpring(targetX, spring);
  const y = useSpring(targetY, spring);
  const pointerDown = useSpring(pressed, spring);
  const hover01 = useSpring(hovered, spring);
  const velocityX = useVelocity(x);
  const velocityY = useVelocity(y);

  useEffect(() => {
    const element = elementRef.current;
    if (!enabled || !element) return;
    measure();
    let entered = false;
    window.addEventListener("scroll", measure, { passive: true, capture: true });
    const stopWindowResize = resize(measure);
    const stopElementResize = resize(element, measure);
    const stopHover = hover(element, () => {
      measure();
      // Start the springs where the pointer is instead of sweeping in from 0.
      if (!entered) {
        entered = true;
        x.jump(targetX.get());
        y.jump(targetY.get());
      }
      frame.update(() => hovered.set(1));
      return () => frame.update(() => hovered.set(0));
    });
    const stopPress = press(element, () => {
      frame.update(() => pressed.set(1));
      return () => frame.update(() => pressed.set(0));
    });
    return () => {
      window.removeEventListener("scroll", measure, { capture: true });
      stopWindowResize();
      stopElementResize();
      stopHover();
      stopPress();
      mouse.current = NO_MOUSE;
    };
  }, [enabled, elementRef, measure, x, y, targetX, targetY, hovered, pressed]);

  useEffect(() => {
    if (!enabled) return;
    let id = 0;
    const sample = () => {
      mouse.current = { position: [x.get(), y.get(), velocityX.get(), velocityY.get()], pointerDown: pointerDown.get(), hover: hover01.get() };
      id = requestAnimationFrame(sample);
    };
    id = requestAnimationFrame(sample);
    return () => cancelAnimationFrame(id);
  }, [enabled, x, y, velocityX, velocityY, pointerDown, hover01]);

  return mouse;
}
