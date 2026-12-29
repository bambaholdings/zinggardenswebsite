"use client";

// <Shader> renders a defineShader() module (the original runtime "shader" effects: animated
// gradients, noise, glass, chromatic aberration …) into a WebGL2 canvas.
//
// Published behaviour this mirrors:
// - The canvas only exists while the shader is on screen; off screen (and on
//   the server, unless `skipInitialFallback`) the `fallbackImage` is shown.
// - mode="progressive" first paints one still frame behind the fallback, then
//   fades the fallback out and starts animating shortly after.
// - Reduced motion renders a single still frame instead of animating.
// - Uniform textures load asynchronously; a failed load or a lost GL context
//   falls back to the image.
// The kit also falls back to the image when the renderer can't be created, and creates
// no renderer before the shader is known to be on screen (shader/state.ts).

import { forwardRef, memo, startTransition, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import { MotionConfigContext } from "motion/react";
import { BackgroundImage } from "./content-image";
import { Frame } from "./content-frame";
import { useMergedRef } from "./content-utils";
import { DEFAULT_FRAGMENT_SHADER, DEFAULT_VERTEX_SHADER, type PreparedBuffer } from "./shader/config";
import { NO_MOUSE, releaseTextureSource, ShaderRenderer, type GLUniforms, type ShaderMouse } from "./shader/renderer";
import { resolveUniforms, type ShaderUniformInputs } from "./shader/uniforms";
import { useShaderMouse, type ShaderMouseOptions } from "./shader/mouse";
import { releaseDetached, retriesAfterLoss, shaderState } from "./shader/state";

export { defineShader } from "./shader/config";

const useIsomorphicLayoutEffect = typeof document !== "undefined" ? useLayoutEffect : useEffect;

type ResolutionScale = number | "performance" | "consistent";

const overlayStyle: CSSProperties = { position: "absolute", inset: 0, width: "100%", height: "100%" };
const canvasStyle: CSSProperties = { display: "block", width: "100%", height: "100%" };

/** Delay between the first still frame and animation start in progressive mode. */
const PLAY_DELAY = 250;
/** How long progressive mode lets the page settle before showing the canvas. */
const SETTLE_DELAY = 300;
const SECONDS = 0.001;

const resolveScale = (scale: ResolutionScale | undefined) =>
  typeof scale === "number" ? scale : scale === "performance" ? 0.75 : scale === "consistent" ? 0 : 1;

/** Seconds since start, plus the frame delta (1/60 for the very first frame). */
function timing(nowMs: number, start: number, last: number) {
  const current = nowMs * SECONDS;
  return { current, elapsed: current - start, delta: last === start ? 1 / 60 : current - last };
}

function isEqual(a: unknown, b: unknown): boolean {
  if (Object.is(a, b)) return true;
  if (!a || !b || typeof a !== "object" || typeof b !== "object") return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const keysA = Object.keys(a);
  if (keysA.length !== Object.keys(b).length) return false;
  return keysA.every((key) => isEqual((a as any)[key], (b as any)[key]));
}

/** Keep the previous object while the new one is deep-equal (generated code passes fresh literals). */
function useStableValue<T>(value: T): T {
  const ref = useRef(value);
  if (!isEqual(ref.current, value)) ref.current = value;
  return ref.current;
}

/**
 * The original runtime honours prefers-reduced-motion when the site opts in via
 * <MotionConfig reducedMotion="user">. Read after mount so server and
 * hydration renders agree.
 */
function useReducedMotionAfterMount(): boolean {
  const { reducedMotion } = useContext(MotionConfigContext);
  const [reduce, setReduce] = useState(reducedMotion === "always");
  useEffect(() => {
    if (reducedMotion !== "user") return setReduce(reducedMotion === "always");
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduce(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, [reducedMotion]);
  return reduce;
}

/** Whether the element is on screen, and whether that has been measured yet (until then it is `initial`). */
function useInView(ref: RefObject<HTMLElement | null>, initial: boolean): { inView: boolean; measured: boolean } {
  const [state, setState] = useState({ inView: initial, measured: false });
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    // Without an observer the first guess stands.
    if (typeof IntersectionObserver === "undefined") return startTransition(() => setState({ inView: initial, measured: true }));
    const observer = new IntersectionObserver(([entry]) => entry && startTransition(() => setState({ inView: entry.isIntersecting, measured: true })), { threshold: 0 });
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, initial]);
  return state;
}

// ---------------------------------------------------------------------------
// Fallback images

const FallbackImage = memo(function FallbackImage({ src }: { src?: string }) {
  return src ? <BackgroundImage image={{ src, fit: "fill", loading: "lazy" }} draggable={false} alt="" /> : null;
});

// ---------------------------------------------------------------------------
// Uniform resolution

/** Resolves `uniforms` whenever they (deeply) change; textures stay cached across shaders. */
function useResolvedUniforms(
  uniforms: ShaderUniformInputs | undefined,
  canvasRef: RefObject<HTMLCanvasElement | null>,
  heightmapSource: string | undefined,
  onSucceeded: (() => void) | undefined,
  onFailed: (() => void) | undefined,
) {
  const stable = useStableValue(uniforms);
  const [state, setState] = useState<{ uniforms: GLUniforms; ready: boolean }>({ uniforms: {}, ready: stable === undefined });
  useEffect(() => {
    if (!stable) {
      startTransition(() => setState({ uniforms: {}, ready: true }));
      return;
    }
    const controller = new AbortController();
    const videos: HTMLVideoElement[] = [];
    resolveUniforms(stable, canvasRef.current, heightmapSource, controller.signal, videos)
      .then((resolved) => {
        if (controller.signal.aborted) return;
        startTransition(() => setState({ uniforms: resolved, ready: true }));
        onSucceeded?.();
      })
      .catch(() => !controller.signal.aborted && onFailed?.());
    return () => {
      controller.abort();
      videos.forEach(releaseTextureSource);
    };
  }, [stable, canvasRef, heightmapSource, onSucceeded, onFailed]);
  return state;
}

/** Play uniform videos while the shader animates; otherwise rewind and show their first frame. */
function useUniformVideos(uniforms: GLUniforms, playing: boolean, redraw: () => void) {
  const wasPlaying = useRef(false);
  useIsomorphicLayoutEffect(() => {
    const started = playing && !wasPlaying.current;
    wasPlaying.current = playing;
    let seeking = false;
    for (const uniform of Object.values(uniforms)) {
      if (uniform.type !== "sampler2D" || !(uniform.value instanceof HTMLVideoElement)) continue;
      const video = uniform.value;
      if (playing) {
        if (started) video.currentTime = 0;
        video.play().catch(() => {});
      } else {
        video.pause();
        if (video.currentTime !== 0) {
          video.addEventListener("seeked", redraw, { once: true });
          video.currentTime = 0;
          seeking = true;
        }
      }
    }
    if (seeking) redraw();
  }, [uniforms, playing, redraw]);
}

// ---------------------------------------------------------------------------
// Canvas

interface CanvasProps {
  vertexShader?: string;
  fragmentShader?: string;
  animated?: boolean;
  resolutionScale?: ResolutionScale;
  uniforms?: ShaderUniformInputs;
  onError?: (error: Error) => void;
  onReady?: () => void;
  onContextLost?: () => void;
  onUniformResolutionSucceeded?: () => void;
  onUniformResolutionFailed?: () => void;
  /** Draw one frame at t=0 (on demand) instead of running the animation loop. */
  singleFrame?: boolean;
  /** Create no WebGL renderer for now (uniforms still resolve). */
  holdRenderer?: boolean;
  heightmapSource?: string;
  mouseRef?: RefObject<ShaderMouse>;
  buffers?: PreparedBuffer[];
}

function ShaderCanvas({
  vertexShader = DEFAULT_VERTEX_SHADER,
  fragmentShader = DEFAULT_FRAGMENT_SHADER,
  animated = true,
  resolutionScale,
  uniforms,
  onError,
  onReady,
  onContextLost,
  onUniformResolutionSucceeded,
  onUniformResolutionFailed,
  singleFrame = false,
  holdRenderer = false,
  heightmapSource,
  mouseRef,
  buffers,
}: CanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<ShaderRenderer | null>(null);
  const frameId = useRef(0);
  const startTime = useRef(0);
  const lastTime = useRef(0);
  const [rendererReady, setRendererReady] = useState(false);
  const { uniforms: resolved, ready: uniformsReady } = useResolvedUniforms(uniforms, canvasRef, heightmapSource, onUniformResolutionSucceeded, onUniformResolutionFailed);

  // Latest props for the render loop, without restarting it.
  const latest = useRef({ resolved, animated, singleFrame, onReady, onContextLost });
  useIsomorphicLayoutEffect(() => {
    Object.assign(latest.current, { animated, singleFrame, onReady, onContextLost });
  }, [animated, singleFrame, onReady, onContextLost]);
  const mouse = () => mouseRef?.current ?? NO_MOUSE;

  // onReady fires once, after the first frame with resolved uniforms.
  const hasRendered = useRef(false);
  const markRendered = useCallback(() => {
    if (hasRendered.current || !uniformsReady) return;
    hasRendered.current = true;
    latest.current.onReady?.();
  }, [uniformsReady]);

  // Resize the drawing buffer only when the measured CSS size / DPR changed.
  const measured = useRef({ width: 0, height: 0, dpr: 0 });
  const applied = useRef({ width: 0, height: 0, dpr: 0 });
  const measure = useCallback(() => {
    const canvas = canvasRef.current;
    if (canvas) measured.current = { width: canvas.offsetWidth, height: canvas.offsetHeight, dpr: window.devicePixelRatio };
  }, []);
  const syncSize = useCallback(() => {
    const renderer = rendererRef.current;
    if (!renderer || isEqual(measured.current, applied.current)) return;
    renderer.resize();
    applied.current = { ...measured.current };
  }, []);

  const drawStill = useCallback(() => {
    const renderer = rendererRef.current;
    if (!renderer || !uniformsReady) return;
    syncSize();
    renderer.render(0, 0, latest.current.resolved, mouse());
    markRendered();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [uniformsReady, syncSize, markRendered, mouseRef]);

  const tick = useCallback(
    (now: number) => {
      const renderer = rendererRef.current;
      if (!renderer) return;
      if (latest.current.singleFrame) return drawStill();
      if (!uniformsReady) {
        frameId.current = requestAnimationFrame(tick);
        return;
      }
      // Time starts at the first frame actually drawn.
      if (!hasRendered.current) startTime.current = lastTime.current = now * SECONDS;
      syncSize();
      const { current, elapsed, delta } = timing(now, startTime.current, lastTime.current);
      lastTime.current = current;
      renderer.render(elapsed, delta, latest.current.resolved, mouse());
      markRendered();
      if (!latest.current.singleFrame && latest.current.animated) frameId.current = requestAnimationFrame(tick);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [uniformsReady, drawStill, syncSize, markRendered, mouseRef],
  );

  // New uniforms: still shaders redraw immediately, animated ones pick them up next frame.
  useIsomorphicLayoutEffect(() => {
    latest.current.resolved = resolved;
    if (latest.current.singleFrame && rendererRef.current) drawStill();
  }, [resolved, drawStill]);

  useUniformVideos(resolved, animated && !singleFrame && uniformsReady && rendererReady, drawStill);

  // The canvas's context, once a renderer has had one (built or not): given back when the canvas leaves the page.
  const contextRef = useRef<WebGL2RenderingContext | null>(null);

  // Create the renderer once uniforms are ready; rebuild when the program changes.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !uniformsReady || holdRenderer) return;
    hasRendered.current = false;
    try {
      rendererRef.current = new ShaderRenderer(canvas, vertexShader, fragmentShader, resolveScale(resolutionScale), () => latest.current.onContextLost?.(), buffers);
      contextRef.current = rendererRef.current.gl;
      applied.current = { width: 0, height: 0, dpr: 0 };
      measure();
      syncSize();
      startTime.current = lastTime.current = performance.now() * SECONDS;
      if (latest.current.singleFrame) drawStill();
      else frameId.current = requestAnimationFrame(tick);
      startTransition(() => setRendererReady(true));
    } catch (error) {
      // A program that doesn't build still created the context (the same one getContext returns now).
      contextRef.current ??= canvas.getContext("webgl2");
      startTransition(() => setRendererReady(false));
      if (error instanceof Error) onError?.(error);
    }
    return () => {
      cancelAnimationFrame(frameId.current);
      rendererRef.current?.dispose();
      rendererRef.current = null;
    };
  }, [vertexShader, fragmentShader, resolutionScale, buffers, uniformsReady, holdRenderer, tick, drawStill, measure, syncSize, onError]);

  // Given back when the canvas leaves the page.
  useEffect(() => {
    const canvas = canvasRef.current;
    return () => {
      if (canvas && contextRef.current) releaseDetached({ canvas, context: contextRef.current });
    };
  }, []);

  // Restart the loop when animation is switched (back) on.
  const previous = useRef({ animated, singleFrame });
  useEffect(() => {
    const resumed = (animated && !previous.current.animated) || (!singleFrame && previous.current.singleFrame);
    previous.current = { animated, singleFrame };
    if (!resumed || !rendererRef.current) return;
    startTime.current = lastTime.current = performance.now() * SECONDS;
    cancelAnimationFrame(frameId.current);
    frameId.current = requestAnimationFrame(tick);
  }, [animated, singleFrame, tick]);

  // Keep the drawing buffer in sync with layout size and device pixel ratio.
  const onResize = useCallback(() => {
    const renderer = rendererRef.current;
    if (!renderer || !uniformsReady) return;
    measure();
    if (latest.current.singleFrame) return drawStill();
    syncSize();
    const { current, elapsed, delta } = timing(performance.now(), startTime.current, lastTime.current);
    lastTime.current = current;
    renderer.render(elapsed, delta, latest.current.resolved, mouse());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [uniformsReady, measure, drawStill, syncSize, mouseRef]);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const observer = new ResizeObserver(onResize);
    observer.observe(canvas);
    let dprQuery = window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`);
    const onDprChange = () => {
      onResize();
      dprQuery.removeEventListener("change", onDprChange);
      dprQuery = window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`);
      dprQuery.addEventListener("change", onDprChange);
    };
    dprQuery.addEventListener("change", onDprChange);
    return () => {
      observer.disconnect();
      dprQuery.removeEventListener("change", onDprChange);
    };
  }, [onResize]);

  return <canvas ref={canvasRef} style={canvasStyle} draggable={false} />;
}

