"use client";

import { AnimatePresence, motion, useAnimationControls, useMotionTemplate, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { DOCS_URL, SIGNUP_URL } from "@/lib/links";
import { Mark, Note } from "./annotate";
import { EYE, Eagle } from "./brand";
import { Demo } from "./demo";
import { Typed } from "./typed";

const EASE = [0.16, 1, 0.3, 1] as const;
// The point of the screenshot the lens opens on, as fractions of its frame.
const FOCUS = { x: 0.6, y: 0.5 };

// The things that do not get past it: typed into the headline one after another.
const PREY = ["request", "slow query", "500", "bad deploy", "timeout"];

// What the eagle catches, one at a time: the request, and what it noticed about it.
const CAUGHT = [
  { line: "POST /v1/checkout", status: "500", ms: "2,841 ms", note: "lock wait, 5 s on inventory" },
  { line: "GET /v1/search?q=boots", status: "200", ms: "1,912 ms", note: "slow: 41 SQL queries" },
  { line: "POST /v1/auth/token", status: "401", ms: "12 ms", note: "unknown consumer, 3rd try" },
  { line: "POST /v1/payments/{id}/capture", status: "502", ms: "680 ms", note: "upstream: stripe timed out" },
];

// The rest of the traffic, drifting by behind everything.
const STREAM = [
  "GET /v1/products/{id} 200 38 ms",
  "GET /v1/inventory/{sku} 200 21 ms",
  "POST /v1/cart/items 201 107 ms",
  "GET /v1/orders/{order_id} 200 64 ms",
  "PUT /v1/products/{id} 200 216 ms",
  "GET /v1/categories/{slug}/products 200 159 ms",
  "GET /v1/cart 200 48 ms",
  "DELETE /v1/cart/items/{id} 204 31 ms",
  "GET /v1/search 200 343 ms",
  "POST /v1/checkout 201 553 ms",
  "GET /v1/orders 200 191 ms",
  "PATCH /v1/accounts/{id} 200 77 ms",
];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const span = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
const smooth = (t: number) => t * t * (3 - 2 * t);

function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  const reduced = useReducedMotion();
  return (
    <span className="block overflow-hidden pb-[0.14em]">
      <motion.span className="block" initial={reduced ? false : { y: "105%" }} animate={{ y: 0 }} transition={{ duration: 1.1, ease: EASE, delay }}>
        {children}
      </motion.span>
    </span>
  );
}

/** Rows of ordinary traffic crossing the whole screen, each at its own pace. */
function Stream() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex flex-col justify-between overflow-hidden pb-[27svh] pt-[9svh] font-mono text-[12px] text-slate/20 sm:text-[13px]">
      {Array.from({ length: 9 }, (_, r) => {
        const row = Array.from({ length: 10 }, (_, k) => STREAM[(r * 5 + k * 7) % STREAM.length]);
        return (
          <div key={r} className="flow flex w-max gap-14 whitespace-nowrap" style={{ animationDuration: `${70 + ((r * 37) % 60)}s`, animationDelay: `${-r * 9}s` }}>
            {[...row, ...row].map((t, k) => (
              <span key={k}>{t}</span>
            ))}
          </div>
        );
      })}
    </div>
  );
}

/**
 * One request at a time flies in along the eagle's line of sight, is stopped,
 * circled and annotated, then filed away. `onCatch` fires as each one lands.
 */
function Catch({ onCatch }: { onCatch: () => void }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % CAUGHT.length), 4600);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    const t = setTimeout(onCatch, 700);
    return () => clearTimeout(t);
  }, [i, onCatch]);
  const c = CAUGHT[i];
  const bad = Number(c.status) >= 400;
  return (
    <div className="absolute flex -translate-y-1/2 items-center" style={{ top: `${EYE.y * 100}%`, right: `${(1 - EYE.x) * 100 + 9}%` }}>
      <AnimatePresence mode="wait">
        <motion.div
          key={i}
          initial={{ x: "-70vw", opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ y: 26, opacity: 0, transition: { duration: 0.35, ease: "easeIn" } }}
          transition={{ duration: 0.9, ease: EASE }}
          className="relative flex items-center whitespace-nowrap font-mono text-[11px] text-ink sm:text-[15px] lg:text-[17px]"
        >
          <span className="hidden sm:inline">{c.line}&nbsp;&nbsp;</span>
          <span className="sm:hidden">{c.line.split("?")[0].replace("/{id}/capture", "/…")}&nbsp;</span>
          <span className="relative inline-block">
            <span className={bad ? "font-medium text-indigo-ink" : ""}>{c.status}</span>
            <Mark shape="circle" style={{ left: "-45%", top: "-45%", width: "190%", height: "190%" }} delay={0.85} />
          </span>
          <span className="hidden text-slate sm:inline">&nbsp;&nbsp;{c.ms}</span>
          <Note className="max-sm:!left-0" style={{ left: "18%", top: "150%", fontSize: "clamp(17px,2vw,30px)" }} delay={1.25} rotate={-3}>
            {c.note}
          </Note>
          <motion.span
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.75 }}
            className="ml-3 block h-px w-[15vw] origin-right border-t border-dashed border-indigo sm:w-[7vw]"
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/**
 * The opening. Traffic streams across the screen; the eagle picks requests out
 * of it one by one. Scrolling opens its eye onto the product.
 */
