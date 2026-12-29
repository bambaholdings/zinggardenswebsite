// Different JavaScript engines may return neighbouring doubles for sin/cos.
// Match only the same SVG commands with negligible numeric serialization drift.
// Never round values: the original server and client strings remain intact.
const NUMBER = /[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/g;
const COMMANDS = /^[\s,MmZzLlHhVvCcSsQqTtAa]*$/;

export function isSvgRoundingDrift(server: string, client: string): boolean {
  if (server === client || server.length > 100_000 || client.length > 100_000) return false;
  if (!/^\s*[Mm]/.test(server) || !/^\s*[Mm]/.test(client)) return false;
  // Arc flags have their own 0/1 grammar. Leave arc paths to React rather than
  // treating a changed/invalid flag as an ordinary floating-point coordinate.
  if (/[Aa]/.test(server) || /[Aa]/.test(client)) return false;
  const left = [...server.matchAll(NUMBER)],
    right = [...client.matchAll(NUMBER)];
  if (!left.length || left.length !== right.length) return false;
  let aEnd = 0,
    bEnd = 0,
    different = false;
  for (let i = 0; i < left.length; i++) {
    const a = left[i]!,
      b = right[i]!;
    const aText = server.slice(aEnd, a.index),
      bText = client.slice(bEnd, b.index);
    if (aText !== bText || !COMMANDS.test(aText)) return false;
    const av = Number(a[0]),
      bv = Number(b[0]);
    if (!Number.isFinite(av) || !Number.isFinite(bv)) return false;
    if (a[0] !== b[0]) {
      const delta = Math.abs(av - bv);
      if (delta > 1e-9 || delta > 8 * Number.EPSILON * Math.max(Math.abs(av), Math.abs(bv))) return false;
      different = true;
    }
    aEnd = a.index! + a[0].length;
    bEnd = b.index! + b[0].length;
  }
  const tail = server.slice(aEnd);
  return different && tail === client.slice(bEnd) && COMMANDS.test(tail);
}

// Unitless SVG coordinate values only. CSS lengths, percentages, expressions,
// missing values and substantive differences retain React's normal diagnostics.
const COORDINATE = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/;
export function isSvgCoordinateRoundingDrift(server: string, client: unknown): boolean {
  if (typeof client !== "number" && typeof client !== "string") return false;
  const value = String(client);
  if (server === value || server.length > 64 || value.length > 64) return false;
  if (!COORDINATE.test(server) || !COORDINATE.test(value)) return false;
  const a = Number(server),
    b = Number(value);
  const delta = Math.abs(a - b);
  return (
    Number.isFinite(a) &&
    Number.isFinite(b) &&
    delta <= 1e-9 &&
    delta <= 8 * Number.EPSILON * Math.max(Math.abs(a), Math.abs(b))
  );
}
