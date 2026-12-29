"use client";

import { useEffect, useId, useState, type ComponentPropsWithRef } from "react";
import { isSvgCoordinateRoundingDrift } from "./svg-path-values";

const COORDINATES = ["x1", "y1", "x2", "y2"] as const;
type Coordinate = (typeof COORDINATES)[number];
type Props = ComponentPropsWithRef<"line">;

/**
 * The line counterpart of HydratedSvgPath: retain only near-identical server
 * coordinates for first hydration, then release them for exact client updates.
 * Other attributes and real geometry differences keep normal React behavior.
 */
export function HydratedSvgLine(props: Props) {
  const id = useId();
  const [initial, setInitial] = useState(() => {
    if (typeof document === "undefined") return null;
    const line = document.querySelector(`line[data-deframer-svg-line="${CSS.escape(id)}"]`);
    if (!line) return null;
    const values: Partial<Record<Coordinate, { client: Props[Coordinate]; server: string }>> = {};
    for (const key of COORDINATES) {
      const server = line.getAttribute(key);
      if (server !== null && isSvgCoordinateRoundingDrift(server, props[key]))
        values[key] = { client: props[key], server };
    }
    return Object.keys(values).length ? values : null;
  });
  useEffect(() => {
    if (initial) setInitial(null);
  }, [initial]);
  const coordinates: Partial<Pick<Props, Coordinate>> = {};
  for (const key of COORDINATES) {
    const value = initial?.[key];
    if (value && Object.is(props[key], value.client)) coordinates[key] = value.server;
  }
  return <line {...props} {...coordinates} data-deframer-svg-line={id} />;
}
