"use client";

import { motion, useReducedMotion } from "motion/react";

const ROWS: { name: string; text: string; sample: string }[] = [
  { name: "Requests", text: "“It works for me” ends here: the method, path, status, latency, headers and bodies of the exact call that failed.", sample: "1,284,907 today" },
  { name: "Any field", text: "Find the one order a customer is asking about. Search any JSON field you received or returned, with no schema to declare.", sample: "body.order.total:>500" },
  { name: "Traces", text: "See which of 41 queries made the page slow. Every SQL query, cache read and outbound call, timed and drawn in order.", sample: "14 spans · 2,841 ms" },
  { name: "Errors", text: "212 identical failures become one issue, with the stack trace and the request that raised it. Errors are never sampled.", sample: "QueryCanceled × 212" },
  { name: "Consumers", text: "Know which customer is having a bad day before they tell you: who calls, how often, and how fast you answer each of them.", sample: "Acme Mobile · 4.1% 5xx" },
  { name: "Runtime", text: "Catch the instance that is about to run out of memory. CPU and memory for each one, next to the traffic it served.", sample: "checkout-7f9c · 81% cpu" },
  { name: "Deploys", text: "Stop asking what changed. Each release is marked on every chart, so a regression points at the version that caused it.", sample: "v2.41.0 → v2.41.1" },
  { name: "Alerts", text: "Hear it from Slack, not from support. Rules on error rate, latency and uptime, sent to Slack, email or your own webhook.", sample: "p95 > 800 ms for 5 min" },
  { name: "Redaction", text: "Card numbers never reach us. Secrets and personal data are masked inside the SDK, before anything leaves your server.", sample: "card_number: [redacted]" },
  { name: "OpenTelemetry", text: "No rewrite to switch. Already emitting OTLP? Point the exporter here and keep your instrumentation.", sample: "/otlp/v1/traces" },
];

/** What the product answers, set as a ledger rather than a wall of boxes. */
export function Ledger() {
  const reduced = useReducedMotion();
  return (
    <section aria-labelledby="ledger-h" className="wrap grid gap-x-16 gap-y-10 py-[clamp(80px,11vw,170px)] lg:grid-cols-[0.8fr_1.2fr]">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <p className="label">What you stop guessing</p>
        <h2 id="ledger-h" className="head mt-5 text-[clamp(40px,5.4vw,84px)]">
          Ten questions you can <em>finally</em> answer.
        </h2>
        <p className="body-lg mt-6 max-w-[440px]">
          Other tools sell these one tier at a time. Here all ten are switched on for every plan, including the free one and the one you host yourself.
        </p>
      </div>
      <ol className="border-t border-ink">
        {ROWS.map((r, i) => (
          <motion.li
            key={r.name}
            initial={reduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="group grid grid-cols-[2.6rem_1fr] gap-x-3 border-b border-mist py-6 transition-colors hover:border-ink sm:grid-cols-[3.4rem_1fr_auto] sm:items-baseline sm:py-7"
          >
            <span className="label pt-2 tabular-nums sm:pt-0">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <h3 className="head text-[clamp(26px,2.6vw,38px)] leading-[1.05] transition-colors group-hover:text-indigo-ink">{r.name}</h3>
              <p className="mt-2 max-w-[520px] text-[16px] leading-[1.5] text-slate">{r.text}</p>
            </div>
            <span className="col-start-2 mt-3 font-mono text-[13px] text-ink sm:col-start-3 sm:mt-0 sm:text-right">{r.sample}</span>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
