"use client";

import { useEffect, useId, useState, type ComponentPropsWithRef } from "react";
import { isSvgRoundingDrift } from "./svg-path-values";

/**
 * Preserve exact SSR path bytes for the first hydration when engines differ
 * only in the last floating-point digits. The normal client calculation takes
 * over after commit; later prop changes and CSR mounts are unchanged. A real
 * geometry disagreement is passed through so React still reports it.
 *
 * The marker comes from React's request/tree-scoped useId, not path contents or
 * a process-global counter. No path precision, geometry or warning policy is
 * changed, and the existing path node (including its ref) is retained.
 */
export function HydratedSvgPath(props: ComponentPropsWithRef<"path">) {
  const id = useId();
  const [initial, setInitial] = useState(() => {
    const server =
      typeof document === "undefined"
        ? null
        : document.querySelector(`path[data-deframer-svg-path="${CSS.escape(id)}"]`)?.getAttribute("d");
    return typeof server === "string" && typeof props.d === "string" && isSvgRoundingDrift(server, props.d)
      ? { client: props.d, server }
      : null;
  });
  // Release the snapshot once used; matching paths and CSR mounts need no
  // second render and retain no duplicate path strings.
  useEffect(() => {
    if (initial) setInitial(null);
  }, [initial]);
  const d = initial && props.d === initial.client ? initial.server : props.d;
  return <path {...props} d={d} data-deframer-svg-path={id} />;
}
