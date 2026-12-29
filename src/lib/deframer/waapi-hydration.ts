"use client";

import { useSyncExternalStore } from "react";

const subscribeNever = () => () => {};
const serverSupport = () => false;

/** Only the initial style uses the server's unsupported-WAAPI branch. The
 * original feature constant still controls effects/hooks. CSR mounts and all
 * post-hydration renders use the browser result, including unsupported devices. */
export function useHydratedWaapiSupport(supported: boolean): boolean {
  return useSyncExternalStore(subscribeNever, () => supported, serverSupport);
}

/** Motion serializes a MotionValue transform after the ordinary styles. Keep
 * the hydration snapshot in that same position: otherwise React falls back to
 * CSSOM values, which normalize e.g. translateX(-0px) to translateX(0px).
 * The source object is evaluated first, preserving its expression order. */
export function withHydratedWaapiStyle<T extends { transform?: unknown }>(style: T): T {
  const { transform, ...rest } = style;
  return { ...rest, transform } as T;
}
