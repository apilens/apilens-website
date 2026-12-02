"use client";

import { AnimatePresence, motion, useAnimationControls, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { DOCS_URL, SIGNUP_URL } from "@/lib/links";
import { Mark, Note } from "./annotate";
import { EYE, Eagle } from "./brand";
import { Demo } from "./demo";
import { Typed } from "./typed";

const EASE = [0.16, 1, 0.3, 1] as const;

// The things that do not get past it: typed into the headline one after another.
const PREY = ["request", "slow query", "500", "bad deploy", "timeout"];

// What the eagle catches, one at a time: the request, and what it noticed about it.
const CAUGHT = [
  { line: "POST /v1/checkout", status: "500", ms: "2,841 ms", note: "lock wait, 5 s on inventory" },
  { line: "GET /v1/search?q=boots", status: "200", ms: "1,912 ms", note: "slow: 41 SQL queries" },
  { line: "POST /v1/auth/token", status: "401", ms: "12 ms", note: "unknown consumer, 3rd try" },
  { line: "POST /v1/payments/{id}/capture", status: "502", ms: "680 ms", note: "upstream: stripe timed out" },
];

function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  const reduced = useReducedMotion();
  return (
    <span className="block overflow-hidden pb-[0.14em]">
      <motion.span className="block" initial={reduced ? false : { y: "105%" }} animate={{ y: 0 }} transition={{ duration: 0.7, ease: EASE, delay }}>
        {children}
      </motion.span>
    </span>
  );
}

/**
 * One request at a time flies in along the eagle's line of sight, is stopped,
 * circled and annotated, then filed away. `onCatch` fires as each one lands.
 */
function Catch({ onCatch }: { onCatch: () => void }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % CAUGHT.length), 3600);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    const t = setTimeout(onCatch, 500);
    return () => clearTimeout(t);
  }, [i, onCatch]);
  const c = CAUGHT[i];
  const bad = Number(c.status) >= 400;
  return (
    <div className="absolute flex -translate-y-1/2 items-center" style={{ top: `${EYE.y * 100}%`, right: `${(1 - EYE.x) * 100 + 9}%` }}>
      <AnimatePresence mode="wait">
        <motion.div
          key={i}
          initial={{ x: "-40vw", opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ y: 26, opacity: 0, transition: { duration: 0.35, ease: "easeIn" } }}
          transition={{ duration: 0.6, ease: EASE }}
          className="relative flex items-center whitespace-nowrap font-mono text-[11px] text-ink sm:text-[15px] lg:text-[17px]"
        >
          <span className="hidden sm:inline">{c.line}&nbsp;&nbsp;</span>
          <span className="sm:hidden">{c.line.split("?")[0].replace("/{id}/capture", "/…")}&nbsp;</span>
          <span className="relative inline-block">
            <span className={bad ? "font-medium text-indigo-ink" : ""}>{c.status}</span>
            <Mark shape="circle" style={{ left: "-45%", top: "-45%", width: "190%", height: "190%" }} delay={0.55} />
          </span>
          <span className="hidden text-slate sm:inline">&nbsp;&nbsp;{c.ms}</span>
          <Note className="max-sm:!left-0" style={{ left: "18%", top: "150%", fontSize: "clamp(17px,2vw,30px)" }} delay={0.8} rotate={-3}>
            {c.note}
          </Note>
          <motion.span
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.45 }}
            className="ml-3 block h-px w-[15vw] origin-right border-t border-dashed border-indigo sm:w-[7vw]"
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/**
 * The opening, all on the first screen and all moving from the first second:
 * the eagle stops bad requests one by one, and under it the real product goes
 * from 141,000 requests to a root cause in one take. Nothing waits for a scroll.
 */
export function Hero() {
  const reduced = useReducedMotion();
  // The eagle dips its head a touch each time it catches one.
  const nod = useAnimationControls();
  const onCatch = useCallback(() => {
    nod.start({ rotate: [0, -2.2, 0], transition: { duration: 0.7, ease: "easeInOut" } });
  }, [nod]);

  return (
    <section className="relative overflow-x-clip pt-[clamp(84px,11svh,120px)]">
      <div className="wrap relative">
        <p className="label max-sm:invisible">Open-source API observability</p>
        <h1 aria-label="Nothing gets past it." className="head mt-3 text-[clamp(46px,min(7.6vw,11.5svh),128px)] max-sm:mt-14">
          {reduced ? (
            "Nothing gets past it."
          ) : (
            <span aria-hidden="true">
              <Line delay={0}>
                No <Typed lines={PREY} loop speed={70} hold={1700} className="italic text-indigo-ink" />
              </Line>
              <Line delay={0.08}>gets past it.</Line>
            </span>
          )}
        </h1>
        <div className="mt-[clamp(18px,3svh,32px)] flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <p className="body-lg max-w-[560px]">
            A customer says checkout is broken. Your logs say nothing. APILens has the request, the query that hung and the line that raised,
            before they finish typing the ticket. Two lines of code, any framework.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={SIGNUP_URL} className="btn btn-ink">
              Start free <span className="arr">→</span>
            </a>
            <a href={DOCS_URL} className="btn btn-line">
              Read the docs
            </a>
          </div>
        </div>

        {/* The eagle, perched top right, stopping requests as they come in from the left. */}
        <div className="pointer-events-none absolute right-[-4vw] top-[-5svh] aspect-square w-[min(34vw,17svh)] sm:right-0 sm:top-[-6svh] sm:w-[min(26vw,30svh)]">
          <motion.div animate={nod} style={{ transformOrigin: "60% 80%" }} className="h-full w-full">
            <Eagle on="light" size={460} priority className="h-full w-full select-none" />
          </motion.div>
          {!reduced && <Catch onCatch={onCatch} />}
        </div>
      </div>

      {/* The product, already running: half on the page, half on the night band it leads into. */}
      <div className="relative mt-[clamp(28px,5svh,56px)]">
        <div data-tone="night" aria-hidden="true" className="night absolute inset-x-0 bottom-0 top-[18%]" />
        <div className="night wrap relative pb-[clamp(56px,7vw,110px)]" style={{ background: "transparent" }}>
          <Demo
            name="find"
            label="Recording of APILens, one take: typing level = error narrows 141,000 requests to 30 failed checkouts, opening one shows its timeline, and the timeline shows a 5 second lock wait on the inventory table"
            url="app.apilens.ai/project/storefront/explore"
            cues={[
              { from: 0.9, to: 3.7, x: 0.3, y: 0.08, z: 1.7 },
              { from: 9.6, to: 12.6, x: 0.95, y: 0.45, z: 1.45 },
            ]}
            steps={[
              { t: 0, text: "141,000 requests today. Something is failing." },
              { t: 1.3, text: "Ask for it: level = error" },
              { t: 3.7, text: "30 failures. All checkout, all since 06:56." },
              { t: 6.3, text: "Open one" },
              { t: 8.5, text: "Its timeline: every query, in the order it ran" },
              { t: 10.1, text: "Root cause: a 5-second lock on the inventory table" },
            ]}
          />
          <p className="head mt-[clamp(28px,4vw,56px)] max-w-[980px] text-[clamp(28px,3.6vw,56px)] leading-[1.1]">
            141,000 requests to one locked row. <em>Nine seconds,</em> one take, the real product.
          </p>
        </div>
      </div>
    </section>
  );
}
