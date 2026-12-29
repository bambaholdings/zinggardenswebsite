// defineShader(): turns a shader module's config (fragment body + property
// controls + optional ping-pong buffers) into ready-to-compile GLSL. Every
// fragment gets the same generated head: version/precision, `v_uv` in,
// `fragColor` out, one uniform per property control and the built-in uniforms.

export const UNIFORM_PREFIX = "u_";
export const HEIGHTMAP_SUFFIX = "_heightmap";
export const LENGTH_SUFFIX = "_length";
export const BUFFER_SUFFIX = "_buffer";

/** Uniforms the renderer sets on every pass. */
export const BUILT_IN_UNIFORMS = {
  time: { name: "u_time", glslType: "float" },
  resolution: { name: "u_resolution", glslType: "vec2" },
  deltaTime: { name: "u_deltaTime", glslType: "float" },
  pixelRatio: { name: "u_pixelRatio", glslType: "float" },
  mousePosition: { name: "u_mousePosition", glslType: "vec4" },
  mousePointerDown: { name: "u_mousePointerDown", glslType: "float" },
  mouseHover: { name: "u_mouseHover", glslType: "float" },
} as const;

export type BufferFormat = "rgba8" | "r8" | "rg16f" | "rgba16f" | "rgba32f";
export const BUFFER_FORMATS = new Set<BufferFormat>(["rgba8", "r8", "rg16f", "rgba16f", "rgba32f"]);
const DEFAULT_BUFFER_SCALE = 0.5;
const DEFAULT_BUFFER_FORMAT: BufferFormat = "rgba8";

export const DEFAULT_VERTEX_SHADER = `#version 300 es
precision highp float;

in vec2 a_position;
in vec2 a_texCoord;

out vec2 v_uv;

void main() {
    v_uv = a_texCoord;
    gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

export const DEFAULT_FRAGMENT_SHADER = `#version 300 es
precision highp float;

in vec2 v_uv;
out vec4 fragColor;

void main() {
    fragColor = vec4(0.0);
}
`;

type ShaderControl = { type?: string; control?: { type?: string }; maxCount?: number; [key: string]: unknown };

interface BufferDefinition {
  name: string;
  fragment: string;
  resolutionScale?: number;
  format?: BufferFormat;
}

export interface ShaderConfig {
  title?: string;
  fragment: string;
  vertex?: string;
  common?: string;
  propertyControls?: Record<string, ShaderControl | undefined>;
  heightmapSource?: string;
  buffers?: BufferDefinition[];
  animated?: boolean;
  mouse?: "enabledByDefault" | "disabledByDefault";
  resolutionScale?: number | "performance" | "consistent";
  [key: string]: unknown;
}

/** A compiled-ready buffer pass, as the <Shader buffers> prop receives it. */
export interface PreparedBuffer {
  uniformName: string;
  fragment: string;
  resolutionScale: number;
  format: BufferFormat;
}

// ---------------------------------------------------------------------------
// Uniform naming

const sanitize = (key: string) => key.replace(/\W/gu, "_");
const isPrefixed = (name: string) => name.startsWith(UNIFORM_PREFIX) && name.length > UNIFORM_PREFIX.length;

export const uniformName = (key: string) => `${UNIFORM_PREFIX}${sanitize(key)}`;
export const heightmapUniformName = (key: string) => `${uniformName(key)}${HEIGHTMAP_SUFFIX}`;
export const bufferUniformName = (name: string) => `${uniformName(name)}${BUFFER_SUFFIX}`;
export const arrayLengthName = (uniform: string) => `${uniform}${LENGTH_SUFFIX}`;
/** `myColors` → `NUM_MY_COLORS` (the #define holding an array control's maxCount). */
const arrayMaxName = (key: string) => `NUM_${sanitize(key).replace(/[a-z0-9](?=[A-Z])/g, "$&_").toUpperCase()}`;

function glslType(controlType: string | undefined, key: string): string {
  switch (controlType) {
    case "number":
    case "enum":
    case "boolean":
      return "float";
    case "color":
      return "vec4";
    case "responsiveimage":
    case "file":
      return "sampler2D";
    default:
      throw new Error(`Shader property control "${key}" has unsupported type "${controlType}".`);
  }
}

// ---------------------------------------------------------------------------
// GLSL head

function shaderHead(controls: ShaderConfig["propertyControls"], heightmapSource?: string, bufferNames?: string[]): string {
  const lines = ["#version 300 es", "precision highp float;", "", "in vec2 v_uv;", "out vec4 fragColor;"];
  const entries = Object.entries(controls ?? {}).filter((entry): entry is [string, ShaderControl] => !!entry[1]);
  if (entries.length > 0) {
    const arrays = entries.filter(([, control]) => control.type === "array");
    if (arrays.length > 0) {
      lines.push("");
      for (const [key, control] of arrays) {
        if (control.control?.type !== "color") throw new Error(`Shader array control "${key}" is not supported. Only color arrays may be defined.`);
        if (typeof control.maxCount !== "number") throw new Error(`Shader array control "${key}" must have a maxCount.`);
        lines.push(`#define ${arrayMaxName(key)} ${control.maxCount}`);
      }
    }
    lines.push("");
    for (const [key, control] of entries) {
      const name = uniformName(key);
      if (control.type === "array") lines.push(`uniform vec4 ${name}[${arrayMaxName(key)}];`, `uniform int ${arrayLengthName(name)};`);
      else lines.push(`uniform ${glslType(control.type, key)} ${name};`);
    }
  }
  if (heightmapSource) lines.push(`uniform sampler2D ${heightmapUniformName(heightmapSource)};`);
  if (bufferNames?.length) {
    lines.push("");
    for (const name of bufferNames) lines.push(`uniform sampler2D ${bufferUniformName(name)};`);
  }
  lines.push("");
  for (const uniform of Object.values(BUILT_IN_UNIFORMS)) lines.push(`uniform ${uniform.glslType} ${uniform.name};`);
  lines.push("");
  return lines.join("\n");
}

