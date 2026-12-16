"use client";

import { useEffect, useRef } from "react";

const NOISE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=/<>";

/**
 * Mono text that settles out of scrambled characters, left to right, once on load (after
 * openscale.so's hero label). One visible copy only: it is set in a mono face and held at its
 * final width in `ch`, so nothing shifts; screen readers get the plain words, never the noise.
 */
export function DecryptText({ text, delay = 0, duration = 900 }: { text: string; delay?: number; duration?: number }) {
  const live = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = live.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let t0 = 0;
    const tick = (t: number) => {
      if (!t0) t0 = t + delay;
      const settled = Math.floor(Math.max(0, (t - t0) / duration) * text.length);
      if (settled >= text.length) {
        el.textContent = text;
        return;
      }
      el.textContent = Array.from(text, (ch, i) => (ch === " " || i < settled ? ch : NOISE[Math.floor(Math.random() * NOISE.length)])).join("");
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      el.textContent = text;
    };
  }, [text, delay, duration]);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span ref={live} aria-hidden="true" className="inline-block whitespace-pre font-mono" style={{ minWidth: `${text.length}ch` }}>
        {text}
      </span>
    </>
  );
}
