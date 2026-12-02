"use client";

import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { DOCS_URL, SIGNUP_URL } from "@/lib/links";
import { Mark, Note } from "./annotate";
import { EYE, Eagle } from "./brand";
import { Shot } from "./shot";
import { Typed } from "./typed";

const EASE = [0.16, 1, 0.3, 1] as const;
const ZOOM = 80;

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
 * The opening: the eagle and the claim. Scrolling dives into its eye; the pupil
 * swallows the screen and the product comes into view on the other side.
 */
export function Hero() {
  const reduced = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({ target: section, offset: ["start start", "end end"] });

  // How far the eye is from the middle of the screen, measured unscaled.
  const dx = useMotionValue(0);
  const dy = useMotionValue(0);
  useEffect(() => {
    const measure = () => {
      const s = stage.current;
      const b = box.current;
      if (!s || !b) return;
      dx.set(s.clientWidth / 2 - (b.offsetLeft + b.offsetWidth * EYE.x));
      dy.set(s.clientHeight / 2 - (b.offsetTop + b.offsetHeight * EYE.y));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (stage.current) ro.observe(stage.current);
    return () => ro.disconnect();
  }, [dx, dy]);

  const zoom = useTransform(p, (v) => span(v, 0.06, 0.7));
  const scale = useTransform(zoom, (t) => ZOOM ** (t ** 1.5));
  const x = useTransform([zoom, dx], ([t, d]: number[]) => smooth(clamp01(t / 0.55)) * d);
  const y = useTransform([zoom, dy], ([t, d]: number[]) => smooth(clamp01(t / 0.55)) * d);
  const pupil = useTransform(zoom, [0.18, 0.4], [0, 1]);
  // The pupil opens faster than the eagle grows, so the dark arrives before the drawing goes soft.
  const pupilScale = useTransform(zoom, [0.25, 0.62], [1, 6]);
  const veil = useTransform(p, [0.44, 0.5], [0, 1]);
  const eagleOpacity = useTransform(p, [0.5, 0.51], [1, 0]);
  const copyOpacity = useTransform(p, [0.02, 0.2], [1, 0]);
  const copyY = useTransform(p, [0, 0.25], [0, -80]);
  const shotOpacity = useTransform(p, [0.5, 0.68], [0, 1]);
  const shotScale = useTransform(p, [0.5, 0.9], [1.18, 1]);
  const shotY = useTransform(p, [0.5, 0.9], [60, 0]);

  // The eagle leans a few pixels away from the pointer.
  const px = useSpring(0, { stiffness: 60, damping: 18 });
  const py = useSpring(0, { stiffness: 60, damping: 18 });
  useEffect(() => {
    if (reduced) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      px.set((e.clientX / window.innerWidth - 0.5) * -22);
      py.set((e.clientY / window.innerHeight - 0.5) * -16);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [px, py, reduced]);

  const [night, setNight] = useState(false);
  useMotionValueEvent(p, "change", (v) => setNight(v > 0.47));

  const copy = (
    <>
      <p className="label">Open-source API observability</p>
      <h1 className="head mt-5 text-[clamp(56px,9.6vw,156px)]">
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
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div>{copy}</div>
            <Eagle on="light" size={560} priority className="mx-auto h-auto w-[min(80vw,560px)]" />
          </div>
          <div className="mt-12">{seen}</div>
        </section>
        <section data-tone="night" className="night py-20">
          <div className="wrap">{shot}</div>
        </section>
      </>
    );
  }

  return (
    <section ref={section} className="relative h-[260vh]">
      <div ref={stage} data-tone={night ? "night" : undefined} className="sticky top-0 h-[100svh] overflow-hidden">
        {/* The eagle. It scales about its eye, and the eye travels to the middle of the screen. */}
        <motion.div
          ref={box}
          style={{ x, y, scale, opacity: eagleOpacity, transformOrigin: `${EYE.x * 100}% ${EYE.y * 100}%` }}
          className="absolute bottom-[4svh] right-[-14vw] aspect-square w-[min(92vw,54svh)] will-change-transform sm:right-[-6vw] lg:bottom-auto lg:right-[-2vw] lg:top-[9svh] lg:w-[min(56vw,86svh)]"
        >
          <motion.div style={{ x: px, y: py }} initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.4, ease: EASE, delay: 0.1 }} className="h-full w-full">
            <Eagle on="light" size={900} priority className="h-full w-full select-none" />
          </motion.div>
          <motion.div
            aria-hidden="true"
            style={{ opacity: pupil, scale: pupilScale, left: `${EYE.x * 100}%`, top: `${EYE.y * 100}%` }}
            className="absolute -ml-[3.7%] -mt-[3.7%] aspect-square w-[7.4%] rounded-full bg-night"
          />
        </motion.div>

        <motion.div style={{ opacity: copyOpacity, y: copyY }} className="wrap relative flex h-full flex-col justify-between pb-6 pt-24 lg:pt-28">
          <div className="lg:mt-[6svh] lg:max-w-[62%]">{copy}</div>
          <div className="relative">
            <div className="hidden lg:block">
              <Note style={{ right: "41%", bottom: "calc(100% + 22svh)", fontSize: 34 }} delay={1.5} rotate={-5}>
                sees every request
              </Note>
              <Mark shape="arrow" style={{ right: "32%", bottom: "calc(100% + 26svh)", width: 120, height: 150 }} delay={2.3} />
            </div>
            {seen}
          </div>
        </motion.div>

        <motion.div aria-hidden="true" style={{ opacity: veil }} className="pointer-events-none absolute inset-0 bg-night" />

        {/* The other side of the eye. */}
        <motion.div style={{ opacity: shotOpacity }} className="night pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-transparent px-[4vw] pt-14">
          <p className="head mb-[3svh] text-center text-[clamp(26px,3.4vw,52px)]">
            This is what it <em>sees.</em>
          </p>
          <motion.div style={{ scale: shotScale, y: shotY }} className="w-[min(1240px,92vw,calc((100svh-230px)*1.6))]">
            {shot}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