function prepareFragment(body: string, common: string | undefined, head: string): string {
  return common ? `${head}${common}\n${body}` : head + body;
}

// ---------------------------------------------------------------------------
// Validation (same messages as the original runtime, so authoring mistakes read the same)

function validate(config: ShaderConfig): void {
  const owners = new Map<string, string>();
  for (const key in config.propertyControls ?? {}) {
    if (isPrefixed(key) || key === UNIFORM_PREFIX) throw new Error(`Property control key "${key}" must not start with "${UNIFORM_PREFIX}".`);
    const name = uniformName(key);
    for (const suffix of [HEIGHTMAP_SUFFIX, LENGTH_SUFFIX, BUFFER_SUFFIX]) {
      if (name.endsWith(suffix)) throw new Error(`Property control key "${key}" must not end with "${suffix}".`);
    }
    const existing = owners.get(name);
    if (existing !== undefined) throw new Error(`Property control keys "${existing}" and "${key}" both resolve to the same uniform "${name}".`);
    owners.set(name, key);
  }
  if (config.heightmapSource && config.propertyControls?.[config.heightmapSource]?.type !== "responsiveimage") {
    throw new Error(`heightmapSource "${config.heightmapSource}" must reference a ResponsiveImage property control.`);
  }
  for (const buffer of config.buffers ?? []) {
    if (isPrefixed(buffer.name)) throw new Error(`Shader buffer name "${buffer.name}" must not start with "${UNIFORM_PREFIX}".`);
    const name = bufferUniformName(buffer.name);
    const existing = owners.get(name);
    if (existing !== undefined) {
      throw new Error(existing === buffer.name
        ? `Duplicate shader buffer name "${buffer.name}".`
        : `Shader buffer names "${existing}" and "${buffer.name}" both resolve to the same uniform "${name}".`);
    }
    owners.set(name, buffer.name);
    const scale = buffer.resolutionScale;
    if (scale !== undefined && !(typeof scale === "number" && scale > 0 && scale <= 1)) {
      throw new Error(`Shader buffer "${buffer.name}" has invalid resolutionScale ${scale}. Must be in the range (0, 1].`);
    }
    if (buffer.format !== undefined && !BUFFER_FORMATS.has(buffer.format)) {
      throw new Error(`Shader buffer "${buffer.name}" has invalid format "${buffer.format}". Must be one of: ${[...BUFFER_FORMATS].join(", ")}.`);
    }
  }
}

const SHADER_CONFIG_BRAND = "__shaderConfig__";

/**
 * Prepare a shader module's config: the returned `fragment` (and each buffer's)
 * is complete GLSL ES 3.0 ready for `<Shader fragmentShader buffers>`.
 */
/** A shader definition: its settings typed as ShaderConfig types them (code compares `shader.mouse` with each value), anything else as written, buffers prepared. */
export type DefinedShader<T> = ShaderConfig & Omit<T, keyof ShaderConfig> & { buffers?: PreparedBuffer[] };

export function defineShader<T extends ShaderConfig>(config: T): DefinedShader<T> {
  validate(config);
  const bufferNames = config.buffers?.map((buffer) => buffer.name);
  const head = shaderHead(config.propertyControls, config.heightmapSource, bufferNames);
  const buffers = config.buffers?.map((buffer) => ({
    uniformName: bufferUniformName(buffer.name),
    fragment: prepareFragment(buffer.fragment, config.common, head),
    resolutionScale: buffer.resolutionScale ?? DEFAULT_BUFFER_SCALE,
    format: buffer.format ?? DEFAULT_BUFFER_FORMAT,
  }));
  return { ...config, fragment: prepareFragment(config.fragment, config.common, head), buffers, [SHADER_CONFIG_BRAND]: true } as DefinedShader<T>;
}
