"use client";

import { useEffect, useRef } from "react";

type P = {
  t: number;
  speed: number;
  y0: number;
  lane: number;
  phase: number;
  err: boolean;
  size: number;
};

const LANES = 9;

/**
 * The hero's field: requests arrive scattered from the left, converge through
 * the lens and leave on the right as ordered lanes (errors in coral). Drawn on
 * one canvas with additive light; paused offscreen and in background tabs; a
 * single still frame for reduced motion.
 */
export function RequestField({ focus }: { focus: { x: number; y: number } }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const focusRef = useRef(focus);
  useEffect(() => {
    focusRef.current = focus;
  }, [focus]);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    let dpr = 1;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const count = w < 700 ? 90 : 200;
    const spawn = (t?: number): P => ({
      t: t ?? Math.random(),
      speed: 0.0011 + Math.random() * 0.0016,
      y0: (Math.random() - 0.5) * 2,
      lane: Math.floor(Math.random() * LANES),
      phase: Math.random() * Math.PI * 2,
      err: Math.random() < 0.07,
      size: 0.8 + Math.random() * 1.2,
    });
    const ps: P[] = Array.from({ length: count }, () => spawn());

    // Smoothed focal point, eased toward the pointer-driven target.
    const f = { x: 0.5, y: 0.5 };

    const pos = (p: P, t: number) => {
      const cx = f.x * w;
      const cy = f.y * h;
      const spread = Math.min(h * 0.42, 300);
      const laneGap = Math.min(18, h / 40);
      const x = t * w;
      if (x < cx) {
        const k = x / cx;
        const e = k ** 2.4;
        const wob = Math.sin(p.phase + t * 14) * 10 * (1 - k);
        return { x, y: cy + (p.y0 * spread + wob) * (1 - e), before: true, k };
      }
      const k = (x - cx) / (w - cx);
      const e = 1 - (1 - Math.min(k * 1.8, 1)) ** 3;
      return { x, y: cy + (p.lane - (LANES - 1) / 2) * laneGap * e, before: false, k };
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      const cx = f.x * w;
      const cy = f.y * h;

      // The lens glow.
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 160);
      g.addColorStop(0, "rgba(94,234,212,0.35)");
      g.addColorStop(0.25, "rgba(34,211,238,0.10)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.fillRect(cx - 160, cy - 160, 320, 320);

      // Faint lane rails on the ordered side.
      const laneGap = Math.min(18, h / 40);
      for (let i = 0; i < LANES; i++) {
        const y = cy + (i - (LANES - 1) / 2) * laneGap;
        const rail = ctx.createLinearGradient(cx, 0, w, 0);
        rail.addColorStop(0, "rgba(94,234,212,0.10)");
        rail.addColorStop(1, "rgba(94,234,212,0)");
        ctx.strokeStyle = rail;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx + 40, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      for (const p of ps) {
        const a = pos(p, p.t);
        const b = pos(p, Math.max(0, p.t - (a.before ? 0.018 : 0.05)));
        if (a.before) {
          const alpha = 0.08 + 0.32 * a.k;
          ctx.strokeStyle = `rgba(226,232,240,${alpha})`;
          ctx.lineWidth = p.size * 0.8;
        } else {
          const fade = 1 - a.k * 0.85;
          ctx.strokeStyle = p.err ? `rgba(251,113,133,${0.85 * fade})` : `rgba(94,234,212,${0.75 * fade})`;
          ctx.lineWidth = p.size;
        }
        ctx.beginPath();
        ctx.moveTo(b.x, b.y);
        ctx.lineTo(a.x, a.y);
        ctx.stroke();
        if (!a.before && a.k < 0.6) {
          ctx.fillStyle = p.err ? "rgba(251,113,133,0.9)" : "rgba(204,251,241,0.9)";
          ctx.beginPath();
          ctx.arc(a.x, a.y, p.size * 0.9, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalCompositeOperation = "source-over";
    };

    if (reduced) {
      draw();
      return () => ro.disconnect();
    }

    let raf = 0;
    let visible = true;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(tick);
    });
    io.observe(canvas);

    function tick() {
      raf = 0;
      if (!visible || document.hidden) return;
      f.x += (focusRef.current.x - f.x) * 0.04;
      f.y += (focusRef.current.y - f.y) * 0.04;
      for (const p of ps) {
        // Requests speed up as they near the lens, then cruise in their lane.
        const near = 1 + 0.8 * Math.exp(-(((p.t - f.x) * 6) ** 2));
        p.t += p.speed * near;
        if (p.t > 1.05) Object.assign(p, spawn(0));
      }
      draw();
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    const onVis = () => {
      if (!document.hidden && !raf) raf = requestAnimationFrame(tick);
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden="true" />;
}
