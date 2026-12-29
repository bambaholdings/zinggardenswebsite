// What a <Shader> shows and does at a given moment: its canvas or only the fallback image,
// whether it animates, and whether it may create its WebGL renderer yet. The original
// runtime's rules, plus two of the kit's own that the page never shows differently:
// - a shader whose WebGL renderer can't be created (no WebGL2, a program that doesn't
//   compile on this GPU) shows its fallback image, as after a lost context, instead of an
//   empty canvas;
// - a canvas rendered from the first render (skipInitialFallback) waits for the
//   IntersectionObserver's first report before creating its renderer, so shaders that start
//   off screen never compile a program and hold a WebGL context only to drop it a frame later;
// - a shader whose context was lost (the browser keeps about 16 live WebGL contexts per page
//   and drops the oldest) shows its fallback image, as in the original, but gets a fresh
//   canvas the next time it comes into view, a few times at most, instead of keeping the image
//   for good; and a canvas that leaves the page gives its context back at once (releaseDetached),
//   rather than holding a slot of those 16 until it is garbage collected.

export type ShaderMode = "instant" | "progressive" | "fallback";

export interface ShaderStateInput {
  mode: ShaderMode;
  /** A fallback image with skipInitialFallback: the canvas is part of the first render. */
  startsVisible: boolean;
  inView: boolean;
  /** The IntersectionObserver has reported at least once (until then `inView` is a guess). */
  measured: boolean;
  reducedMotion: boolean;
  animated: boolean | undefined;
  /** The GL context was lost, a uniform failed to resolve or the renderer couldn't be created. */
  failed: boolean;
}

export interface ShaderState {
  /** Only the fallback image: no canvas. */
  fallbackOnly: boolean;
  /** The canvas shows straight away, without the fallback image over it first. */
  skipFallbackOverlay: boolean;
  animated: boolean;
  /** Draw one still frame (reduced motion, `animated: false`) instead of the animation loop. */
  singleFrame: boolean;
  /** Keep the canvas without a WebGL renderer for now. */
  holdRenderer: boolean;
}

export function shaderState({ mode, startsVisible, inView, measured, reducedMotion, animated, failed }: ShaderStateInput): ShaderState {
  const plays = (animated ?? true) && !reducedMotion;
  return {
    fallbackOnly: mode === "fallback" || !inView || failed,
    skipFallbackOverlay: startsVisible || reducedMotion,
    animated: plays,
    singleFrame: !plays,
    holdRenderer: !measured,
  };
}

/** Fresh canvases a shader gets after lost contexts before it keeps its fallback image. */
export const CONTEXT_RETRIES = 2;

/** A shader whose context was lost and that is now off screen may try a fresh canvas when it is next in view. */
export function retriesAfterLoss({ lost, inView, retries }: { lost: boolean; inView: boolean; retries: number }): boolean {
  return lost && !inView && retries < CONTEXT_RETRIES;
}

/** The parts of a canvas and its context releaseDetached uses (a DOM canvas and its WebGL context have them). */
interface Releasable {
  canvas: { readonly isConnected: boolean };
  context: { isContextLost(): boolean; getExtension(name: "WEBGL_lose_context"): { loseContext(): void } | null };
}

/**
 * When a shader's canvas unmounts: once the current task is over (React may mount the same
 * canvas again straight away, as StrictMode does), a canvas no longer on the page loses its
 * context, which frees its slot now instead of when the canvas is garbage collected.
 */
export function releaseDetached({ canvas, context }: Releasable, later: (run: () => void) => void = (run) => setTimeout(run, 0)): void {
  later(() => {
    if (!canvas.isConnected && !context.isContextLost()) context.getExtension("WEBGL_lose_context")?.loseContext();
  });
}
