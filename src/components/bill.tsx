"use client";

import { useState } from "react";

type Plan = { name: string; price: number | null; tag: string; requests: string; llm: string; over: [string, string] };

/** Yearly prices per month (two months free), from the pricing plan. */
const PLANS: Plan[] = [
  { name: "Free", price: 0, tag: "$0", requests: "1M", llm: "10,000", over: ["Over 1M:", "capture pauses"] },
  { name: "Team", price: 24, tag: "$24", requests: "5M", llm: "100,000", over: ["Over 5M: $2 / M, capped at", "your budget"] },
  { name: "Business", price: 124, tag: "$124", requests: "25M", llm: "1M", over: ["Over 25M: $1.50 / M, capped at", "your budget"] },
  { name: "Enterprise / self-host", price: null, tag: "talk", requests: "committed", llm: "committed", over: ["Over commitment:", "contract rate"] },
];

const DASHES = "--------------------------------------";

/** APPX C · The bill: pick a plan, read it like a receipt. */
export function Bill() {
  const [pick, setPick] = useState(1);
  const p = PLANS[pick];
  const total = p.price === null ? "contract" : `$${p.price.toFixed(2)}`;
  const lines: [string, string][] = [
    [`Captured requests  ${p.requests}`, total],
    [`LLM calls  ${p.llm}`, "incl."],
    ["Metrics", "unlimited"],
    ["Seats", "$0.00"],
    ["Features", "all of them"],
    ["SSO", "$0.00"],
    p.over,
  ];
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-12 md:grid-cols-[minmax(0,320px)_minmax(0,420px)]">
      <div className="flex flex-col gap-2.5">
        <p id="plan-h" className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-muted">
          Plan
        </p>
        <div role="radiogroup" aria-labelledby="plan-h" className="flex flex-col gap-2.5">
          {PLANS.map((pl, i) => (
            <button
              key={pl.name}
              type="button"
              role="radio"
              aria-checked={i === pick}
              onClick={() => setPick(i)}
              className={`flex items-center justify-between rounded-[2px] border border-ink px-3.5 py-3 text-left text-[15px] font-medium transition-colors ${
                i === pick ? "bg-ink text-white" : "bg-card hover:bg-paper-2"
              }`}
            >
              {pl.name}
              <span className={`font-mono text-[15px] font-normal ${i === pick ? "text-white" : "text-muted"}`}>{pl.tag}</span>
            </button>
          ))}
        </div>
        <p className="font-mono text-[12px] text-muted">per month, billed yearly</p>
      </div>

      <div className="flex flex-col gap-2 border border-dashed border-rule bg-card p-7 font-mono text-[14px]">
        <p className="text-center text-[13px] font-medium">APILENS · {p.name.toUpperCase()} · YEARLY</p>
        <p aria-hidden="true" className="overflow-hidden whitespace-nowrap text-[13px] text-muted">
          {DASHES}
        </p>
        <dl className="flex flex-col gap-2">
          {lines.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4">
              <dt>{k}</dt>
              <dd className="text-right text-muted">{v}</dd>
            </div>
          ))}
        </dl>
        <p aria-hidden="true" className="overflow-hidden whitespace-nowrap text-[13px] text-muted">
          {DASHES}
        </p>
        <div className="flex justify-between text-[16px] font-medium">
          <span>TOTAL</span>
          <span>{total}</span>
        </div>
        <p className="text-center text-[12px] text-green">no surprise lines. ever.</p>
      </div>
    </div>
  );
}
