"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { GITHUB_URL, SIGNUP_URL } from "@/lib/links";
import { EYE, Eagle } from "./brand";

/** The eagle, with a glint in its eye that turns to wherever the pointer is. */
function Watching() {
  const box = useRef<HTMLDivElement>(null);
  const glint = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const move = (e: PointerEvent) => {
      const b = box.current;
      const g = glint.current;
      if (!b || !g) return;
      const r = b.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width * EYE.x);
      const dy = e.clientY - (r.top + r.height * EYE.y);
      const d = Math.hypot(dx, dy) || 1;
      // The glint travels to the edge of the iris, never out of it.
      const reach = r.width * 0.011 * Math.min(1, d / 160);
      g.style.transform = `translate(${(dx / d) * reach}px, ${(dy / d) * reach}px)`;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [reduced]);
  return (
    <div ref={box} className="relative">
      <Eagle on="light" size={640} className="h-auto w-full select-none" />
      <span
        aria-hidden="true"
        className="absolute aspect-square w-[1.5%] -translate-x-1/2 -translate-y-1/2"
        style={{ left: `${EYE.x * 100}%`, top: `${EYE.y * 100}%` }}
      >
        <span ref={glint} className="block h-full w-full rounded-full bg-white transition-transform duration-150 ease-out" />
      </span>
    </div>
  );
}

/** The last word: the next failure, and who finds it. */
export function Closing() {
  return (
    <section className="relative overflow-hidden bg-paper-2">
      <div className="wrap relative grid min-h-[min(92svh,860px)] items-center py-[clamp(90px,12vw,180px)]">
        <div className="pointer-events-none absolute bottom-[-10%] right-[-16%] w-[min(88vw,600px)] opacity-25 sm:opacity-100 lg:right-[-4%] lg:w-[min(46vw,640px)]">
          <Watching />
        </div>
        <div className="relative max-w-[820px]">
          <h2 className="head text-[clamp(48px,7.6vw,124px)]">
            Your next 500 is coming. <em>See it first.</em>
          </h2>
          <p className="body-lg mt-7 max-w-[500px]">Two lines of code and about two minutes, and the next failure shows up here with its cause attached. A million captured requests a month are free, no card.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={SIGNUP_URL} className="btn btn-ink">
              Start free <span className="arr">→</span>
            </a>
            <a href={GITHUB_URL} className="btn btn-line bg-paper-2">
              Host it yourself
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
