import { STICKERS, type StickerDef, type StickerLang } from "./stickers";
import { renderSticker } from "./sticker-render";

// Tutte le costanti di easing sono "per frame a 60 Hz": vengono convertite in base al tempo
// reale trascorso, così l'animazione ha la stessa velocità anche su schermi a 120 Hz.
const GRAB_SCALE = 1.12,
  SCALE_EASE = 0.14,
  PEEL_EASE = 0.12,
  DRAG_EASE = 0.24,
  SETTLE_EASE = 0.2,
  APPEAR_EASE = 0.09,
  APPEAR_STAGGER_MS = 140,
  REST = 0.25;

type Item = {
  def: StickerDef;
  art: HTMLCanvasElement;
  w: number;
  h: number;
  x: number;
  y: number;
  tx: number;
  ty: number;
  scale: number;
  dragging: boolean;
  peel: number;
  grabU: number;
  grabV: number;
  appear: number;
  appearAt: number;
  filterSvg: SVGSVGElement;
  displacement: SVGFEDisplacementMapElement;
  filterId: string;
};

const ease = (k: number, frames: number) => 1 - Math.pow(1 - k, frames);

export class WordStickers {
  private items: Item[] = [];
  private W = 1;
  private H = 1;
  private raf = 0;
  private last = 0;
  private running = false;
  private started = false;
  private disposed = false;
  private drag: { item: Item; dx: number; dy: number; pointerId: number } | null = null;
  private ro?: ResizeObserver;
  private cleanup: (() => void)[] = [];

  constructor(private host: HTMLElement, private lang: StickerLang = "it") {
    this.W = host.clientWidth || 1;
    this.H = host.clientHeight || 1;
    for (const def of STICKERS) this.add(def);
    this.ro = new ResizeObserver(() => this.onResize());
    this.ro.observe(host);
  }

  private fontPx() {
    return Math.max(19, Math.min(34, (this.W > 40 ? this.W : 640) * 0.045));
  }

  private makeCrumpleFilter(seed: number) {
    const ns = "http://www.w3.org/2000/svg",
      svg = document.createElementNS(ns, "svg"),
      filter = document.createElementNS(ns, "filter"),
      noise = document.createElementNS(ns, "feTurbulence"),
      displacement = document.createElementNS(ns, "feDisplacementMap"),
      id = `sticker-crumple-${seed}-${Math.random().toString(36).slice(2)}`;
    Object.assign(svg.style, { position: "absolute", width: "0", height: "0", pointerEvents: "none" });
    svg.setAttribute("aria-hidden", "true");
    filter.setAttribute("id", id);
    filter.setAttribute("x", "-70%");
    filter.setAttribute("y", "-70%");
    filter.setAttribute("width", "240%");
    filter.setAttribute("height", "280%");
    noise.setAttribute("type", "fractalNoise");
    noise.setAttribute("baseFrequency", ".018 .075");
    noise.setAttribute("numOctaves", "2");
    noise.setAttribute("seed", String(seed + 3));
    noise.setAttribute("result", "wrinkles");
    displacement.setAttribute("in", "SourceGraphic");
    displacement.setAttribute("in2", "wrinkles");
    displacement.setAttribute("scale", "0");
    displacement.setAttribute("xChannelSelector", "R");
    displacement.setAttribute("yChannelSelector", "B");
    filter.append(noise, displacement);
    svg.appendChild(filter);
    this.host.appendChild(svg);
    return { svg, displacement, id };
  }

  private word(def: StickerDef) {
    return this.lang === "en" ? def.en : def.word;
  }

  private add(def: StickerDef) {
    const r = renderSticker({
        word: this.word(def),
        font: def.font,
        weight: def.weight,
        fill: def.fill,
        outline: def.outline,
        fontSizePx: this.fontPx(),
      }),
      crumple = this.makeCrumpleFilter(this.items.length),
      art = r.canvas;
    Object.assign(art.style, {
      position: "absolute",
      width: `${r.width}px`,
      height: `${r.height}px`,
      left: "0",
      top: "0",
      cursor: "grab",
      touchAction: "none",
      willChange: "transform",
    });
    art.setAttribute("role", "img");
    art.setAttribute("aria-label", this.word(def));
    this.host.appendChild(art);
    const it: Item = {
      def,
      art,
      w: r.width,
      h: r.height,
      x: def.x * this.W - r.width / 2,
      y: def.y * this.H - r.height / 2,
      tx: 0,
      ty: 0,
      scale: 1,
      dragging: false,
      peel: 0,
      grabU: 0.5,
      grabV: 0.5,
      appear: 0,
      appearAt: 0,
      filterSvg: crumple.svg,
      displacement: crumple.displacement,
      filterId: crumple.id,
    };
    this.clampTo(it, "both");
    this.place(it);
    this.items.push(it);
    this.bind(it);
  }

