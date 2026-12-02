"use client";

import { motion, useMotionTemplate, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { DOCS_URL, SIGNUP_URL } from "@/lib/links";
import { Mark, Note } from "./annotate";
import { Shot } from "./shot";
import { Typed } from "./typed";

const EASE = [0.16, 1, 0.3, 1] as const;
// The point of the screenshot the lens is trained on, as fractions of its frame.
const FOCUS = { x: 0.6, y: 0.5 };

// What the eagle just saw: typed out one after another under the headline.
const SEEN = [
  "POST /v1/checkout  500  2,841 ms  Acme Mobile  QueryCanceled: statement timeout",
  "GET /v1/products/{id}  200  38 ms  Shopify connector",
  "POST /v1/auth/token  401  12 ms  unknown consumer  bad client_secret",
  "GET /v1/orders/{id}  200  64 ms  Globex ERP  3 SQL queries",
];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const span = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
const smooth = (t: number) => t * t * (3 - 2 * t);

function seenLine(text: string) {
  // Colour only the status code: errors in Indigo, the rest in Ink.
  const m = text.match(/^(\S+ \S+\s+)(\d{3})?(.*)$/);
  if (!m) return text;
  const bad = m[2] && Number(m[2]) >= 400;
  return (
    <>
      <span className="text-ink">{m[1]}</span>
      {m[2] && <span className={bad ? "font-medium text-indigo-ink" : "text-ink"}>{m[2]}</span>}
      {m[3]}
    </>
  );
}

function Line({ children, delay }: { children: string; delay: number }) {
  const reduced = useReducedMotion();
  return (
    <span className="block overflow-hidden pb-[0.12em]">
      <motion.span className="block" initial={reduced ? false : { y: "105%" }} animate={{ y: 0 }} transition={{ duration: 1.1, ease: EASE, delay }}>
        {children}
      </motion.span>
    </span>
  );
}

/**
 * The opening: the claim, and a lens already looking at the product. Scrolling
 * opens the lens until the whole screen is in view.
 */
export function Hero() {
  const reduced = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const fig = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({ target: section, offset: ["start start", "end end"] });

  // Where the lens sits and how big it is, and what it takes to open it fully.
  const cx = useMotionValue(0);
  const cy = useMotionValue(0);
  const r0 = useMotionValue(0);
  const dx = useMotionValue(0);
  const dy = useMotionValue(0);
  const s0 = useMotionValue(1);
  const full = useMotionValue(2000);
  useEffect(() => {
    const measure = () => {
      const s = stage.current;
      const f = fig.current;
      if (!s || !f) return;
      const w = s.clientWidth;
      const h = s.clientHeight;
      const wide = w >= 1024;
      const r = wide ? Math.min(w * 0.21, h * 0.33) : Math.min(w * 0.33, h * 0.155);
      const x = wide ? w * 0.74 : w / 2;
      const y = wide ? h * 0.53 : h - r - 100;
      const fx = f.offsetWidth * FOCUS.x;
      const fy = f.offsetHeight * FOCUS.y;
      cx.set(x);
      cy.set(y);
      r0.set(r);
      dx.set(x - (f.offsetLeft + fx));
      dy.set(y - (f.offsetTop + fy));
      s0.set(Math.max(1, 900 / f.offsetWidth));
      full.set(Math.hypot(Math.max(fx, f.offsetWidth - fx), Math.max(fy, f.offsetHeight - fy)) + 4);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (stage.current) ro.observe(stage.current);
    return () => ro.disconnect();
  }, [cx, cy, r0, dx, dy, s0, full]);

  const t = useTransform(p, (v) => smooth(span(v, 0.06, 0.74)));
  const x = useTransform([t, dx], ([a, d]: number[]) => (1 - a) * d);
  const y = useTransform([t, dy], ([a, d]: number[]) => (1 - a) * d);
  const scale = useTransform([t, s0], ([a, s]: number[]) => s + (1 - s) * a);
  // The clip is measured before the scale is applied, so divide it back out.
  const radius = useTransform([t, r0, full, scale], ([a, r, f, s]: number[]) => (r + (f - r) * a ** 1.4) / s);
  const clipPath = useMotionTemplate`circle(${radius}px at ${FOCUS.x * 100}% ${FOCUS.y * 100}%)`;
  // The barrel stays on the rim of the lens while it opens.
  const ringScale = useTransform([t, r0, full], ([a, r, f]: number[]) => (r ? (r + (f - r) * a ** 1.4) / r : 1));
  const ringOpacity = useTransform(t, [0, 0.3], [1, 0]);
  const ringSize = useTransform(r0, (r) => r * 2);
  const ringLeft = useTransform([cx, r0], ([c, r]: number[]) => c - r);
  const ringTop = useTransform([cy, r0], ([c, r]: number[]) => c - r);
  const veil = useTransform(t, [0.08, 0.42], [0, 1]);
  const copyOpacity = useTransform(p, [0.02, 0.2], [1, 0]);
  const copyY = useTransform(p, [0, 0.25], [0, -60]);
  const capOpacity = useTransform(p, [0.6, 0.78], [0, 1]);
  const capY = useTransform(p, [0.6, 0.78], [14, 0]);

  const [night, setNight] = useState(false);
  useMotionValueEvent(p, "change", (v) => setNight(v > 0.42));

  const copy = (
    <>
      <p className="label">Open-source API observability</p>
      <h1 className="head mt-5 text-[clamp(52px,7.4vw,124px)]">
        <Line delay={0.05}>Nothing gets</Line>
        <Line delay={0.15}>past it.</Line>
      </h1>
      <motion.div initial={reduced ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 0.5 }}>
        <p className="body-lg mt-7 max-w-[520px]">
          APILens records every request your API serves: who called, what they sent, how long each step took and exactly why it failed.
          Two lines of code, any framework.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <a href={SIGNUP_URL} className="btn btn-ink">
            Start free <span className="arr">→</span>
          </a>
          <a href={DOCS_URL} className="btn btn-line">
            Read the docs
          </a>
        </div>
      </motion.div>
    </>
  );

  const seen = (
    <p className="flex min-h-[3.2em] items-start gap-3 border-t border-mist pt-4 font-mono text-[12.5px] leading-[1.6] text-slate sm:min-h-0 sm:text-[13.5px]">
      <span className="shrink-0 text-ink">seen just now</span>
      <Typed lines={SEEN} loop speed={22} hold={2200} render={seenLine} className="whitespace-pre-wrap" />
    </p>
  );

  const shot = (
    <Shot src="/shots/traffic.png" alt="The APILens traffic page for a demo project: request volume, error rate, latency and the busiest endpoints over the last 24 hours" url="app.apilens.ai/project/storefront/traffic" priority />
  );

  if (reduced) {
    return (
      <>
        <section className="wrap relative pb-16 pt-32">
          <div>{copy}</div>
          <div className="mt-12">{seen}</div>
        </section>
        <section data-tone="night" className="night py-20">
          <div className="wrap">{shot}</div>
        </section>
      </>
    );
  }

  return (
    <section ref={section} className="relative h-[230vh]">
      <div ref={stage} data-tone={night ? "night" : undefined} className="sticky top-0 h-[100svh] overflow-hidden">
        <motion.div style={{ opacity: copyOpacity, y: copyY }} className="wrap relative flex h-full flex-col justify-between pb-6 pt-24 lg:pt-28">
          <div className="lg:mt-[9svh] lg:max-w-[52%]">{copy}</div>
          {seen}
        </motion.div>

        <motion.div aria-hidden="true" style={{ opacity: veil }} className="pointer-events-none absolute inset-0 bg-night" />

        {/* The lens barrel: it lets go as the lens opens. */}
        <motion.div
          aria-hidden="true"
          style={{ left: ringLeft, top: ringTop, width: ringSize, height: ringSize, scale: ringScale, opacity: ringOpacity }}
          className="pointer-events-none absolute"
        >
          <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, ease: EASE, delay: 0.25 }} className="h-full w-full">
            <svg viewBox="0 0 200 200" className="h-full w-full overflow-visible" fill="none">
              <circle cx="100" cy="100" r="100.6" stroke="var(--ink)" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
              <circle cx="100" cy="100" r="107" stroke="var(--mist)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
              <motion.circle
                cx="100"
                cy="100"
                r="112"
                stroke="var(--slate)"
                strokeWidth="5"
                strokeDasharray="0.5 5.364"
                style={{ transformOrigin: "100px 100px" }}
                animate={{ rotate: 360 }}
                transition={{ duration: 240, ease: "linear", repeat: Infinity }}
              />
              <path d="M 100 -17 L 100 -9" stroke="var(--indigo)" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </svg>
            <div className="hidden lg:block">
              <Note style={{ right: "97%", bottom: "9%", fontSize: 32 }} delay={1.6} rotate={-4}>
                your API, right now
              </Note>
              <Mark shape="arrow" style={{ left: "3%", bottom: "14%", width: "13%", height: "10%" }} delay={2.4} />
            </div>
          </motion.div>
        </motion.div>

        {/* The product. At first only what the lens covers; then all of it. */}
        <div style={{ background: "transparent" }} className="night pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-[4vw] pt-14">
          <motion.p style={{ opacity: capOpacity, y: capY }} className="head mb-[3svh] text-center text-[clamp(26px,3.4vw,52px)]">
            This is what it <em>sees.</em>
          </motion.p>
          <motion.div
            ref={fig}
            style={{ x, y, scale, clipPath, transformOrigin: `${FOCUS.x * 100}% ${FOCUS.y * 100}%` }}
            className="w-[min(1240px,92vw,calc((100svh-230px)*1.6))] will-change-transform"
          >
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, ease: EASE, delay: 0.25 }}>
              {shot}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
