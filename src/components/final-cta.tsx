"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { DOCS_URL, SIGNUP_URL } from "@/lib/links";
import { WordReveal } from "./reveal";

/** The closing frame: the aperture opens as it scrolls in, lighting the headline. */
export function FinalCta() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const r = useTransform(scrollYProgress, [0, 1], [0.4, 1.15]);
  const o = useTransform(scrollYProgress, [0, 0.6, 1], [0, 0.6, 1]);

  return (
    <section ref={ref} className="grain relative isolate overflow-hidden px-6 pb-36 pt-40 text-center">
      <motion.div
        style={reduced ? undefined : { scale: r, opacity: o }}
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2"
        aria-hidden="true"
      >
        <div className="absolute inset-0 rounded-full border border-white/[0.06]" />
        <div className="absolute inset-[12%] rounded-full border border-white/[0.07]" />
        <div className="absolute inset-[26%] rounded-full border border-lens/20" />
        <div className="absolute inset-[38%] rounded-full bg-[radial-gradient(closest-side,rgba(94,234,212,0.22),transparent)] blur-2xl" />
      </motion.div>

      <h2 className="display mx-auto max-w-[900px] text-[clamp(40px,6.4vw,88px)]">
        <WordReveal text="Bring your API" className="block" wordClassName="lit" />
        <WordReveal text="into focus." className="block text-lens" delay={0.15} />
      </h2>
      <p className="lede mx-auto mt-6 max-w-[620px] [text-wrap:balance]">Free for a million requests a month. Two minutes to your first one.</p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <a href={SIGNUP_URL} className="btn btn-primary">
          Start free <span className="arrow">→</span>
        </a>
        <a href={DOCS_URL} className="btn btn-ghost">
          Read the docs
        </a>
      </div>
    </section>
  );
}