export function Hero() {
  const reduced = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const fig = useRef<HTMLDivElement>(null);
  const bird = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({ target: section, offset: ["start start", "end end"] });

  // Where the eye is on screen, and what it takes to open it over the whole screenshot.
  const cx = useMotionValue(0);
  const cy = useMotionValue(0);
  const dx = useMotionValue(0);
  const dy = useMotionValue(0);
  const s0 = useMotionValue(1);
  const full = useMotionValue(2000);
  useEffect(() => {
    const measure = () => {
      const s = stage.current;
      const f = fig.current;
      const b = bird.current;
      if (!s || !f || !b) return;
      const sr = s.getBoundingClientRect();
      const br = b.getBoundingClientRect();
      const x = br.left - sr.left + br.width * EYE.x;
      const y = br.top - sr.top + br.height * EYE.y;
      const fx = f.offsetWidth * FOCUS.x;
      const fy = f.offsetHeight * FOCUS.y;
      cx.set(x);
      cy.set(y);
      dx.set(x - (f.offsetLeft + fx));
      dy.set(y - (f.offsetTop + fy));
      s0.set(Math.max(1, 900 / f.offsetWidth));
      full.set(Math.hypot(Math.max(fx, f.offsetWidth - fx), Math.max(fy, f.offsetHeight - fy)) + 4);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (stage.current) ro.observe(stage.current);
    return () => ro.disconnect();
  }, [cx, cy, dx, dy, s0, full]);

  const RING = 40;
  const t = useTransform(p, (v) => smooth(span(v, 0.05, 0.74)));
  // The lens stays on the eye while it is small, then travels to the middle as it opens.
  const x = useTransform([t, dx], ([a, d]: number[]) => (1 - a * a) * d);
  const y = useTransform([t, dy], ([a, d]: number[]) => (1 - a * a) * d);
  const scale = useTransform([t, s0], ([a, s]: number[]) => s + (1 - s) * a);
  const open = useTransform([t, full], ([a, f]: number[]) => f * a ** 1.5);
  // The clip is measured before the scale is applied, so divide it back out.
  const radius = useTransform([open, scale], ([r, s]: number[]) => r / s);
  const clipPath = useMotionTemplate`circle(${radius}px at ${FOCUS.x * 100}% ${FOCUS.y * 100}%)`;
  const ringScale = useTransform(open, (r) => r / RING);
  const ringOpacity = useTransform(t, [0, 0.03, 0.2, 0.36], [0, 1, 1, 0]);
  const ringLeft = useTransform([cx, dx, t], ([c, d, a]: number[]) => c - a * a * d - RING);
  const ringTop = useTransform([cy, dy, t], ([c, d, a]: number[]) => c - a * a * d - RING);
  const veil = useTransform(t, [0.05, 0.3], [0, 1]);
  const copyOpacity = useTransform(p, [0.02, 0.18], [1, 0]);
  const copyY = useTransform(p, [0, 0.25], [0, -60]);
  const birdOpacity = useTransform(t, [0.08, 0.26], [1, 0]);
  const capOpacity = useTransform(p, [0.6, 0.78], [0, 1]);
  const capY = useTransform(p, [0.6, 0.78], [14, 0]);

  const [night, setNight] = useState(false);
  const [live, setLive] = useState(true);
  useMotionValueEvent(p, "change", (v) => {
    setNight(v > 0.4);
    setLive(v < 0.2);
  });

  // The eagle dips its head a touch each time it catches one.
  const nod = useAnimationControls();
  const onCatch = useRef(() => {
    nod.start({ rotate: [0, -2.2, 0], transition: { duration: 0.7, ease: "easeInOut" } });
  }).current;

  const shot = (
    <Demo
      name="live"
      label="Recording of the APILens traffic page: clicking checkout-api and then POST narrows 140,000 requests to that app and method, and the numbers and table follow at once"
      url="app.apilens.ai/project/storefront/traffic"
      priority
    />
  );
  const about = (
    <p className="body-lg max-w-[520px]">
      APILens records every request your API serves: who called, what they sent, how long each step took and exactly why it failed. Two lines
      of code, any framework.
    </p>
  );
  const actions = (
    <div className="flex flex-wrap gap-3">
      <a href={SIGNUP_URL} className="btn btn-ink">
        Start free <span className="arr">→</span>
      </a>
      <a href={DOCS_URL} className="btn btn-line">
        Read the docs
      </a>
    </div>
  );

  if (reduced) {
    return (
      <>
        <section className="wrap relative pb-16 pt-32">
          <Eagle on="light" size={320} priority className="h-auto w-[min(60vw,320px)]" />
          <h1 className="head mt-8 text-[clamp(52px,9vw,140px)]">Nothing gets past it.</h1>
          <div className="mt-8">{about}</div>
          <div className="mt-8">{actions}</div>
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
        <motion.div style={{ opacity: copyOpacity }} className="absolute inset-0">
          <Stream />
        </motion.div>

        <motion.div style={{ opacity: copyOpacity, y: copyY }} className="wrap relative flex h-full flex-col justify-end pb-7 pt-20">
          <p className="label">Open-source API observability</p>
          <h1 aria-label="Nothing gets past it." className="head mt-4 text-[clamp(50px,min(10.4vw,17svh),176px)]">
            <span aria-hidden="true">
              <Line delay={0.05}>
                No <Typed lines={PREY} loop speed={75} hold={1900} start={live} className="italic text-indigo-ink" />
              </Line>
              <Line delay={0.15}>gets past it.</Line>
            </span>
          </h1>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.5 }}
            className="mt-[4svh] flex flex-col gap-6 border-t border-mist pt-6 lg:flex-row lg:items-center lg:justify-between"
          >
            {about}
            {actions}
          </motion.div>
        </motion.div>

        {/* The eagle, perched above the headline, watching the traffic come in from the left. */}
        <motion.div
          style={{ opacity: birdOpacity }}
          className="pointer-events-none absolute right-[-6vw] top-[9svh] aspect-square w-[min(58vw,30svh)] sm:right-[4vw] sm:w-[min(40vw,40svh)] lg:right-[9vw] lg:top-[8svh] lg:w-[min(32vw,39svh)]"
        >
          <motion.div ref={bird} initial={{ opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease: EASE, delay: 0.1 }} className="h-full w-full">
            <motion.div animate={nod} style={{ transformOrigin: "60% 80%" }} className="h-full w-full">
              <Eagle on="light" size={460} priority className="h-full w-full select-none" />
            </motion.div>
          </motion.div>
          {live && <Catch onCatch={onCatch} />}
        </motion.div>

        <motion.div aria-hidden="true" style={{ opacity: veil }} className="pointer-events-none absolute inset-0 bg-night" />

        {/* The rim of the eye as it opens. */}
        <motion.div
          aria-hidden="true"
          style={{ left: ringLeft, top: ringTop, width: RING * 2, height: RING * 2, scale: ringScale, opacity: ringOpacity }}
          className="pointer-events-none absolute"
        >
          <svg viewBox="0 0 200 200" className="h-full w-full overflow-visible" fill="none">
            <circle cx="100" cy="100" r="100.6" stroke="var(--indigo)" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
            <circle cx="100" cy="100" r="106" stroke="var(--mist)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          </svg>
        </motion.div>

        {/* The product, seen through the eye: nothing at first, then all of it. */}
        <div style={{ background: "transparent" }} className="night pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-[4vw] pt-14">
          <motion.p style={{ opacity: capOpacity, y: capY }} className="head mb-[3svh] text-center text-[clamp(26px,3.4vw,52px)]">
            This is what it <em>sees.</em>
          </motion.p>
          <motion.div
            ref={fig}
            style={{ x, y, scale, clipPath, transformOrigin: `${FOCUS.x * 100}% ${FOCUS.y * 100}%` }}
            className="w-[min(1240px,92vw,calc((100svh-230px)*1.6))] will-change-transform"
          >
            {shot}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
