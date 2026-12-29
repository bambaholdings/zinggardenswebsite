// Turn <Shader uniforms> (property-control values: numbers, colors, images,
// videos, color arrays) into GL-ready uniforms. Images load asynchronously and
// are cached by URL so several shaders sharing a texture fetch it once.

import { Color, clampRGB } from "../content-color";
import { arrayLengthName, heightmapUniformName, uniformName } from "./config";
import { canHaveHeightmap, createHeightmap } from "./heightmap";
import { releaseTextureSource, type GLUniform, type GLUniforms, type TextureSource } from "./renderer";

/** One entry of the `uniforms` prop, keyed by GLSL uniform name (`u_speed`). */
export type ShaderUniformInput =
  | { type: "number" | "enum"; value: number }
  | { type: "boolean"; value: boolean }
  | { type: "color"; value: string }
  | { type: "responsiveimage" | "file"; value: string | { src?: string } | undefined }
  | { type: "array"; value: string[] };

export type ShaderUniformInputs = Record<string, ShaderUniformInput>;

const MAX_CACHED_IMAGES = 30;
const MAX_CACHED_HEIGHTMAPS = 20;
const MAX_SVG_SIZE = 4096; // SVGs are rasterised at this size (longest side) for crisp sampling
const VIDEO_TIMEOUT = 10_000;
const VIDEO_EXTENSIONS = [".mp4", ".m4v"];

// ---------------------------------------------------------------------------
// Small bounded caches

function remember<V>(cache: Map<string, V>, limit: number, key: string, value: V): V {
  if (cache.size >= limit) {
    const oldest = cache.keys().next().value;
    if (oldest !== undefined) cache.delete(oldest);
  }
  cache.set(key, value);
  return value;
}

const imageLoads = new Map<string, Promise<HTMLImageElement | HTMLCanvasElement>>();
const heightmaps = new Map<string, HTMLCanvasElement>();

// ---------------------------------------------------------------------------
// Textures

function hasExtension(url: string, extensions: string[]) {
  let path: string;
  try {
    path = new URL(url, "https://placeholder").pathname.toLowerCase();
  } catch {
    path = url.toLowerCase();
  }
  return extensions.some((extension) => path.endsWith(extension));
}

/** SVGs have no useful natural resolution: draw them big onto a canvas. */
function rasteriseSVG(image: HTMLImageElement): HTMLCanvasElement | undefined {
  const { naturalWidth: width, naturalHeight: height } = image;
  if (width <= 0 || height <= 0) return undefined;
  const scale = MAX_SVG_SIZE / Math.max(width, height);
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(width * scale));
  canvas.height = Math.max(1, Math.round(height * scale));
  const context = canvas.getContext("2d");
  if (!context) return undefined;
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  canvas.dataset.src = image.src;
  return canvas;
}

function loadImage(url: string): Promise<HTMLImageElement | HTMLCanvasElement> {
  const cached = imageLoads.get(url);
  if (cached) return cached;
  const load = new Promise<HTMLImageElement | HTMLCanvasElement>((resolve, reject) => {
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.onload = () => resolve((hasExtension(url, [".svg"]) && rasteriseSVG(image)) || image);
    image.onerror = () => reject(new Error(`Failed to load texture from "${url}"`));
    image.src = url;
  });
  // A failed load may succeed next time: forget it.
  load.catch(() => imageLoads.get(url) === load && imageLoads.delete(url));
  return remember(imageLoads, MAX_CACHED_IMAGES, url, load);
}

function loadVideo(url: string, signal: AbortSignal): Promise<HTMLVideoElement> {
  return new Promise((resolve, reject) => {
    const video = document.createElement("video");
    video.crossOrigin = "anonymous";
    video.muted = true;
    video.loop = true;
    video.setAttribute("playsinline", "");
    video.preload = "auto";
    const fail = (message: string) => {
      cleanup();
      releaseTextureSource(video);
      reject(new Error(message));
    };
    const onAbort = () => fail("Video texture load aborted");
    const onError = () => fail(`Failed to load video texture from "${url}"`);
    const timeout = window.setTimeout(() => fail(`Timed out loading video texture from "${url}"`), VIDEO_TIMEOUT);
    const cleanup = () => {
      window.clearTimeout(timeout);
      signal.removeEventListener("abort", onAbort);
      video.removeEventListener("error", onError);
    };
    if (signal.aborted) return onAbort();
    signal.addEventListener("abort", onAbort, { once: true });
    video.addEventListener("error", onError, { once: true });
    video.addEventListener("loadeddata", () => (cleanup(), resolve(video)), { once: true });
    video.src = url;
  });
}

