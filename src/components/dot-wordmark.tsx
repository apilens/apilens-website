"use client";

import { useEffect, useRef, useState } from "react";
import { THEME_EVENT } from "./theme-toggle";

/**
 * The footer's sign-off, after openscale.so's footer: the eagle and "apiLens" drawn in fine specks,
 * bright at the top and fading down. When it scrolls into view the specks drift in from a haze and
 * settle into the letters; under a mouse a small ring of them parts around the pointer, glows in
 * soft pastels and springs back, with openscale's reach, spring and colours. All of it in one colour, as in the
 * Lockup. Static under reduced motion, save-data or a small device; decorative, so hidden from
 * assistive tech (the footer says apiLens in words).
 */

const EAGLE = "/brand/eagle-dark-192.png";
/** The eagle is 1.3 × the cap height, centred on the lowercase letters, set a fifth of itself apart. */
const MARK = 1.3;
const GAP = 0.2;
/** Speck spacing and size at a 1230 px wide wordmark; both scale with the width. */
const STEP = 2.7;
const SPECK = 0.62;
/** Pointer, as on openscale.so: a small reach, a short push and a stiff, quickly damped spring. */
const REACH = 58;
const PUSH = 10;
const STIFF = 22;
/** Gather: each speck waits 250–600 ms, then takes 1.2 s to land. */
const WAIT = 250;
const SPREAD = 350;
const LAND = 1200;
/**
 * The hover glow, as on openscale.so: a pastel hue by distance from the pointer (cyan at it, through
 * the eagle eye's indigo, to violet at the edge), washed toward white as it cools. 24 hues × 8 heats.
 */
const HUES = 24;
const HEATS = 8;
const GLOW = Array.from({ length: HUES * HEATS }, (_, k) => {
  const hue = 185 + ((335 - 185) * Math.floor(k / HEATS)) / (HUES - 1);
  const a = 0.45 * Math.min(0.78, 1 - 0.78);
  const ch = (n: number) => {
    const t = (n + hue / 30) % 12;
    return 255 * (0.78 - a * Math.max(-1, Math.min(t - 3, 9 - t, 1)));
  };
  const heat = ((k % HEATS) + 1) / HEATS;
  const [r, g, b] = [ch(0), ch(8), ch(4)].map((c) => Math.round(255 + (c - 255) * heat));
  return `rgb(${r},${g},${b})`;
});
/**
 * The same glow for a light footer: the hues in deeper tones, cooling toward the ink, not toward
 * white (a white glow on paper reads as a hole, not a glow).
 */
const GLOW_ON_LIGHT = Array.from({ length: HUES * HEATS }, (_, k) => {
  const hue = 185 + ((335 - 185) * Math.floor(k / HEATS)) / (HUES - 1);
  const ch = (n: number) => {
    const t = (n + hue / 30) % 12;
    return 255 * (0.46 - 0.3 * Math.max(-1, Math.min(t - 3, 9 - t, 1)));
  };
  const heat = ((k % HEATS) + 1) / HEATS;
  const ink = [22, 20, 15];
  const [r, g, b] = [ch(0), ch(8), ch(4)].map((c, n) => Math.round(ink[n] + (c - ink[n]) * heat));
  return `rgb(${r},${g},${b})`;
});

type Specks = {
  n: number;
  x: Float32Array;
  y: Float32Array;
  size: Float32Array;
  alpha: Float32Array;
  /** each speck's colour, as an index into `colours` */
  tone: Uint16Array;
  colours: string[];
};

