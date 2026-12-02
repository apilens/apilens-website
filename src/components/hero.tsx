"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { GITHUB_URL, SIGNUP_URL } from "@/lib/links";
import { WordReveal } from "./reveal";
import { RequestField } from "./request-field";

const EASE = [0.16, 1, 0.3, 1] as const;
const FOCUS_Y = 0.8;

/** The lens: three aperture rings with tick marks, turning at different speeds. */
function Aperture() {
  const ticks = Array.from({ length: 72 }, (_, i) => i);
  return (
    <svg viewBox="-260 -260 520 520" className="h-[380px] w-[380px]" aria-hidden="true">
      <defs>
        <linearGradient id="ap-ring" x1="-260" y1="-260" x2="260" y2="260" gradientUnits="userSpaceOnUse">
          <stop stopColor="rgba(255,255,255,0.35)" />
          <stop offset="0.5" stopColor="rgba(94,234,212,0.25)" />
          <stop offset="1" stopColor="rgba(255,255,255,0.02)" />
        </linearGradient>
      </defs>
      <g style={{ transformOrigin: "0 0", animation: "spin 90s linear infinite" }}>
        <circle r="240" fill="none" stroke="url(#ap-ring)" strokeWidth="1" />
        {ticks.map((i) => (
          <line
            key={i}
            x1="0"
            y1={-240}
            x2="0"
            y2={i % 6 === 0 ? -226 : -233}
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1"
            transform={`rotate(${i * 5})`}
          />
        ))}
      </g>
      <g style={{ transformOrigin: "0 0", animation: "spin 60s linear infinite reverse" }}>
        <circle r="150" fill="none" stroke="rgba(255,255,255,0.10)" strokeWidth="1" strokeDasharray="2 6" />
        <circle r="150" fill="none" stroke="rgba(94,234,212,0.6)" strokeWidth="1.5" strokeDasharray="60 882" />
      </g>
      <circle r="72" fill="none" stroke="rgba(94,234,212,0.35)" strokeWidth="1" />
      <circle r="6" fill="#ccfbf1" />
    </svg>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [focus, setFocus] = useState({ x: 0.5, y: FOCUS_Y });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  // Parallax layers: copy drifts up fastest, the aperture grows and dims, the field lags.
  const copyY = useTransform(p, [0, 1], [0, -160]);
  const copyO = useTransform(p, [0, 0.55], [1, 0]);
  const ringScale = useTransform(p, [0, 1], [1, 1.7]);
  const ringO = useTransform(p, [0, 0.8], [1, 0]);
  const fieldY = useTransform(p, [0, 1], [0, 120]);

  return (
    <section
      ref={ref}
      className="grain relative isolate min-h-[max(115svh,880px)] overflow-hidden"
      onPointerMove={(e) => {
        if (reduced) return;
        const r = e.currentTarget.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width;
        const ny = (e.clientY - r.top) / r.height;
        setFocus({ x: 0.5 + (nx - 0.5) * 0.12, y: FOCUS_Y + (ny - 0.5) * 0.06 });
      }}
    >
      <div className="hairline-grid absolute inset-0 -z-10 opacity-60" />
      <div
        className="absolute inset-x-0 top-0 -z-10 h-[70vh]"
        style={{ background: "radial-gradient(ellipse 60% 70% at 50% 0%, rgba(94,234,212,0.10), transparent 70%)" }}
      />

      <motion.div style={reduced ? undefined : { y: fieldY }} className="absolute inset-0 -z-10">
        <RequestField focus={focus} />
      </motion.div>

      <motion.div
        style={reduced ? undefined : { scale: ringScale, opacity: ringO, left: `${focus.x * 100}%`, top: `${focus.y * 100}%` }}
        className="pointer-events-none absolute -z-10 transition-[left,top] duration-700 ease-out"
      >
        <div className="-translate-x-1/2 -translate-y-1/2">
          <Aperture />
        </div>
      </motion.div>

      <motion.div
        style={reduced ? undefined : { y: copyY, opacity: copyO }}
        className="mx-auto flex max-w-[1100px] flex-col items-center px-6 pt-[clamp(120px,18vh,180px)] text-center"
      >
        <motion.a
          href="#ai"
          initial={reduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="group mb-8 inline-flex items-center gap-2 rounded-full border border-line-2 bg-white/[0.03] py-1 pl-1 pr-3 text-[13px] text-ink-2 backdrop-blur transition-colors hover:border-white/25"
        >
          <span className="rounded-full bg-lens/15 px-2 py-0.5 font-mono text-[11px] text-lens">NEW</span>
          <span className="sm:hidden">LLM cost per endpoint</span>
          <span className="max-sm:hidden">LLM tokens and cost, per endpoint and consumer</span>
          <span className="text-ink-3 transition-transform duration-300 group-hover:translate-x-0.5">→</span>
        </motion.a>

        <h1 className="display text-[clamp(44px,8.4vw,112px)]">
          <WordReveal text="Every API request," className="block" wordClassName="lit" delay={0.1} />
          <WordReveal text="in focus." className="block text-lens" delay={0.3} />
        </h1>

        <motion.p
          initial={reduced ? false : { opacity: 0, y: 12, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, ease: EASE, delay: 0.55 }}
          className="lede mt-7 max-w-[620px]"
        >
          APILens captures every request with its body, trace and error, makes any field searchable, and shows what
          each endpoint and LLM call costs you. Open source, and one command to self-host.
        </motion.p>

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.7 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <a href={SIGNUP_URL} className="btn btn-primary">
            Start free <span className="arrow">→</span>
          </a>
          <a href={GITHUB_URL} className="btn btn-ghost">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="m12 2 3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01z" />
            </svg>
            Star on GitHub
          </a>
        </motion.div>
        <motion.p
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-5 font-mono text-[12px] text-ink-3"
        >
          pip install apilenss · npm i apilens-js-sdk · or any OpenTelemetry exporter
        </motion.p>
      </motion.div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
      <style>{"@keyframes spin{to{transform:rotate(360deg)}}"}</style>
    </section>
  );
}
