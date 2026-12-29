// CSS timing strings can reach code components' Motion transitions. Motion's
// JavaScript driver expects its named easings or numeric Bezier control points.
// Keep the same CSS curve; leave all unrecognized values to Motion unchanged.

type Bezier = [number, number, number, number];
const number = "[+-]?(?:\\d*\\.\\d+|\\d+)(?:[eE][+-]?\\d+)?";
const space = "[\\t\\n\\f\\r ]*";
const cubic = new RegExp(`^cubic-bezier\\(${space}(${number})${space},${space}(${number})${space},${space}(${number})${space},${space}(${number})${space}\\)$`, "i");

export function cssMotionEase(value: "ease" | "ease-in" | "ease-out" | "ease-in-out" | `cubic-bezier(${string})`): Bezier;
export function cssMotionEase<T>(value: T): T | Bezier;
export function cssMotionEase(value: unknown): unknown {
  if (typeof value !== "string") return value;
  const text = value.replace(/^[\t\n\f\r ]+|[\t\n\f\r ]+$/g, "");
  switch (text.toLowerCase()) {
    case "ease": return [.25, .1, .25, 1];
    case "ease-in": return [.42, 0, 1, 1];
    case "ease-out": return [0, 0, .58, 1];
    case "ease-in-out": return [.42, 0, .58, 1];
  }
  const match = cubic.exec(text);
  if (!match) return value;
  const points = match.slice(1).map(Number);
  if (points.some(point => !Number.isFinite(point)) || points[0] < 0 || points[0] > 1 || points[2] < 0 || points[2] > 1) return value;
  return points as Bezier;
}
