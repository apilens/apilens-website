"use client";

import { useRef } from "react";

/**
 * The wordmark at full width, barely there, with a lens passing over it: inside
 * the lens the letters are solid. The lens sweeps on its own until the pointer
 * takes it.
 */
export function LensMark() {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.dataset.held = "";
    el.style.setProperty("--lx", `${((e.clientX - r.left) / r.width) * 100}%`);
  };
  return (
    // Artwork is 9241 x 1434.
    <div ref={ref} role="img" aria-label="APILens" onPointerMove={move} className="lensmark relative aspect-[9241/1434] w-full touch-pan-y">
      <div className="ghost absolute inset-0" />
      <div className="lit absolute inset-0">
        <div className="ink absolute inset-0" />
      </div>
      <span aria-hidden="true" className="ring" />
    </div>
  );
}
