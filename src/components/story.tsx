"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { type ReactNode, useRef } from "react";
import { type Cue, Demo, type Step } from "./demo";

type Chapter = {
  minute: string;
  title: ReactNode;
  text: string;
  demo: { name: string; label: string; url: string; cues: Cue[]; steps: Step[] };
};

const CHAPTERS: Chapter[] = [
  {
    minute: "Minute 0",
    title: (
      <>
        You <em>notice.</em>
      </>
    ),
    text: "Every endpoint on one page, with its errors and its slowest responses. One row is not like the others, and one click opens everything known about it.",
    demo: {
      name: "notice",
      label: "Recording: on the Traffic page the pointer stops on POST /v1/checkout, which has 19 server errors and a 552 ms p95, and a click opens that endpoint's own page",
      url: "app.apilens.ai/project/storefront/traffic",
      cues: [{ from: 2.5, to: 5.3, x: 0.72, y: 0.62, z: 1.5 }],
      steps: [
        { t: 0, text: "31 endpoints, 140,000 requests in the last 24 hours" },
        { t: 2.6, text: "POST /v1/checkout: 19 server errors, p95 552 ms" },
        { t: 5.6, text: "One click: the endpoint on its own, errors split out" },
      ],
    },
  },
  {
    minute: "Minute 1",
    title: (
      <>
        You <em>ask.</em>
      </>
    ),
    text: "Filter by level, status, path, consumer, or any field inside the JSON body. Type what you want and the matching requests are on screen before your hand leaves the keyboard.",
    demo: {
      name: "ask",
      label: "Recording: typing level = error into the Explore filter bar narrows 141,000 requests to the 30 that failed, nearly all on POST /v1/checkout",
      url: "app.apilens.ai/project/storefront/explore",
      cues: [{ from: 1.3, to: 6.2, x: 0.3, y: 0.08, z: 1.8 }],
      steps: [
        { t: 0, text: "141,000 requests, streaming in live" },
        { t: 1.4, text: "Type a filter: level = error" },
        { t: 6.2, text: "30 requests left, and almost all of them are checkout" },
      ],
    },
  },
  {
    minute: "Minute 2",
    title: (
      <>
        You <em>follow</em> one.
      </>
    ),
    text: "Open any request and its timeline is there: every query, cache read and log line in the order it ran. One query sat waiting on a lock for five seconds.",
    demo: {
      name: "follow",
      label: "Recording: clicking a failed checkout request opens it, and its Timeline tab shows seven spans with a warning that an inventory lock wait took 5 seconds",
      url: "app.apilens.ai/project/storefront/explore?id=…",
      cues: [{ from: 6.9, to: 10.3, x: 0.95, y: 0.45, z: 1.5 }],
      steps: [
        { t: 0, text: "Pick any failed request" },
        { t: 1.6, text: "The whole request opens beside the list" },
        { t: 4.4, text: "Timeline: every query and log line, in order" },
        { t: 7, text: "One query waited 5 seconds on an inventory lock" },
      ],
    },
  },
  {
    minute: "Minute 4",
    title: (
      <>
        You <em>fix</em> it.
      </>
    ),
    text: "The response tab has the exception and its full stack trace, down to the table that was locked. The fix ships as v2.41.1, and the errors stop.",
    demo: {
      name: "fix",
      label: "Recording: the Response tab of the failed request shows psycopg.errors.QueryCanceled and its stack trace, raised while locking a row in the inventory table",
      url: "app.apilens.ai/project/storefront/explore?id=…",
      cues: [{ from: 4.2, to: 7.5, x: 0.95, y: 0.72, z: 1.5 }],
      steps: [
        { t: 0, text: "Same request, Response tab" },
        { t: 1.6, text: "The exception, with its full stack trace" },
        { t: 4.3, text: "Raised while locking a row in the inventory table" },
      ],
    },
  },
];

function ChapterRow({ c, i }: { c: Chapter; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // The recording grows to full width as it reaches the middle of the screen.
  const scale = useTransform(scrollYProgress, [0, 0.4], [0.9, 1]);
  const y = useTransform(scrollYProgress, [0, 0.4], [60, 0]);

  return (
    <div ref={ref}>
      <div className="grid grid-cols-[minmax(0,1fr)] items-end gap-x-14 gap-y-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)]">
        <div>
          <p className="label flex items-center gap-3">
            <span className="text-indigo-light">{String(i + 1).padStart(2, "0")}</span>
            <span aria-hidden="true" className="h-px w-8 bg-night-line" />
            {c.minute}
          </p>
          <h3 className="head mt-5 text-[clamp(38px,5vw,80px)]">{c.title}</h3>
        </div>
        <p className="body-lg max-w-[520px] lg:pb-3">{c.text}</p>
      </div>
      <motion.div style={reduced ? undefined : { scale, y }} className="mt-[clamp(28px,4vw,56px)]">
        <Demo {...c.demo} />
      </motion.div>
    </div>
  );
}

/** One incident, told with recordings of the real product being used. */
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
          Every recording above is the real product, running on a demo shop&rsquo;s traffic. <span className="text-snow">Yours looks the same on day one.</span>
        </p>
      </div>
    </section>
  );
}

