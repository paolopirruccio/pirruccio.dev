export interface RenderedSticker { canvas: HTMLCanvasElement; width: number; height: number }
export interface RenderOpts { word: string; font: string; weight: number; fill: string; outline: string; fontSizePx: number; border?: number; dpr?: number }

export function renderSticker(opts: RenderOpts): RenderedSticker {
  const dpr = opts.dpr ?? Math.min(devicePixelRatio || 1, 2),
    size = opts.fontSizePx,
    border = opts.border ?? Math.max(6, Math.round(size * 0.16)),
    fontStr = `${opts.weight} ${size}px ${resolveFont(opts.font)}`;
  const meas = document.createElement("canvas").getContext("2d")!;
  meas.font = fontStr;
  const m = meas.measureText(opts.word),
    ascent = m.actualBoundingBoxAscent || size * 0.8,
    descent = m.actualBoundingBoxDescent || size * 0.2,
    left = m.actualBoundingBoxLeft || 0,
    inkW = (m.actualBoundingBoxRight || m.width) + left,
    pad = border + 4,
    cssW = Math.ceil(inkW + pad * 2),
    cssH = Math.ceil(ascent + descent + pad * 2);
  const canvas = document.createElement("canvas");
  canvas.width = Math.ceil(cssW * dpr);
  canvas.height = Math.ceil(cssH * dpr);
  const ctx = canvas.getContext("2d")!;
  ctx.scale(dpr, dpr);
  ctx.font = fontStr;
  ctx.textBaseline = "alphabetic";
  const bx = pad + left,
    by = pad + ascent;
  // Bordo "fustellato": un tratto spesso con giunzioni arrotondate, liscio a qualsiasi densità di pixel.
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.lineWidth = border * 2;
  ctx.strokeStyle = opts.outline;
  ctx.fillStyle = opts.outline;
  ctx.strokeText(opts.word, bx, by);
  ctx.fillText(opts.word, bx, by);
  ctx.fillStyle = opts.fill;
  ctx.fillText(opts.word, bx, by);
  return { canvas, width: cssW, height: cssH };
}

/** Il canvas non capisce var(--x): risolve le variabili CSS sul documento. */
function resolveFont(font: string) {
  return font.replace(/var\((--[\w-]+)\)/g, (_, name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim() || "serif");
}