const lowPower = () => {
  const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
  return nav.connection?.saveData === true || (nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 4;
};

const loadImage = (src: string) =>
  new Promise<HTMLImageElement | null>((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });

export function DotWordmark({ className }: { className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const ref = useRef<HTMLCanvasElement>(null);
  // Redrawn when the theme flips: the specks take the footer's text colour, and the eagle is
  // sampled the other way round on a light footer.
  const [theme, setTheme] = useState(0);
  useEffect(() => {
    const flip = () => setTheme((t) => t + 1);
    window.addEventListener(THEME_EVENT, flip);
    return () => window.removeEventListener(THEME_EVENT, flip);
  }, []);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!wrap || !canvas || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches || lowPower();
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const style = getComputedStyle(canvas);
    const paper = style.color;
    // dark specks mean a light footer: then the eagle keeps its dark ink lines, not its light feathers
    const rgb = paper.match(/\d+(\.\d+)?/g)?.map(Number) ?? [255, 255, 255];
    const onLight = (rgb[0] + rgb[1] + rgb[2]) / 765 < 0.5;
    const family = style.fontFamily;

    let specks: Specks | null = null;
    let w = 0;
    let h = 0;
    let scale = 1;
    let ox = new Float32Array();
    let oy = new Float32Array();
    let vx = new Float32Array();
    let vy = new Float32Array();
    let heat = new Float32Array();
    let hue = new Float32Array();
    let from = { x: new Float32Array(), y: new Float32Array(), wait: new Float32Array() };
    /** "idle" before it is seen, "gather" while landing, "rest" after. */
    let phase: "idle" | "gather" | "rest" = still ? "rest" : "idle";
    let gatherStart = 0;
    let px = 0;
    let py = 0;
    let pointer = false;
    let raf = 0;
    let last = 0;
    let gone = false;
    let eagle: HTMLImageElement | null = null;

    /** Lay the lockup out at this width and sample it into specks. */
    const build = () => {
      w = wrap.clientWidth;
      if (!w || !eagle) return;
      scale = Math.min(1.2, Math.max(0.3, w / 1230));
      const pad = Math.ceil(PUSH * scale) + 4;

      const probe = document.createElement("canvas").getContext("2d");
      if (!probe) return;
      probe.font = `700 100px ${family}`;
      probe.letterSpacing = "-0.5px";
      const m = probe.measureText("apiLens");
      const word = m.width / 100;
      const cap = probe.measureText("L").actualBoundingBoxAscent / 100;
      const xh = probe.measureText("x").actualBoundingBoxAscent / 100;
      const descent = m.actualBoundingBoxDescent / 100;
      // the whole lockup spans the width: mark + gap + word, all in units of the word size
      const size = (w - pad * 2) / (MARK * cap * (1 + GAP) + word);
      const mark = MARK * cap * size;
      const markH = (mark * eagle.height) / eagle.width;
      // the word is mostly lowercase, so the eagle's middle sits on the middle of the lowercase
      // letters (not the caps'), and the two read as one line
      const above = Math.max(markH / 2, cap * size - (xh * size) / 2);
      const middle = pad + above;
      const baseline = middle + (xh * size) / 2;
      h = Math.ceil(Math.max(middle + markH / 2, baseline + descent * size) + pad);

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // the shapes, on scratch canvases: the word on one, the eagle on its own
      const shapes = document.createElement("canvas");
      shapes.width = Math.ceil(w);
      shapes.height = h;
      const s = shapes.getContext("2d", { willReadFrequently: true });
      const bird = document.createElement("canvas");
      bird.width = Math.ceil(w);
      bird.height = h;
      const b = bird.getContext("2d", { willReadFrequently: true });
      if (!s || !b) return;
      const textX = pad + mark + mark * GAP;
      s.font = `700 ${size}px ${family}`;
      s.letterSpacing = `${-0.005 * size}px`;
      s.fillStyle = "#f00";
      s.fillText("apiLens", textX, baseline);
      b.drawImage(eagle, pad, middle - markH / 2, mark, markH);
      const text = s.getImageData(0, 0, shapes.width, h).data;
      const art = b.getImageData(0, 0, bird.width, h).data;

      // specks keep a readable size on a phone, where the lockup is small
      const grain = Math.max(scale, 0.6);
      const step = STEP * grain;
      const xs: number[] = [];
      const ys: number[] = [];
      const sizes: number[] = [];
      const alphas: number[] = [];
      const tones: number[] = [];
      // one colour for the whole lockup, eye included
      const colours = [paper];
      const capTop = baseline - cap * size;
      for (let gy = pad - step; gy < h - pad + step; gy += step) {
        for (let gx = pad - step; gx < w - pad + step; gx += step) {
          const x = gx + (Math.random() - 0.5) * step * 0.9;
          const y = gy + (Math.random() - 0.5) * step * 0.9;
          const ix = Math.round(x);
          const iy = Math.round(y);
          if (ix < 0 || iy < 0 || ix >= shapes.width || iy >= h) continue;
          const i = (iy * shapes.width + ix) * 4;
          const shade = 0.62 + Math.random() * 0.38;
          if (text[i] > 110) {
            // the word: bright under the caps' top, fading to a quarter at the baseline
            const t = Math.min(1, Math.max(0, (y - capTop) / (baseline - capTop)));
            xs.push(x);
            ys.push(y);
            sizes.push(SPECK * grain * (0.8 + Math.random() * 0.5) * 2);
            alphas.push((1 - 0.72 * t) * shade);
            tones.push(0);
          }
        }
      }
      // the eagle, on a finer grid: light feathers keep their specks, the dark ink lines stay open
      const fine = step * 0.62;
      const markTop = middle - markH / 2;
      for (let gy = markTop; gy < markTop + markH; gy += fine) {
        for (let gx = pad; gx < pad + mark; gx += fine) {
          const x = gx + (Math.random() - 0.5) * fine * 0.9;
          const y = gy + (Math.random() - 0.5) * fine * 0.9;
          const ix = Math.round(x);
          const iy = Math.round(y);
          if (ix < 0 || iy < 0 || ix >= bird.width || iy >= h) continue;
          const i = (iy * bird.width + ix) * 4;
          const a = art[i + 3] / 255;
          if (a < 0.3) continue;
          const [r, g, bl] = [art[i], art[i + 1], art[i + 2]];
          const lum = (onLight ? 1 - (r + g + bl) / 765 : (r + g + bl) / 765) * a;
          // the eye (blue in the art) keeps its specks so it still reads, in the same one colour
          const eye = bl - r > 36;
          if (!eye && Math.random() > (lum > 0.62 ? 0.9 : lum * 0.15)) continue;
          const t = Math.min(1, Math.max(0, (y - markTop) / markH));
          xs.push(x);
          ys.push(y);
          sizes.push(SPECK * grain * (0.7 + Math.random() * 0.4) * 2);
          alphas.push((1 - 0.6 * t) * (0.62 + Math.random() * 0.38));
          tones.push(0);
        }
      }
      const n = xs.length;
      specks = {
        n,
        x: Float32Array.from(xs),
        y: Float32Array.from(ys),
        size: Float32Array.from(sizes),
        alpha: Float32Array.from(alphas),
        tone: Uint16Array.from(tones),
        colours,
      };
      ox = new Float32Array(n);
      oy = new Float32Array(n);
      vx = new Float32Array(n);
      vy = new Float32Array(n);
      heat = new Float32Array(n);
      hue = new Float32Array(n);
      const fx = new Float32Array(n);
      const fy = new Float32Array(n);
      const wait = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        fx[i] = Math.random() * w;
        fy[i] = Math.random() * h;
        wait[i] = WAIT + Math.random() * SPREAD;
      }
      from = { x: fx, y: fy, wait };
    };
    /** The glow at distance `d` (0 at the pointer, 1 at the edge of its reach) and heat `k`. */
    const glow = onLight ? GLOW_ON_LIGHT : GLOW;
    const tint = (d: number, k: number) =>
      glow[Math.min(HUES - 1, Math.floor(d * HUES)) * HEATS + Math.min(HEATS - 1, Math.floor(k * HEATS))];

    /** Draw every speck where it is now; during the gather, part of the way in from the haze. */
    const draw = (now: number) => {
      if (!specks) return;
      ctx.clearRect(0, 0, w, h);
      const gathering = phase === "gather";
      const t = now - gatherStart;
      let current = "";
      for (let i = 0; i < specks.n; i++) {
        let x = specks.x[i] + ox[i];
        let y = specks.y[i] + oy[i];
        let a = specks.alpha[i];
        let sz = specks.size[i];
        if (gathering) {
          const p = Math.min(1, Math.max(0, (t - from.wait[i]) / LAND));
          const e = 1 - (1 - p) ** 3;
          x = from.x[i] + (x - from.x[i]) * e;
          y = from.y[i] + (y - from.y[i]) * e;
          a *= Math.min(1, t / WAIT) * (0.3 + 0.7 * e);
          sz *= 0.6 + 0.4 * e;
        }
        const fill = heat[i] > 0.01 ? tint(hue[i], heat[i]) : specks.colours[specks.tone[i]];
        if (fill !== current) {
          ctx.fillStyle = fill;
          current = fill;
        }
        ctx.globalAlpha = Math.min(1, a * (1 + 0.8 * heat[i]));
        ctx.fillRect(x - sz / 2, y - sz / 2, sz, sz);
      }
      ctx.globalAlpha = 1;
    };

    /** One step of the springs; true while anything still moves or glows. */
    const step = (dt: number) => {
      if (!specks) return false;
      // on a light footer a smaller, gentler ring: the same touch reads bigger on paper
      const reach = REACH * scale * (onLight ? 0.72 : 1);
      const push = PUSH * scale * (onLight ? 0.7 : 1);
      const cool = dt / 0.4;
      const decay = Math.exp(-STIFF * dt);
      let moving = false;
      for (let i = 0; i < specks.n; i++) {
        let tx = 0;
        let ty = 0;
        let glow = 0;
        if (pointer) {
          const dx = specks.x[i] - px;
          const dy = specks.y[i] - py;
          const dd = dx * dx + dy * dy;
          if (dd < reach * reach) {
            const d = Math.sqrt(dd) || 0.001;
            const k = 1 - d / reach;
            const s = k * k * (3 - 2 * k);
            tx = (dx / d) * push * s;
            ty = (dy / d) * push * s;
            glow = Math.min(1, s * 1.6);
            hue[i] = d / reach;
          }
        }
        heat[i] = glow >= heat[i] ? glow : Math.max(glow, heat[i] - cool);
        // openscale's spring: the offset and its velocity step together, both damped each frame
        const ex = ox[i] - tx;
        const ey = oy[i] - ty;
        const sx = (vx[i] + STIFF * ex) * dt;
        const sy = (vy[i] + STIFF * ey) * dt;
        ox[i] = tx + (ex + sx) * decay;
        oy[i] = ty + (ey + sy) * decay;
        vx[i] = (vx[i] - STIFF * sx) * decay;
        vy[i] = (vy[i] - STIFF * sy) * decay;
        if (Math.abs(vx[i]) + Math.abs(vy[i]) < 0.01 && Math.abs(ox[i] - tx) + Math.abs(oy[i] - ty) < 0.01) {
          ox[i] = tx;
          oy[i] = ty;
          vx[i] = 0;
          vy[i] = 0;
        } else moving = true;
        if (heat[i] > 0 || ox[i] || oy[i]) moving = true;
      }
      return moving;
    };

    const frame = (now: number) => {
      raf = 0;
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 1 / 60);
      last = now;
      let again = false;
      if (phase === "gather") {
        again = true;
        if (now - gatherStart > WAIT + SPREAD + LAND) {
          phase = "rest";
          again = false;
        }
      }
      if (phase === "rest") again = step(dt) || pointer || again;
      draw(now);
      if (again) raf = requestAnimationFrame(frame);
      else last = 0;
    };
    const kick = () => {
      if (!raf && !gone) raf = requestAnimationFrame(frame);
    };

    const seen = new IntersectionObserver(
      (entries) => {
        if (phase !== "idle" || !entries.some((e) => e.isIntersecting)) return;
        seen.disconnect();
        phase = "gather";
        gatherStart = performance.now();
        kick();
      },
      { threshold: 0.35 },
    );

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || phase !== "rest") return;
      const r = canvas.getBoundingClientRect();
      px = e.clientX - r.left;
      py = e.clientY - r.top;
      pointer = true;
      kick();
    };
    const leave = () => {
      pointer = false;
      kick();
    };

    let resizeTimer = 0;
    const resize = new ResizeObserver(() => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (Math.abs(wrap.clientWidth - w) < 1) return;
        build();
        if (phase !== "idle") draw(performance.now());
      }, 120);
    });

    (async () => {
      [eagle] = await Promise.all([loadImage(EAGLE), document.fonts.load(`700 100px ${family}`).catch(() => null)]);
      if (gone) return;
      build();
      if (phase === "rest") draw(performance.now());
      else seen.observe(canvas);
      resize.observe(wrap);
      if (!still && fine) {
        wrap.addEventListener("pointermove", move);
        wrap.addEventListener("pointerleave", leave);
      }
    })();

    return () => {
      gone = true;
      cancelAnimationFrame(raf);
      window.clearTimeout(resizeTimer);
      seen.disconnect();
      resize.disconnect();
      wrap.removeEventListener("pointermove", move);
      wrap.removeEventListener("pointerleave", leave);
    };
  }, [theme]);

  return (
    <div ref={wrapRef} aria-hidden="true" className={`select-none ${className ?? ""}`}>
      <canvas ref={ref} className="block w-full text-ink" style={{ fontFamily: "var(--font-chakra-petch), var(--font-geist), sans-serif" }} />
    </div>
  );
}
