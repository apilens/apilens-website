"use client";

import { createContext, useContext, useEffect, useRef } from "react";

/**
 * Plays a CSS sequence once, the first time its block is properly in view. `data-play` is absent
 * on the server and without JavaScript, so the resting (finished) styles show; after mount it is
 * "0" (start state) until the block is seen, then "1" (play). Set on the DOM, not in state: it
 * only drives CSS.
 */
/**
 * Inside a scroll story the story decides when a screen plays, not the viewport: true plays it
 * (again, each time its step comes round), false holds it at the start.
 */
export const PlayGate = createContext<boolean | undefined>(undefined);

export function PlayOnView({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const gate = useContext(PlayGate);

  useEffect(() => {
    const el = ref.current;
    if (!el || gate === undefined) return;
    el.dataset.play = gate ? "1" : "0";
  }, [gate]);

  useEffect(() => {
    const el = ref.current;
    if (!el || gate !== undefined) return;
    // Already on screen when the page loads (a deep link): keep the finished state, don't replay.
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.6 && r.bottom > 0) return;
    el.dataset.play = "0";
    // Start only once the block is properly in view: 85% of it, or 30% of the screen for tall
    // blocks (stacked on phones, so they never sit blank), so it plays while the reader looks.
    const io = new IntersectionObserver(
      ([e]) => {
        const seen = e.intersectionRect.height;
        if (seen < Math.min(e.boundingClientRect.height * 0.85, window.innerHeight * 0.3)) return;
        el.dataset.play = "1";
        io.disconnect();
      },
      { threshold: Array.from({ length: 21 }, (_, i) => i / 20) },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [gate]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
