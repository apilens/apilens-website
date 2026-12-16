"use client";

import { useEffect, useRef } from "react";
import { THEME_EVENT } from "./theme-toggle";

/**
 * A quiet field of mono characters, after openscale.so's hero. Density follows smooth noise: a side
 * field runs the full height, fullest mid-way and thicker toward the outer edge; a "full" field is
 * thicker toward the floor and even across the width; characters flicker now and
 * then, a bright drop sometimes runs down a column, and near the pointer they lean away and pick
 * up the lens colours (indigo, teal, green, amber). Static under reduced motion, paused off screen.
 */

const RAMP = " .-+=;:xX0S8@#";
const CELL_W = 7.5;
const CELL_H = 13;
const FONT = 12;
/** Indigo → teal → green → amber → orange, the eagle's lens through to the sheen's warm end. */
const TINT: [number, number, number][] = [
  [74, 58, 230],
  [47, 158, 143],
  [111, 159, 58],
  [201, 143, 31],
  [222, 131, 84],
];
const REACH = 170;

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const hash = (x: number, y: number) => {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return n - Math.floor(n);
};
/** Smooth value noise, so the field gathers in soft clouds rather than salt. */
const noise = (x: number, y: number) => {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const u = fx * fx * (3 - 2 * fx);
  const v = fy * fy * (3 - 2 * fy);
  const top = hash(ix, iy) + (hash(ix + 1, iy) - hash(ix, iy)) * u;
  const bottom = hash(ix, iy + 1) + (hash(ix + 1, iy + 1) - hash(ix, iy + 1)) * u;
  return top + (bottom - top) * v;
};

