"use client";

import { useEffect, useRef } from "react";

/**
 * Plays a CSS sequence once, the first time its block is properly in view. `data-play` is absent
 * on the server and without JavaScript, so the resting (finished) styles show; after mount it is
 * "0" (start state) until the block is seen, then "1" (play). Set on the DOM, not in state: it
 * only drives CSS.
 */
export function PlayOnView({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Already on screen when the page loads (a deep link): keep the finished state, don't replay.
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.6 && r.bottom > 0) return;
    el.dataset.play = "0";
    // Start only once the block is properly in view: 85% of it, or 70% of the screen for blocks
    // taller than that (phones), so it plays while the reader is looking, not while scrolling to it.
    const io = new IntersectionObserver(
      ([e]) => {
        const seen = e.intersectionRect.height;
        if (seen < Math.min(e.boundingClientRect.height * 0.85, window.innerHeight * 0.7)) return;
        el.dataset.play = "1";
        io.disconnect();
      },
      { threshold: Array.from({ length: 21 }, (_, i) => i / 20) },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