// ---------------------------------------------------------------------------
// Canvas + fallback overlay

/** `false` until `delay` ms after mount when `wait` is set (lets progressive shaders stay out of the critical path). */
function useSettled(wait: boolean): boolean {
  const [settled, setSettled] = useState(!wait);
  useIsomorphicLayoutEffect(() => {
    if (!wait) {
      startTransition(() => setSettled(true));
      return;
    }
    startTransition(() => setSettled(false));
    const timeout = window.setTimeout(() => startTransition(() => setSettled(true)), SETTLE_DELAY);
    return () => window.clearTimeout(timeout);
  }, [wait]);
  return settled;
}

interface OverlayProps extends CanvasProps {
  mode: "instant" | "progressive" | "fallback";
  fallbackImage?: string;
  skipInitialFallback?: boolean;
}

const ShaderWithFallback = memo(function ShaderWithFallback({ mode, fallbackImage, skipInitialFallback, singleFrame, onReady, ...canvasProps }: OverlayProps) {
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const progressive = mode === "progressive";
  const hasFallback = !!fallbackImage;
  const skipFallback = !!(skipInitialFallback && hasFallback);
  const waitToSettle = progressive && hasFallback && !skipFallback;
  const settled = useSettled(waitToSettle);
  const onReadyRef = useRef(onReady);
  useIsomorphicLayoutEffect(() => {
    onReadyRef.current = onReady;
  }, [onReady]);
  const handleReady = useCallback(() => {
    startTransition(() => setReady(true));
    onReadyRef.current?.();
  }, []);

  useEffect(() => {
    if (!progressive || !ready || !settled) return;
    const timeout = window.setTimeout(() => startTransition(() => setPlaying(true)), PLAY_DELAY);
    return () => window.clearTimeout(timeout);
  }, [progressive, settled, ready]);

  const canvasHidden = waitToSettle && !settled;
  const still = singleFrame || canvasHidden || (progressive && !skipFallback && !playing);
  const showFallback = hasFallback && !skipFallback && (!settled || !ready);
  return (
    <>
      <div style={{ ...overlayStyle, opacity: canvasHidden ? 0 : 1 }}>
        <ShaderCanvas {...canvasProps} singleFrame={still} onReady={handleReady} />
      </div>
      {fallbackImage && !skipFallback && (
        <div style={{ ...overlayStyle, opacity: showFallback ? 1 : 0, transition: "opacity 200ms ease-in-out", pointerEvents: "none" }}>
          <FallbackImage src={fallbackImage} />
        </div>
      )}
    </>
  );
});

