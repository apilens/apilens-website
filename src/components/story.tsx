"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { type ReactNode, useRef } from "react";
import { Mark, Note } from "./annotate";
import { Shot } from "./shot";
import { Typed } from "./typed";

type Chapter = {
  minute: string;
  title: ReactNode;
  text: string;
  shot: { src: string; alt: string; url: string };
  query?: string;
  marks: ReactNode;
};

const CHAPTERS: Chapter[] = [
  {
    minute: "Minute 0",
    title: (
      <>
        You <em>notice.</em>
      </>
    ),
    text: "Every endpoint on one page, with its errors and its slowest responses. One row is not like the others: checkout is failing, and it is five times slower than its neighbours.",
    shot: {
      src: "/shots/traffic.png",
      alt: "Traffic page for the Storefront project: 142,649 requests in 24 hours, with POST /v1/checkout showing 19 server errors and a 553 ms p95",
      url: "app.apilens.ai/project/storefront/traffic",
    },
    marks: (
      <>
        <Mark shape="circle" style={{ left: "76%", top: "58.2%", width: "23.5%", height: "6%" }} delay={0.3} />
        <Mark shape="arrow" style={{ left: "82%", top: "66%", width: "8%", height: "36%" }} delay={1.2} />
        <Note style={{ right: "19%", top: "101%", fontSize: "clamp(18px,2.3vw,34px)" }} delay={1.9}>
          this one
        </Note>
      </>
    ),
  },
  {
    minute: "Minute 1",
    title: (
      <>
        You <em>ask.</em>
      </>
    ),
    text: "Filter by level, status, path, consumer, or any field inside the JSON body. The failing requests are on screen as fast as you can describe them, and they all began at 06:56.",
    query: "level = error",
    shot: {
      src: "/shots/explore.png",
      alt: "Explore page filtered to errors: a run of 500 responses on POST /v1/checkout between 06:56 and 07:22",
      url: "app.apilens.ai/project/storefront/explore",
    },
    marks: (
      <>
        <Mark shape="bracket" flip="x" style={{ left: "50%", top: "25.5%", width: "4%", height: "60%" }} delay={0.3} />
        <Note style={{ left: "55.5%", top: "51%", fontSize: "clamp(18px,2.3vw,34px)" }} delay={1} rotate={-2}>
          all checkout, all since 06:56
        </Note>
      </>
    ),
  },
  {
    minute: "Minute 2",
    title: (
      <>
        You <em>follow</em> one.
      </>
    ),
    text: "Open any request and its timeline is there: every query, cache read and log line in the order it ran. One query sat waiting on a lock for five seconds.",
    shot: {
      src: "/shots/trace.png",
      alt: "A failed checkout request and its timeline: seven spans and three logs, with a warning that an inventory lock wait took 5006 ms",
      url: "app.apilens.ai/project/storefront/explore?id=…",
    },
    marks: (
      <>
        <Mark shape="underline" style={{ left: "74%", top: "48.6%", width: "25%", height: "3%" }} delay={0.3} />
        <Note style={{ right: "3%", top: "63%", fontSize: "clamp(18px,2.3vw,34px)" }} delay={1}>
          5 seconds, waiting on a lock
        </Note>
      </>
    ),
  },
  {
    minute: "Minute 4",
    title: (
      <>
        You <em>fix</em> it.
      </>
    ),
    text: "The response tab has the exception and its full stack trace, down to the table that was locked. The fix ships as v2.41.1, and the errors stop.",
    shot: {
      src: "/shots/error.png",
      alt: "The response of the failed request: psycopg.errors.QueryCanceled with its stack trace, raised while locking a row in the inventory table",
      url: "app.apilens.ai/project/storefront/explore?id=…",
    },
    marks: (
      <>
        <Mark shape="circle" style={{ left: "66.5%", top: "68%", width: "30%", height: "8%" }} delay={0.3} />
        <Mark shape="arrow" style={{ left: "59%", top: "78%", width: "8%", height: "25%" }} delay={1.9} />
        <Note style={{ right: "42%", top: "101%", fontSize: "clamp(18px,2.3vw,34px)" }} delay={1.1}>
          there is the cause
        </Note>
      </>
    ),
  },
];

function ChapterRow({ c, i }: { c: Chapter; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // The photo arrives tilted back and settles flat as it reaches the middle of the screen.
  const rotateX = useTransform(scrollYProgress, [0, 0.42], [14, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.42], [0.94, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [70, -70]);
  const copyY = useTransform(scrollYProgress, [0, 1], [-30, 30]);

  return (
    <div ref={ref} className="grid grid-cols-[minmax(0,1fr)] items-start gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,0.3fr)_minmax(0,1fr)]">
      <motion.div style={reduced ? undefined : { y: copyY }} className="lg:sticky lg:top-32 lg:pt-6">
        <p className="label flex items-center gap-3">
          <span className="text-indigo-light">{String(i + 1).padStart(2, "0")}</span>
          <span aria-hidden="true" className="h-px w-8 bg-night-line" />
          {c.minute}
        </p>
        <h3 className="head mt-5 text-[clamp(38px,4.4vw,68px)]">{c.title}</h3>
        <p className="body-lg mt-5 max-w-[400px]">{c.text}</p>
      </motion.div>

      <div className="[perspective:1600px]">
        {c.query && (
          <p className="mb-5 flex items-center gap-3 rounded-[12px] border border-night-line bg-night-2 px-4 py-3.5 font-mono text-[13px] text-snow sm:text-[15px]">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className="shrink-0 text-snow-2">
              <circle cx="7" cy="7" r="4.5" />
              <path d="m10.5 10.5 3 3" strokeLinecap="round" />
            </svg>
            <Typed lines={[c.query]} speed={42} />
          </p>
        )}
        <motion.div style={reduced ? undefined : { rotateX, scale, y, transformOrigin: "50% 100%" }}>
          <Shot {...c.shot} sizes="(min-width: 1024px) 70vw, 92vw">
            {c.marks}
          </Shot>
        </motion.div>
      </div>
    </div>
  );
}

/** One incident, told with real screens of the product and a pen. */
export function Story() {
  return (
    <section id="product" data-tone="night" aria-labelledby="story-h" className="night overflow-x-clip pb-[clamp(90px,12vw,190px)] pt-[clamp(70px,9vw,140px)]">
      <div className="wrap">
        <p className="label">One bad deploy, start to finish</p>
        <h2 id="story-h" className="head mt-5 max-w-[1000px] text-[clamp(44px,6.4vw,104px)]">
          From <em>something is off</em> to the line that broke it. Four minutes.
        </h2>
        <div className="mt-[clamp(70px,10vw,160px)] space-y-[clamp(90px,13vw,220px)]">
          {CHAPTERS.map((c, i) => (
            <ChapterRow key={c.minute} c={c} i={i} />
          ))}
        </div>
        <p className="head mt-[clamp(80px,10vw,160px)] max-w-[900px] text-[clamp(28px,3.2vw,48px)] leading-[1.15] text-snow-2">
          The screens above are the real product, running on a demo shop&rsquo;s traffic. <span className="text-snow">Yours looks the same on day one.</span>
        </p>
      </div>
    </section>
  );
}

