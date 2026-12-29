// WebGL2 renderer behind <Shader>: one full-screen quad drawn by the main
// fragment program, optionally preceded by ping-pong "buffer" passes whose
// previous frame each pass (and the main pass) can sample.

import { BUILT_IN_UNIFORMS, type BufferFormat, type PreparedBuffer } from "./config";

export type TextureSource = HTMLImageElement | HTMLCanvasElement | HTMLVideoElement | ImageBitmap;

/** A resolved uniform value, ready to upload. */
export type GLUniform =
  | { type: "float" | "int" | "boolean"; value: number | boolean }
  | { type: "vec2" | "vec4"; value: number[] }
  | { type: "vec4[]"; value: number[][] }
  | { type: "sampler2D"; value: TextureSource };

export type GLUniforms = Record<string, GLUniform>;

/** Pointer state: position = [x, y, velocityX, velocityY] in uv space, plus pressed/hover amounts. */
export interface ShaderMouse {
  position: number[];
  pointerDown: number;
  hover: number;
}

export const OFFSCREEN = -999;
export const NO_MOUSE: ShaderMouse = { position: [OFFSCREEN, OFFSCREEN, 0, 0], pointerDown: 0, hover: 0 };

const QUAD_POSITIONS = new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]);
const QUAD_UVS = new Float32Array([0, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 1]);

interface Pass {
  program: WebGLProgram;
  vao: WebGLVertexArrayObject;
  builtIns: Record<string, WebGLUniformLocation | null>;
  custom: Map<string, WebGLUniformLocation | null>;
}

interface BufferPass extends Pass {
  uniformName: string;
  format: BufferFormat;
  scale: number;
  storage: { internalFormat: number; format: number; type: number };
  textures: [WebGLTexture, WebGLTexture];
  framebuffers: [WebGLFramebuffer, WebGLFramebuffer];
  /** Index of the texture written this frame; the other one holds the previous frame. */
  writeIndex: 0 | 1;
  unit: number;
  width: number;
  height: number;
}

interface TextureEntry {
  texture: WebGLTexture;
  source: TextureSource | null;
  videoWidth?: number;
  videoHeight?: number;
  videoTime?: number;
}

const isFloatFormat = (format: BufferFormat) => format === "rg16f" || format === "rgba16f" || format === "rgba32f";
const isVideo = (source: unknown): source is HTMLVideoElement => typeof HTMLVideoElement !== "undefined" && source instanceof HTMLVideoElement;

/** Free an image bitmap / stop a video once no texture references it any more. */
export function releaseTextureSource(source: unknown): void {
  if (typeof ImageBitmap !== "undefined" && source instanceof ImageBitmap) source.close();
  else if (isVideo(source)) {
    source.pause();
    source.removeAttribute("src");
    source.load();
  }
}

function storageFor(gl: WebGL2RenderingContext, format: BufferFormat) {
  switch (format) {
    case "r8": return { internalFormat: gl.R8, format: gl.RED, type: gl.UNSIGNED_BYTE };
    case "rg16f": return { internalFormat: gl.RG16F, format: gl.RG, type: gl.HALF_FLOAT };
    case "rgba16f": return { internalFormat: gl.RGBA16F, format: gl.RGBA, type: gl.HALF_FLOAT };
    case "rgba32f": return { internalFormat: gl.RGBA32F, format: gl.RGBA, type: gl.FLOAT };
    default: return { internalFormat: gl.RGBA8, format: gl.RGBA, type: gl.UNSIGNED_BYTE };
  }
}

export class ShaderRenderer {
  /** The canvas's WebGL2 context (shader.tsx releases it when the canvas leaves the page). */
  readonly gl: WebGL2RenderingContext;
  private readonly cleanups: Array<() => void> = [];
  private readonly textures = new Map<string, TextureEntry>();
  private main!: Pass;
  private passes: BufferPass[] = [];
  private disposed = false;
  private pixelRatio: number;
  private lastWidth = 0;
  private lastHeight = 0;

