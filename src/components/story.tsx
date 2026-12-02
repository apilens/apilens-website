"use client";

import type { ReactNode } from "react";
import { type Cue, Demo, type Step } from "./demo";

type Chapter = {
  minute: string;
  title: ReactNode;
  text: string;
  demo: { name: string; label: string; url: string; cues: Cue[]; steps: Step[] };
};

const CHAPTERS: Chapter[] = [
  {
    minute: "Before the ticket",
    title: (
      <>
        The broken endpoint is <em>already</em> on screen.
      </>
    ),
    text: "Most teams hear about a failing endpoint from a customer. Here every endpoint sits on one page with its errors and its slowest responses, so the one that broke stands out before anyone writes in.",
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
    minute: "No query language",
    title: (
      <>
        Two clicks, and 113,000 requests are <em>out of the way.</em>
      </>
    ),
    text: "No grepping log files across six servers, no query to write at 3 a.m. Click the app, click the method, and every number and row on the page follows at once.",
    demo: {
      name: "live",
      label: "Recording of the Traffic page: clicking checkout-api and then POST narrows 140,695 requests to 27,526, and the totals, error rate and endpoint table follow at once",
      url: "app.apilens.ai/project/storefront/traffic",
      cues: [{ from: 2.2, to: 8.8, x: 0.05, y: 0.42, z: 1.35 }],
      steps: [
        { t: 0, text: "140,695 requests across three apps" },
        { t: 3, text: "Click checkout-api: 54,221 left" },
        { t: 6, text: "Click POST: 27,526 left, error rate up to 2.4%" },
        { t: 9.6, text: "Clear it, and everything is back" },
      ],
    },
  },
  {
    minute: "No reproducing it",
    title: (
      <>
        The line that raised, <em>not a guess.</em>
      </>
    ),
    text: "A 500 in your logs tells you that it failed. The request itself tells you why: the exception and its full stack trace, down to the table that was locked. The fix ships as v2.41.1 and the errors stop.",
    demo: {
      name: "fix",
      label: "Recording: the Response tab of the failed request shows psycopg.errors.QueryCanceled and its stack trace, raised while locking a row in the inventory table",
      url: "app.apilens.ai/project/storefront/explore?id=…",
      cues: [{ from: 4.2, to: 7.5, x: 0.95, y: 0.72, z: 1.5 }],
      steps: [
        { t: 0, text: "A failed checkout, Response tab" },
        { t: 1.6, text: "The exception, with its full stack trace" },
        { t: 4.3, text: "Raised while locking a row in the inventory table" },
      ],
    },
  },
];

function ChapterRow({ c, i }: { c: Chapter; i: number }) {
  return (
    <div>
      <div className="grid grid-cols-[minmax(0,1fr)] items-end gap-x-14 gap-y-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)]">
        <div>
          <p className="label flex items-center gap-3">
            <span className="text-indigo-light">{String(i + 1).padStart(2, "0")}</span>
            <span aria-hidden="true" className="h-px w-8 bg-night-line" />
            {c.minute}
          </p>
          <h3 className="head mt-5 text-[clamp(32px,4vw,64px)]">{c.title}</h3>
        </div>
        <p className="body-lg max-w-[520px] lg:pb-3">{c.text}</p>
      </div>
      <div className="mt-[clamp(28px,4vw,56px)]">
        <Demo {...c.demo} />
      </div>
    </div>
  );
}

/** The pains of a bad deploy, each answered by a recording of the real product. */
export function Story() {
  return (
    <section id="product" data-tone="night" aria-labelledby="story-h" className="night overflow-x-clip pb-[clamp(90px,12vw,190px)] pt-[clamp(70px,9vw,140px)]">
      <div className="wrap">
        <p className="label">The same bad deploy, three more ways</p>
        <h2 id="story-h" className="head mt-5 max-w-[1000px] text-[clamp(44px,6.4vw,104px)]">
          Your customers should not be your <em>monitoring.</em>
        </h2>
        <div className="mt-[clamp(56px,7vw,110px)] space-y-[clamp(80px,10vw,160px)]">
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