  private place(it: Item) {
    const a = it.appearAt ? it.appear : 1,
      s = it.scale * a,
      edge = Math.max(Math.abs(it.grabU - 0.5), Math.abs(it.grabV - 0.5)) * 2,
      rx = (0.5 - it.grabV) * (34 + 20 * edge) * it.peel,
      ry = (it.grabU - 0.5) * (42 + 24 * edge) * it.peel,
      skew = (it.grabU - 0.5) * 7 * it.peel,
      lift = it.peel * (12 + 5 * edge),
      sx = 1 - it.peel * 0.025,
      sy = 1 + it.peel * 0.012,
      crumple = it.peel * (4 + 3 * edge),
      shadowAlpha = 0.44 * it.peel,
      peeled = it.peel > 0.015;
    if (peeled) it.displacement.setAttribute("scale", crumple.toFixed(2));
    it.art.style.transformOrigin = `${it.grabU * 100}% ${it.grabV * 100}%`;
    it.art.style.transform = `translate3d(${it.x}px,${it.y - lift}px,0) perspective(420px) rotateX(${rx}deg) rotateY(${ry}deg) skewX(${skew}deg) scaleX(${sx}) scaleY(${sy}) scale(${s})`;
    // A riposo niente filtri: l'SVG di distorsione e l'ombra costano solo mentre l'adesivo è sollevato.
    it.art.style.filter = peeled
      ? `url(#${it.filterId}) drop-shadow(${(it.grabU - 0.5) * -10 * it.peel}px ${2 + it.peel * 21}px ${2 + it.peel * 13}px rgba(0,0,0,${shadowAlpha})) brightness(${1 + it.peel * 0.025})`
      : "none";
  }

  /** Limiti in coordinate dell'host: gli adesivi possono salire sopra il footer ma restare nello schermo. */
  private bounds(it: Item) {
    const r = this.host.getBoundingClientRect(),
      mobile = innerWidth <= 700,
      gutterX = mobile ? 30 : 12,
      gutterY = mobile ? 22 : 0,
      pageTop = r.top + scrollY;
    return {
      minX: -r.left + gutterX,
      maxX: innerWidth - r.left - it.w - gutterX,
      minY: -pageTop + 12,
      maxY: this.H - it.h - gutterY,
    };
  }

  private clampTo(it: Item, which: "both" | "target") {
    const b = this.bounds(it),
      cx = (v: number) => Math.max(b.minX, Math.min(b.maxX, v)),
      cy = (v: number) => Math.max(b.minY, Math.min(b.maxY, v));
    if (which === "both") {
      it.x = cx(it.x);
      it.y = cy(it.y);
      it.tx = it.x;
      it.ty = it.y;
    } else {
      it.tx = cx(it.tx);
      it.ty = cy(it.ty);
    }
  }

  private bind(it: Item) {
    const down = (e: PointerEvent) => {
      if (e.button !== 0) return;
      e.preventDefault();
      this.host.appendChild(it.art);
      it.dragging = true;
      it.art.style.cursor = "grabbing";
      const r = this.host.getBoundingClientRect(),
        localX = e.clientX - r.left - it.x,
        localY = e.clientY - r.top - it.y;
      it.grabU = Math.max(0, Math.min(1, localX / it.w));
      it.grabV = Math.max(0, Math.min(1, localY / it.h));
      it.tx = it.x;
      it.ty = it.y;
      this.drag = { item: it, dx: localX, dy: localY, pointerId: e.pointerId };
      this.wake();
      try {
        it.art.setPointerCapture(e.pointerId);
      } catch {
        /* puntatore già rilasciato: il trascinamento continua finché arrivano eventi */
      }
    };
    const move = (e: PointerEvent) => {
      if (this.drag?.item !== it || e.pointerId !== this.drag.pointerId) return;
      const r = this.host.getBoundingClientRect();
      it.tx = e.clientX - r.left - this.drag.dx;
      it.ty = e.clientY - r.top - this.drag.dy;
    };
    const up = (e: PointerEvent) => {
      if (this.drag?.item !== it || e.pointerId !== this.drag.pointerId) return;
      it.dragging = false;
      it.art.style.cursor = "grab";
      // Niente salto: l'adesivo continua a scivolare verso il punto di rilascio, dentro i limiti.
      this.clampTo(it, "target");
      if (it.art.hasPointerCapture?.(e.pointerId)) it.art.releasePointerCapture(e.pointerId);
      this.drag = null;
      this.wake();
    };
    it.art.addEventListener("pointerdown", down);
    it.art.addEventListener("pointermove", move);
    it.art.addEventListener("pointerup", up);
    it.art.addEventListener("pointercancel", up);
    it.art.addEventListener("lostpointercapture", up);
    this.cleanup.push(() => {
      it.art.removeEventListener("pointerdown", down);
      it.art.removeEventListener("pointermove", move);
      it.art.removeEventListener("pointerup", up);
      it.art.removeEventListener("pointercancel", up);
      it.art.removeEventListener("lostpointercapture", up);
    });
  }

