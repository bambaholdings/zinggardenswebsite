// Heightmaps for `heightmapSource` shaders (glass / crystal / bevel looks):
// a smooth dome over the image's opaque area, so a flat logo can be lit like
// a 3D object. Channels: R = normalised height, G = 255 − alpha, B = inside
// mask, A = 255. Built once per image on a 2D canvas.

const WORK_SIZE = 1024; // short side of the working grid (area capped at WORK_SIZE²)
const ITERATIONS = 50;
const OVER_RELAXATION = 1.95;
const SOURCE = 0.01; // constant "pressure" that lifts the interior

type Drawable = { source: CanvasImageSource; width: number; height: number };

function drawableOf(image: unknown): Drawable | undefined {
  if (image instanceof HTMLImageElement && image.naturalWidth > 0 && image.naturalHeight > 0) {
    return { source: image, width: image.naturalWidth, height: image.naturalHeight };
  }
  if (image instanceof HTMLCanvasElement && image.width > 0 && image.height > 0) {
    return { source: image, width: image.width, height: image.height };
  }
  return undefined;
}

export const canHaveHeightmap = (image: unknown) => image instanceof HTMLImageElement || image instanceof HTMLCanvasElement;

function canvas(width: number, height: number) {
  const element = document.createElement("canvas");
  element.width = width;
  element.height = height;
  return element;
}

/**
 * Solve a Poisson-like equation over the shape's interior with red/black
 * successive over-relaxation: pixels near the edge stay low, the middle rises.
 */
function relax(interior: Uint8Array, width: number, height: number): Float32Array {
  const field = new Float32Array(width * height);
  const red: number[] = [];
  const black: number[] = [];
  for (let i = 0; i < interior.length; i++) if (interior[i]) ((i % width) + Math.floor(i / width)) % 2 === 0 ? red.push(i) : black.push(i);
  const keep = 1 - OVER_RELAXATION;
  const share = OVER_RELAXATION / 4;
  const sweep = (cells: number[]) => {
    for (const i of cells) {
      // Interior pixels never touch the grid edge, so all four neighbours exist.
      const neighbours = field[i - width] + field[i + width] + field[i - 1] + field[i + 1];
      field[i] = keep * field[i] + share * (SOURCE + neighbours);
    }
  };
  for (let n = 0; n < ITERATIONS; n++) {
    sweep(red);
    sweep(black);
  }
  return field;
}

export function createHeightmap(image: unknown): HTMLCanvasElement | undefined {
  const drawable = drawableOf(image);
  if (!drawable) return undefined;
  let scale = WORK_SIZE / Math.min(drawable.width, drawable.height);
  const area = drawable.width * scale * drawable.height * scale;
  if (area > WORK_SIZE * WORK_SIZE) scale *= Math.sqrt((WORK_SIZE * WORK_SIZE) / area);
  const width = Math.max(1, Math.round(drawable.width * scale));
  const height = Math.max(1, Math.round(drawable.height * scale));

  const work = canvas(width, height);
  const workContext = work.getContext("2d");
  if (!workContext) return undefined;
  workContext.drawImage(drawable.source, 0, 0, width, height);
  const pixels = workContext.getImageData(0, 0, width, height).data;
  const count = width * height;

  const inside = new Uint8Array(count);
  for (let i = 0; i < count; i++) inside[i] = pixels[i * 4 + 3] > 0 ? 1 : 0;
  // Interior = inside, off the grid border, and fully surrounded by inside pixels.
  const interior = new Uint8Array(count);
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const i = y * width + x;
      if (!inside[i]) continue;
      let surrounded = true;
      for (let dy = -1; dy <= 1 && surrounded; dy++) for (let dx = -1; dx <= 1 && surrounded; dx++) if (!inside[i + dy * width + dx]) surrounded = false;
      interior[i] = surrounded ? 1 : 0;
    }
  }

  const field = relax(interior, width, height);
  let max = 0;
  for (let i = 0; i < count; i++) if (field[i] > max) max = field[i];

  const output = workContext.createImageData(width, height);
  for (let i = 0; i < count; i++) {
    output.data[i * 4] = Math.round((max > 0 ? field[i] / max : 0) * 255);
    output.data[i * 4 + 1] = 255 - pixels[i * 4 + 3];
    output.data[i * 4 + 2] = inside[i] ? 255 : 0;
    output.data[i * 4 + 3] = 255;
  }
  const map = canvas(width, height);
  map.getContext("2d")?.putImageData(output, 0, 0);

  // Hand the shader a map at the source image's own size.
  const result = canvas(drawable.width, drawable.height);
  const resultContext = result.getContext("2d");
  if (!resultContext) return undefined;
  resultContext.imageSmoothingEnabled = true;
  resultContext.drawImage(map, 0, 0, drawable.width, drawable.height);
  return result;
}