const textureURL = (value: unknown): string | undefined =>
  typeof value === "string" ? value : value && typeof value === "object" && typeof (value as any).src === "string" ? (value as any).src : undefined;

export const isVideoURL = (url: string) => hasExtension(url, VIDEO_EXTENSIONS);

function heightmapFor(image: TextureSource): HTMLCanvasElement | undefined {
  if (!canHaveHeightmap(image)) return undefined;
  const key = image instanceof HTMLImageElement ? image.src : (image as HTMLCanvasElement).dataset.src;
  if (!key) return createHeightmap(image);
  const cached = heightmaps.get(key);
  if (cached) return cached;
  const created = createHeightmap(image);
  return created ? remember(heightmaps, MAX_CACHED_HEIGHTMAPS, key, created) : undefined;
}

// ---------------------------------------------------------------------------
// Colors

const colorProbe = { context: null as CanvasRenderingContext2D | null };

/** Resolve `var(--token, fallback)` against the canvas, then convert to sRGB 0–1 floats. */
export function colorToVec4(value: string, element: Element | null): number[] {
  let color = value;
  const variable = /^\s*var\(\s*(--[^,\s)]+)\s*(?:,\s*([\s\S]*))?\)\s*$/.exec(value);
  if (variable) {
    const computed = element ? getComputedStyle(element).getPropertyValue(variable[1]).trim() : "";
    color = computed || variable[2]?.trim() || value;
  }
  const parsed = Color(clampRGB(color));
  if (parsed.isValid !== false) return [parsed.r / 255, parsed.g / 255, parsed.b / 255, parsed.a];
  return probeColor(color);
}

/** Any other CSS color syntax (oklch, lab, …): let the browser paint one pixel and read it back. */
function probeColor(color: string): number[] {
  colorProbe.context ??= Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d", { willReadFrequently: true });
  const context = colorProbe.context;
  if (!context) return [0, 0, 0, 1];
  context.clearRect(0, 0, 1, 1);
  context.fillStyle = "#000";
  context.fillStyle = color;
  context.fillRect(0, 0, 1, 1);
  const [r, g, b, a] = context.getImageData(0, 0, 1, 1).data;
  return [r / 255, g / 255, b / 255, a / 255];
}

// ---------------------------------------------------------------------------
// Resolution

async function resolveOne(input: ShaderUniformInput, element: Element | null, signal: AbortSignal, videos: HTMLVideoElement[]): Promise<GLUniform | undefined> {
  switch (input.type) {
    case "number":
    case "enum":
      return { type: "float", value: input.value };
    case "boolean":
      return { type: "boolean", value: input.value };
    case "color":
      return { type: "vec4", value: colorToVec4(input.value, element) };
    case "array":
      return { type: "vec4[]", value: input.value.map((color) => colorToVec4(color, element)) };
    case "responsiveimage":
    case "file": {
      const url = textureURL(input.value);
      if (!url) return undefined;
      if (isVideoURL(url)) {
        const video = await loadVideo(url, signal);
        videos.push(video);
        return { type: "sampler2D", value: video };
      }
      return { type: "sampler2D", value: await loadImage(url) };
    }
    default:
      return undefined;
  }
}

/**
 * Resolve every uniform. Color arrays also get their `<name>_length`, and the
 * heightmap source image its generated `<name>_heightmap` companion. Videos
 * created for this call are reported through `videos` so the caller can stop
 * them when the uniforms change.
 */
export async function resolveUniforms(
  inputs: ShaderUniformInputs,
  element: Element | null,
  heightmapSource: string | undefined,
  signal: AbortSignal,
  videos: HTMLVideoElement[],
): Promise<GLUniforms> {
  const resolved: GLUniforms = {};
  const heightmapKey = heightmapSource ? uniformName(heightmapSource) : undefined;
  for (const [name, input] of Object.entries(inputs)) {
    const uniform = await resolveOne(input, element, signal, videos);
    if (!uniform) continue;
    resolved[name] = uniform;
    if (input.type === "array") resolved[arrayLengthName(name)] = { type: "int", value: input.value.length };
    if (heightmapSource && name === heightmapKey && uniform.type === "sampler2D") {
      const map = heightmapFor(uniform.value);
      if (map) resolved[heightmapUniformName(heightmapSource)] = { type: "sampler2D", value: map };
    }
  }
  return resolved;
}
