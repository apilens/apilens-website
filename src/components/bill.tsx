"use client";

import { useState } from "react";
import { CONTACT_URL, SIGNUP_URL } from "@/lib/links";

type Plan = {
  name: string;
  monthly: number | null;
  annual: number | null;
  requests: string;
  llm: string;
  history: string;
  over: string;
  cta: [string, string];
};

const PLANS: Plan[] = [
  { name: "Free", monthly: 0, annual: 0, requests: "1M", llm: "10,000", history: "7 days", over: "capture pauses", cta: ["Start free", SIGNUP_URL] },
  { name: "Team", monthly: 29, annual: 24, requests: "5M", llm: "100,000", history: "30 days", over: "$2 / M, capped at your budget", cta: ["Try 14 days free", SIGNUP_URL] },
  { name: "Business", monthly: 149, annual: 124, requests: "25M", llm: "1M", history: "90 days", over: "$1.50 / M, capped at your budget", cta: ["Try 14 days free", SIGNUP_URL] },
  { name: "Enterprise", monthly: null, annual: null, requests: "committed", llm: "committed", history: "up to 1 year", over: "contract rate", cta: ["Talk to us", CONTACT_URL] },
];

const money = (n: number) => `$${n.toFixed(2)}`;

/** Pricing as a receipt: one meter, and the lines other tools charge for at $0. */
export function Bill() {
  const [pick, setPick] = useState(1);
  const [annual, setAnnual] = useState(true);
  const p = PLANS[pick];
  const price = annual ? p.annual : p.monthly;
  const lines: [string, string][] = [
    [`Captured requests  ${p.requests}`, price === null ? "contract" : money(price)],
    [`LLM calls  ${p.llm}`, "incl."],
    ["Request history", p.history],
    ["Metrics", "unlimited"],
    ["Seats", "$0.00"],
    ["Features", "all of them"],
    ["SSO", "$0.00"],
    ["Over the allowance", p.over],
  ];
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-8 md:grid-cols-[minmax(0,300px)_minmax(0,440px)] md:gap-12">
      <div>
        <div role="radiogroup" aria-label="Plan" className="grid gap-2">
          {PLANS.map((pl, i) => {
            const v = annual ? pl.annual : pl.monthly;
            return (
              <button
                key={pl.name}
                type="button"
                role="radio"
                aria-checked={i === pick}
                onClick={() => setPick(i)}
                className={`flex items-center justify-between rounded-[2px] border border-ink px-4 py-3 text-left text-[15px] font-medium transition-colors ${
                  i === pick ? "bg-ink text-paper" : "bg-card hover:bg-paper-2"
                }`}
              >
                {pl.name}
                <span className={`font-mono text-[14px] font-normal ${i === pick ? "text-night-muted" : "text-muted"}`}>{v === null ? "talk" : `$${v}`}</span>
              </button>
            );
          })}
        </div>
        <div className="mt-4 flex gap-1 font-mono text-[12px]" role="group" aria-label="Billing">
          {[
            [false, "monthly"],
            [true, "yearly · 2 months free"],
          ].map(([v, l]) => (
            <button
              key={String(l)}
              type="button"
              aria-pressed={annual === v}
              onClick={() => setAnnual(v as boolean)}
              className={`border-b px-1 pb-1 ${annual === v ? "border-ink text-ink" : "border-transparent text-muted hover:text-ink"}`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-card px-6 py-7 font-mono text-[13px] leading-[1.9] shadow-[0_1px_0_var(--rule),0_18px_40px_-24px_rgba(22,20,15,0.35)]">
        <p className="text-center font-medium">APILENS · {p.name.toUpperCase()} · {annual ? "YEARLY" : "MONTHLY"}</p>
        <p aria-hidden="true" className="overflow-hidden whitespace-nowrap text-muted">
          ----------------------------------------------------
        </p>
        <dl>
          {lines.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4">
              <dt>{k}</dt>
              <dd className="text-right text-muted">{v}</dd>
            </div>
          ))}
        </dl>
        <p aria-hidden="true" className="overflow-hidden whitespace-nowrap text-muted">
          ----------------------------------------------------
        </p>
        <div className="flex justify-between text-[16px] font-medium">
          <span>TOTAL{price ? (annual ? " / MO, BILLED YEARLY" : " / MO") : ""}</span>
          <span>{price === null ? "contract" : money(price)}</span>
        </div>
        <p className="mt-2 text-center text-[12px] text-green">no surprise lines. ever.</p>
        <a href={p.cta[1]} className={`btn mt-5 w-full ${pick === 1 ? "btn-ink" : "btn-line"}`}>
          {p.cta[0]}
        </a>
      </div>
    </div>
  );
}