// ---------------------------------------------------------------------------
// Public component

export interface ShaderProps {
  mode?: "instant" | "progressive" | "fallback";
  fallbackImage?: string;
  /** Render the canvas straight away (server render included) instead of the fallback image. */
  skipInitialFallback?: boolean;
  style?: CSSProperties;
  width?: number | string;
  height?: number | string;
  vertexShader?: string;
  fragmentShader?: string;
  animated?: boolean;
  uniforms?: ShaderUniformInputs;
  onError?: (error: Error) => void;
  onReady?: () => void;
  resolutionScale?: ResolutionScale;
  heightmapSource?: string;
  mouse?: ShaderMouseOptions;
  buffers?: PreparedBuffer[];
  [prop: string]: any;
}

/** The Frame every shader renders into (`data-component-type="Shader"`). */
const ShaderFrame = forwardRef<HTMLElement, any>(function ShaderFrame({ children, style, ...rest }, ref) {
  return (
    <Frame ref={ref} __fromCanvasComponent style={{ borderRadius: "inherit", cornerShape: "inherit", ...style, overflow: "hidden" }} {...rest} componentType="Shader">
      {children}
    </Frame>
  );
});

export const Shader = forwardRef<HTMLElement, ShaderProps>(function Shader(
  {
    mode = "instant",
    fallbackImage,
    skipInitialFallback,
    style,
    width,
    height,
    vertexShader,
    fragmentShader,
    animated,
    uniforms,
    onError,
    onReady,
    resolutionScale,
    heightmapSource,
    mouse,
    buffers,
    // Editor-only props that must not reach the DOM.
    placeholder: _placeholder,
    poolId: _poolId,
    isSelected: _isSelected,
    isMultiSelected: _isMultiSelected,
    isPreviewActive: _isPreviewActive,
    ...rest
  },
  forwardedRef,
) {
  const [elementRef, setRef] = useMergedRef<HTMLElement>(forwardedRef);
  const mouseRef = useShaderMouse(elementRef, mouse);
  // With skipInitialFallback the canvas is part of the first render; otherwise it waits to be seen.
  const startsVisible = !!(fallbackImage && skipInitialFallback);
  const { inView, measured } = useInView(elementRef, startsVisible);
  const reducedMotion = useReducedMotionAfterMount();

  const [contextLost, setContextLost] = useState(false);
  const [uniformsFailed, setUniformsFailed] = useState(false);
  const [rendererFailed, setRendererFailed] = useState(false);
  const handleContextLost = useCallback(() => startTransition(() => setContextLost(true)), []);
  const handleUniformsFailed = useCallback(() => startTransition(() => setUniformsFailed(true)), []);
  const handleUniformsSucceeded = useCallback(() => startTransition(() => setUniformsFailed(false)), []);
  // The latest onError, read when the renderer fails (a new callback must not rebuild the renderer).
  const onErrorRef = useRef(onError);
  useIsomorphicLayoutEffect(() => {
    onErrorRef.current = onError;
  }, [onError]);
  const handleRendererError = useCallback((error: Error) => {
    startTransition(() => setRendererFailed(true));
    onErrorRef.current?.(error);
  }, []);

  // A lost context: the fallback image, then a fresh canvas once the shader has left the screen and comes back.
  const retries = useRef(0);
  useEffect(() => {
    if (!retriesAfterLoss({ lost: contextLost, inView, retries: retries.current })) return;
    retries.current++;
    startTransition(() => setContextLost(false));
  }, [contextLost, inView]);

  const state = shaderState({ mode, startsVisible, inView, measured, reducedMotion, animated, failed: contextLost || uniformsFailed || rendererFailed });
  const frameProps = { style, width, height, ...rest };

  if (state.fallbackOnly) {
    return (
      <ShaderFrame ref={setRef} {...frameProps}>
        {state.skipFallbackOverlay && !inView ? null : <FallbackImage src={fallbackImage} />}
      </ShaderFrame>
    );
  }
  return (
    <ShaderFrame ref={setRef} {...frameProps}>
      <ShaderWithFallback
        mode={mode}
        fallbackImage={fallbackImage}
        skipInitialFallback={state.skipFallbackOverlay}
        onReady={onReady}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        resolutionScale={resolutionScale}
        onError={handleRendererError}
        onContextLost={handleContextLost}
        onUniformResolutionSucceeded={handleUniformsSucceeded}
        onUniformResolutionFailed={handleUniformsFailed}
        heightmapSource={heightmapSource}
        buffers={buffers}
        animated={state.animated}
        singleFrame={state.singleFrame}
        holdRenderer={state.holdRenderer}
        mouseRef={mouseRef}
      />
    </ShaderFrame>
  );
});
