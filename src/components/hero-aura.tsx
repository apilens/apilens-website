"use client";

import { useEffect, useRef } from "react";

/**
 * H0 · The hero's atmosphere, behind the words: graph paper with registration marks, two slow
 * warm glows (broken red, fixed green), and a soft lamp that follows the pointer on mouse devices.
 * Decorative only, so it is hidden from assistive tech.
 */
export function HeroAura() {
  const lamp = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = lamp.current;
    const host = el?.parentElement;
    if (!el || !host) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Ease toward the pointer each frame so the lamp trails a little, like a real light.
    let x = host.clientWidth * 0.7;
    let y = host.clientHeight * 0.4;
    let tx = x;
    let ty = y;
    let raf = 0;
    const tick = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%)`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.5 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      tx = e.clientX - r.left;
      ty = e.clientY - r.top;
      el.dataset.on = "1";
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const leave = () => {
      el.dataset.on = "0";
    };
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    tick();
    return () => {
      cancelAnimationFrame(raf);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <>
      <div aria-hidden="true" className="aura-grid" />
      <div aria-hidden="true" className="aura-glow aura-glow-red" />
      <div aria-hidden="true" className="aura-glow aura-glow-green" />
      <div aria-hidden="true" className="aura-marks" />
      <div ref={lamp} aria-hidden="true" className="aura-lamp" data-on="0" />
    </>
  );
}