  constructor(
    private readonly canvas: HTMLCanvasElement,
    vertexSource: string,
    fragmentSource: string,
    private readonly resolutionScale: number,
    private readonly onContextLost: () => void = () => {},
    buffers: PreparedBuffer[] = [],
  ) {
    this.pixelRatio = window.devicePixelRatio;
    const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: false, antialias: false, powerPreference: "default", preserveDrawingBuffer: false });
    if (!gl) throw new Error("WebGL2 not supported");
    this.gl = gl;
    canvas.addEventListener("webglcontextlost", this.handleContextLost);
    try {
      this.build(vertexSource, fragmentSource, buffers);
    } catch (error) {
      canvas.removeEventListener("webglcontextlost", this.handleContextLost);
      this.releaseGL();
      throw error;
    }
    gl.clearColor(0, 0, 0, 0);
  }

  private handleContextLost = (event: Event) => {
    event.preventDefault();
    this.dispose();
    this.onContextLost();
  };

  // -------------------------------------------------------------------------
  // Setup

  private build(vertexSource: string, fragmentSource: string, buffers: PreparedBuffer[]) {
    const { gl } = this;
    const floatBuffer = buffers.find((buffer) => isFloatFormat(buffer.format));
    if (floatBuffer && !gl.getExtension("EXT_color_buffer_float")) {
      throw new Error(`Shader buffer "${floatBuffer.uniformName}" requested format "${floatBuffer.format}" but the EXT_color_buffer_float extension is not available.`);
    }
    const linearFloat = !floatBuffer || !!gl.getExtension("OES_texture_float_linear");
    const vertex = this.compile(gl.VERTEX_SHADER, vertexSource);
    try {
      const positions = this.createArrayBuffer(QUAD_POSITIONS);
      const uvs = this.createArrayBuffer(QUAD_UVS);
      this.main = this.createPass(vertex, fragmentSource, positions, uvs);
      this.passes = buffers.map((buffer, unit) => {
        const pass = this.createPass(vertex, buffer.fragment, positions, uvs);
        const filter = isFloatFormat(buffer.format) && !linearFloat ? gl.NEAREST : gl.LINEAR;
        const textures: [WebGLTexture, WebGLTexture] = [this.createTargetTexture(filter), this.createTargetTexture(filter)];
        const framebuffers: [WebGLFramebuffer, WebGLFramebuffer] = [this.createFramebuffer(textures[0]), this.createFramebuffer(textures[1])];
        return { ...pass, uniformName: buffer.uniformName, format: buffer.format, scale: buffer.resolutionScale, storage: storageFor(gl, buffer.format), textures, framebuffers, writeIndex: 0, unit, width: 0, height: 0 };
      });
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.bindTexture(gl.TEXTURE_2D, null);
      this.allocateBuffers(this.canvas.width, this.canvas.height);
      // Buffer samplers always live on texture units 0..n-1.
      for (const pass of [this.main, ...this.passes]) {
        gl.useProgram(pass.program);
        for (const buffer of this.passes) {
          const location = gl.getUniformLocation(pass.program, buffer.uniformName);
          if (location) gl.uniform1i(location, buffer.unit);
        }
      }
    } finally {
      gl.deleteShader(vertex);
    }
  }

  private compile(type: number, source: string): WebGLShader {
    const { gl } = this;
    const shader = gl.createShader(type);
    if (!shader) throw new Error("Failed to create shader");
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      const log = gl.getShaderInfoLog(shader);
      gl.deleteShader(shader);
      throw new Error(`${type === gl.VERTEX_SHADER ? "Vertex" : "Fragment"} shader compilation failed: ${log}`);
    }
    return shader;
  }

  private createPass(vertex: WebGLShader, fragmentSource: string, positions: WebGLBuffer, uvs: WebGLBuffer): Pass {
    const { gl } = this;
    const fragment = this.compile(gl.FRAGMENT_SHADER, fragmentSource);
    const program = gl.createProgram();
    try {
      if (!program) throw new Error("Failed to create program");
      gl.attachShader(program, vertex);
      gl.attachShader(program, fragment);
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        const log = gl.getProgramInfoLog(program);
        gl.deleteProgram(program);
        throw new Error(`Program linking failed: ${log}`);
      }
    } finally {
      gl.deleteShader(fragment);
    }
    this.cleanups.push(() => gl.deleteProgram(program));
    const vao = gl.createVertexArray();
    if (!vao) throw new Error("Failed to create vertex array object");
    this.cleanups.push(() => gl.deleteVertexArray(vao));
    gl.bindVertexArray(vao);
    this.bindAttribute(program, "a_position", positions);
    this.bindAttribute(program, "a_texCoord", uvs);
    gl.bindVertexArray(null);
    const builtIns: Pass["builtIns"] = {};
    for (const { name } of Object.values(BUILT_IN_UNIFORMS)) builtIns[name] = gl.getUniformLocation(program, name);
    return { program, vao, builtIns, custom: new Map() };
  }

  private bindAttribute(program: WebGLProgram, name: string, buffer: WebGLBuffer) {
    const { gl } = this;
    const location = gl.getAttribLocation(program, name);
    if (location < 0) return;
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, 2, gl.FLOAT, false, 0, 0);
  }

  private createArrayBuffer(data: Float32Array): WebGLBuffer {
    const { gl } = this;
    const buffer = gl.createBuffer();
    if (!buffer) throw new Error("Failed to create buffer");
    this.cleanups.push(() => gl.deleteBuffer(buffer));
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    return buffer;
  }

  private createTargetTexture(filter: number): WebGLTexture {
    const { gl } = this;
    const texture = gl.createTexture();
    if (!texture) throw new Error("Failed to create buffer texture");
    this.cleanups.push(() => gl.deleteTexture(texture));
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return texture;
  }

  private createFramebuffer(texture: WebGLTexture): WebGLFramebuffer {
    const { gl } = this;
    const framebuffer = gl.createFramebuffer();
    if (!framebuffer) throw new Error("Failed to create buffer framebuffer");
    this.cleanups.push(() => gl.deleteFramebuffer(framebuffer));
    gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
    return framebuffer;
  }

  /** (Re)size each buffer pass's textures to `scale` × the drawing buffer, cleared to transparent. */
  private allocateBuffers(width: number, height: number) {
    const { gl } = this;
    for (const pass of this.passes) {
      const w = Math.max(1, Math.floor(width * pass.scale));
      const h = Math.max(1, Math.floor(height * pass.scale));
      if (w === pass.width && h === pass.height) continue;
      pass.width = w;
      pass.height = h;
      for (const texture of pass.textures) {
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.texImage2D(gl.TEXTURE_2D, 0, pass.storage.internalFormat, w, h, 0, pass.storage.format, pass.storage.type, null);
      }
      gl.bindTexture(gl.TEXTURE_2D, null);
      const viewport = gl.getParameter(gl.VIEWPORT) as Int32Array;
      for (const framebuffer of pass.framebuffers) {
        gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
        const status = gl.checkFramebufferStatus(gl.FRAMEBUFFER);
        if (status !== gl.FRAMEBUFFER_COMPLETE) {
          throw new Error(`Shader buffer "${pass.uniformName}" framebuffer is incomplete (format: "${pass.format}", status: 0x${status.toString(16)}).`);
        }
        gl.viewport(0, 0, w, h);
        gl.clear(gl.COLOR_BUFFER_BIT);
      }
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(viewport[0], viewport[1], viewport[2], viewport[3]);
    }
  }

  // -------------------------------------------------------------------------
  // Frame

  /** Match the drawing buffer to the canvas' CSS size × (devicePixelRatio × resolutionScale, at least 1). */
  resize() {
    if (this.disposed) return;
    const ratio = Math.max(window.devicePixelRatio * this.resolutionScale, 1);
    this.pixelRatio = ratio;
    const width = this.canvas.offsetWidth * ratio;
    const height = this.canvas.offsetHeight * ratio;
    if (width === this.lastWidth && height === this.lastHeight) return;
    this.lastWidth = width;
    this.lastHeight = height;
    this.canvas.width = width;
    this.canvas.height = height;
    this.gl.viewport(0, 0, width, height);
    try {
      this.allocateBuffers(this.canvas.width, this.canvas.height);
    } catch (error) {
      this.dispose();
      throw error;
    }
  }

  render(time: number, deltaTime: number, uniforms: GLUniforms | undefined, mouse: ShaderMouse) {
    if (this.disposed) return;
    const { gl, canvas } = this;
    const textureBase = this.passes.length;
    // Expose every buffer's previous frame before drawing anything.
    for (const pass of this.passes) {
      gl.activeTexture(gl.TEXTURE0 + pass.unit);
      gl.bindTexture(gl.TEXTURE_2D, pass.textures[pass.writeIndex === 0 ? 1 : 0]);
    }
    for (const pass of this.passes) {
      gl.useProgram(pass.program);
      gl.bindVertexArray(pass.vao);
      this.setBuiltIns(pass, time, deltaTime, mouse, pass.width, pass.height);
      this.setCustomUniforms(pass, uniforms, textureBase);
      gl.bindFramebuffer(gl.FRAMEBUFFER, pass.framebuffers[pass.writeIndex]);
      gl.viewport(0, 0, pass.width, pass.height);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      // Later passes in this frame read what was just written.
      gl.activeTexture(gl.TEXTURE0 + pass.unit);
      gl.bindTexture(gl.TEXTURE_2D, pass.textures[pass.writeIndex]);
      pass.writeIndex = pass.writeIndex === 0 ? 1 : 0;
    }
    gl.useProgram(this.main.program);
    gl.bindVertexArray(this.main.vao);
    this.setBuiltIns(this.main, time, deltaTime, mouse, canvas.width, canvas.height);
    this.setCustomUniforms(this.main, uniforms, textureBase);
    if (this.passes.length > 0) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, canvas.width, canvas.height);
    }
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
  }

  private setBuiltIns(pass: Pass, time: number, deltaTime: number, mouse: ShaderMouse, width: number, height: number) {
    const { gl } = this;
    const at = (uniform: { name: string }) => pass.builtIns[uniform.name] ?? null;
    const u = BUILT_IN_UNIFORMS;
    if (at(u.time)) gl.uniform1f(at(u.time), time);
    if (at(u.resolution)) gl.uniform2f(at(u.resolution), width, height);
    if (at(u.deltaTime)) gl.uniform1f(at(u.deltaTime), deltaTime);
    if (at(u.pixelRatio)) gl.uniform1f(at(u.pixelRatio), this.pixelRatio);
    if (at(u.mousePosition)) gl.uniform4fv(at(u.mousePosition), mouse.position);
    if (at(u.mousePointerDown)) gl.uniform1f(at(u.mousePointerDown), mouse.pointerDown);
    if (at(u.mouseHover)) gl.uniform1f(at(u.mouseHover), mouse.hover);
  }

  private setCustomUniforms(pass: Pass, uniforms: GLUniforms | undefined, textureBase: number) {
    if (!uniforms) return;
    const { gl } = this;
    let unit = textureBase;
    for (const name in uniforms) {
      const uniform = uniforms[name];
      if (!uniform) continue;
      let location = pass.custom.get(name);
      if (location === undefined) {
        location = gl.getUniformLocation(pass.program, name);
        pass.custom.set(name, location);
      }
      if (uniform.type === "sampler2D") {
        this.bindTexture(name, uniform.value, unit);
        if (location) gl.uniform1i(location, unit);
        unit++;
        continue;
      }
      if (!location) continue;
      switch (uniform.type) {
        case "boolean": gl.uniform1f(location, uniform.value ? 1 : 0); break;
        case "float": gl.uniform1f(location, uniform.value as number); break;
        case "int": gl.uniform1i(location, uniform.value as number); break;
        case "vec2": gl.uniform2fv(location, uniform.value); break;
        case "vec4": gl.uniform4fv(location, uniform.value); break;
        case "vec4[]": gl.uniform4fv(location, uniform.value.flat()); break;
      }
    }
  }

  /** Upload a texture source once (re-upload when it changes; videos stream new frames). */
  private bindTexture(name: string, source: TextureSource, unit: number) {
    const { gl } = this;
    let entry = this.textures.get(name);
    const created = !entry;
    if (!entry) {
      const texture = gl.createTexture();
      if (!texture) return;
      entry = { texture, source: null };
      this.textures.set(name, entry);
    }
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, entry.texture);
    if (isVideo(source)) return this.uploadVideoFrame(entry, source, created);
    if (!created && entry.source === source) return;
    if (entry.source && !isVideo(entry.source)) releaseTextureSource(entry.source);
    entry.source = source;
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  }

  private uploadVideoFrame(entry: TextureEntry, video: HTMLVideoElement, created: boolean) {
    const { gl } = this;
    if (video.readyState < video.HAVE_CURRENT_DATA || video.seeking) return;
    const { videoWidth, videoHeight, currentTime } = video;
    if (!videoWidth || !videoHeight) return;
    if (entry.source && entry.source !== video && !isVideo(entry.source)) releaseTextureSource(entry.source);
    const reallocate = created || entry.source !== video || entry.videoWidth !== videoWidth || entry.videoHeight !== videoHeight;
    if (reallocate) {
      // Videos are not mipmapped: plain linear filtering, full upload.
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, video);
      Object.assign(entry, { source: video, videoWidth, videoHeight, videoTime: currentTime });
    } else if (entry.videoTime !== currentTime) {
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, video);
      entry.videoTime = currentTime;
    }
  }

  // -------------------------------------------------------------------------
  // Teardown

  private releaseGL() {
    for (const cleanup of this.cleanups.splice(0).reverse()) cleanup();
  }

  dispose() {
    if (this.disposed) return;
    this.disposed = true;
    this.canvas.removeEventListener("webglcontextlost", this.handleContextLost);
    for (const entry of this.textures.values()) if (entry.source && !isVideo(entry.source)) releaseTextureSource(entry.source);
    if (this.gl.isContextLost()) return;
    this.releaseGL();
    for (const entry of this.textures.values()) this.gl.deleteTexture(entry.texture);
    this.textures.clear();
  }
}