  private onResize() {
    const pw = this.W;
    this.W = this.host.clientWidth || 1;
    this.H = this.host.clientHeight || 1;
    const sx = this.W / (pw || 1);
    for (const it of this.items) {
      if (it.y >= 0) it.x *= sx;
      this.clampTo(it, "both");
      this.place(it);
    }
  }

  /** Cambia lingua ridisegnando ogni adesivo nel suo canvas: posizione e listener restano gli stessi. */
  setLang(lang: StickerLang) {
    if (lang === this.lang || this.disposed) return;
    this.lang = lang;
    for (const it of this.items) {
      const word = this.word(it.def),
        r = renderSticker({ word, font: it.def.font, weight: it.def.weight, fill: it.def.fill, outline: it.def.outline, fontSizePx: this.fontPx() });
      it.art.width = r.canvas.width;
      it.art.height = r.canvas.height;
      it.art.getContext("2d")!.drawImage(r.canvas, 0, 0);
      it.art.style.width = `${r.width}px`;
      it.art.style.height = `${r.height}px`;
      it.art.setAttribute("aria-label", word);
      // Mantiene il centro dell'adesivo dov'era.
      const dx = (it.w - r.width) / 2, dy = (it.h - r.height) / 2;
      it.x += dx; it.y += dy; it.tx += dx; it.ty += dy;
      it.w = r.width;
      it.h = r.height;
      if (!it.dragging) this.clampTo(it, "both");
      this.place(it);
    }
  }

  private wake() {
    if (this.running || this.disposed || document.hidden) return;
    this.running = true;
    this.last = 0;
    this.raf = requestAnimationFrame(this.loop);
  }

  start() {
    if (this.started || this.disposed) {
      this.wake();
      return;
    }
    const order = [...this.items].sort((a, b) => a.def.x - b.def.x),
      t0 = performance.now() + 150;
    order.forEach((it, i) => (it.appearAt = t0 + i * APPEAR_STAGGER_MS));
    this.started = true;
    this.wake();
  }

  pause() {
    this.running = false;
    cancelAnimationFrame(this.raf);
    this.raf = 0;
  }

  resume() {
    if (this.started) this.wake();
    else this.start();
  }

  private loop = (now: number) => {
    if (!this.running) return;
    // Frame equivalenti a 60 Hz dall'ultimo tick (limitati per evitare salti dopo una pausa).
    const frames = this.last ? Math.min(4, (now - this.last) / (1000 / 60)) : 1;
    this.last = now;
    let active = Boolean(this.drag);
    for (const it of this.items) {
      let moving = false;
      if (it.appearAt && it.appear < 1) {
        moving = true;
        if (now >= it.appearAt) {
          it.appear += (1 - it.appear) * ease(APPEAR_EASE, frames);
          if (it.appear > 0.999) it.appear = 1;
        }
      }
      const held = Number(it.dragging),
        targetScale = it.dragging ? GRAB_SCALE : 1;
      it.scale += (targetScale - it.scale) * ease(SCALE_EASE, frames);
      it.peel += (held - it.peel) * ease(PEEL_EASE, frames);
      if (Math.abs(targetScale - it.scale) > 0.002 || Math.abs(held - it.peel) > 0.002) moving = true;
      else {
        it.scale = targetScale;
        it.peel = held;
      }
      const k = ease(it.dragging ? DRAG_EASE : SETTLE_EASE, frames),
        dx = it.tx - it.x,
        dy = it.ty - it.y;
      if (it.dragging || Math.abs(dx) > REST || Math.abs(dy) > REST) {
        it.x += dx * k;
        it.y += dy * k;
        moving = true;
      } else {
        it.x = it.tx;
        it.y = it.ty;
      }
      this.place(it);
      if (moving) active = true;
    }
    if (active && !document.hidden) this.raf = requestAnimationFrame(this.loop);
    else {
      this.running = false;
      this.raf = 0;
    }
  };

  renderStill() {
    for (const it of this.items) {
      it.appear = 1;
      it.appearAt = 1;
      it.scale = 1;
      it.peel = 0;
      this.place(it);
    }
  }

  destroy() {
    this.disposed = true;
    this.pause();
    this.ro?.disconnect();
    this.cleanup.forEach((fn) => fn());
    this.items.forEach((it) => {
      it.art.remove();
      it.filterSvg.remove();
    });
  }
}