/** `tone`: ink characters on paper (the hero) or paper characters on ink (the footer). */
export function AsciiField({ side, tone = "ink", className }: { side: "left" | "right" | "full"; tone?: "ink" | "paper"; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.closest<HTMLElement>("section, footer");
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ink = getComputedStyle(canvas).color;

    let w = 0;
    let h = 0;
    let cols = 0;
    let rows = 0;
    let glyph = new Uint8Array();
    let base = new Float32Array();
    let flicker = new Float32Array();
    let dx = new Float32Array();
    let dy = new Float32Array();
    let drop = new Float32Array();
    let dropSpeed = new Float32Array();
    let px = -1e4;
    let py = -1e4;
    let near = 0;
    let raf = 0;
    let last = 0;
    let visible = true;

    const build = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.textBaseline = "top";
      // Canvas fonts cannot read CSS variables, so resolve the site's mono face first.
      const mono = getComputedStyle(document.documentElement).getPropertyValue("--font-geist-mono").trim();
      ctx.font = `${FONT}px ${mono ? `${mono}, ` : ""}ui-monospace, monospace`;
      cols = Math.ceil(w / CELL_W);
      rows = Math.ceil(h / CELL_H);
      const n = cols * rows;
      glyph = new Uint8Array(n);
      base = new Float32Array(n);
      flicker = new Float32Array(n);
      dx = new Float32Array(n);
      dy = new Float32Array(n);
      drop = new Float32Array(cols).fill(-1);
      dropSpeed = new Float32Array(cols);
      const full = side === "full";
      for (let r = 0; r < rows; r++) {
        const floor = full ? 0.08 + 0.92 * smooth(0, 1, r / rows) : 0.55 + 0.45 * Math.sin(Math.PI * (r + 0.5) / rows);
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          const across = c / cols;
          const edge = full ? 1 : 1 - 0.55 * (side === "left" ? across : 1 - across);
          // a full field keeps its clouds small and never lets them empty out, so it reads even
          const cloud = full ? 0.45 + 0.75 * noise(c / 6, r / 3) : Math.max(0, -0.18 + 1.55 * noise(c / 9, r / 4.5));
          const density = floor * edge * cloud;
          flicker[i] = 0.004 + Math.random() * 0.02;
          if (Math.random() < density * (full ? 0.5 : 0.9)) {
            glyph[i] = 1 + Math.floor(Math.random() ** 1.6 * (RAMP.length - 1));
            base[i] = Math.min(1, density) * (0.5 + Math.random() * 0.5) * (full ? 0.6 : 1);
          }
        }
      }
    };

    const frame = (t: number) => {
      const dt = last ? Math.min(0.05, (t - last) / 1000) : 0.016;
      last = t;
      const sec = t / 1000;
      near += ((px > -1e3 ? 1 : 0) - near) * Math.min(1, dt * 6);

      if (!still) {
        for (let i = 0; i < glyph.length; i++) {
          if (base[i] > 0 && Math.random() < flicker[i]) glyph[i] = 1 + Math.floor(Math.random() ** 1.6 * (RAMP.length - 1));
        }
        for (let c = 0; c < cols; c++) {
          if (drop[c] < 0) {
            if (Math.random() < 0.0011) {
              drop[c] = 0;
              dropSpeed[c] = 9 + Math.random() * 17;
            }
          } else {
            drop[c] += dropSpeed[c] * dt;
            if (drop[c] > rows + 14) drop[c] = -1;
          }
        }
      }

      ctx.clearRect(0, 0, w, h);
      for (let r = 0; r < rows; r++) {
        const y = r * CELL_H;
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          if (base[i] <= 0) continue;
          let a = base[i] * (still ? 1 : 0.72 + 0.28 * Math.sin(sec * 0.4 + i * 0.37));
          const head = drop[c] - r;
          if (drop[c] >= 0 && head >= 0 && head < 16) a += head < 1 ? 0.3 : 0.2 * (1 - head / 16);
          const x = c * CELL_W;

          // Lean away from the pointer, springing back when it leaves.
          const ox = x + CELL_W / 2 - px;
          const oy = y + CELL_H / 2 - py;
          const dist = Math.hypot(ox, oy);
          const pull = dist < REACH ? smooth(0, 1, 1 - dist / REACH) * near : 0;
          if (!still) {
            const tx = dist > 0.001 ? (ox / dist) * pull * 12 : 0;
            const ty = dist > 0.001 ? (oy / dist) * pull * 12 : 0;
            dx[i] += (tx - dx[i]) * Math.min(1, dt * 8);
            dy[i] += (ty - dy[i]) * Math.min(1, dt * 8);
          }
          if (a < 0.02) continue;

          if (pull > 0.02) {
            const k = (((ox + oy) / (REACH * 2.4) + 0.5 + sec * 0.04) % 1 + 1) % 1;
            const p = k * (TINT.length - 1);
            const lo = TINT[Math.floor(p)];
            const hi = TINT[Math.min(TINT.length - 1, Math.floor(p) + 1)];
            const f = p - Math.floor(p);
            ctx.fillStyle = `rgb(${lo.map((v, j) => Math.round(v + (hi[j] - v) * f)).join(",")})`;
            ctx.globalAlpha = Math.min(0.95, a * 0.62 + pull * 0.6);
          } else {
            ctx.fillStyle = ink;
            ctx.globalAlpha = a * 0.62;
          }
          ctx.fillText(RAMP[glyph[i]], x + dx[i], y + dy[i]);
        }
      }
      ctx.globalAlpha = 1;
      raf = !still && visible ? requestAnimationFrame(frame) : 0;
    };

    const start = () => {
      if (!raf) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    };
    const move = (e: PointerEvent) => {
      const b = canvas.getBoundingClientRect();
      px = e.clientX - b.left;
      py = e.clientY - b.top;
    };
    const leave = () => {
      px = -1e4;
      py = -1e4;
    };

    build();
    start();
    const ro = new ResizeObserver(() => {
      build();
      if (still) frame(performance.now());
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting && !document.hidden;
      if (visible) start();
    });
    io.observe(canvas);
    const onVis = () => {
      visible = !document.hidden;
      if (visible) start();
    };
    document.addEventListener("visibilitychange", onVis);
    // the theme flipped: pick up the new ink and repaint
    const onTheme = () => {
      ink = getComputedStyle(canvas).color;
      frame(performance.now());
    };
    window.addEventListener(THEME_EVENT, onTheme);
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      host.addEventListener("pointermove", move);
      host.addEventListener("pointerleave", leave);
    }
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener(THEME_EVENT, onTheme);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
    };
  }, [side]);

  return <canvas ref={ref} aria-hidden="true" className={`block h-full w-full ${tone === "paper" ? "text-paper" : "text-ink"} ${className ?? ""}`} />;
}
