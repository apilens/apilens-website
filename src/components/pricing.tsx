"use client";

import { useState } from "react";
import { CONTACT_URL, GITHUB_URL, SIGNUP_URL } from "@/lib/links";

type Plan = {
  name: string;
  for: string;
  monthly: number | null;
  annual: number | null;
  cta: { label: string; href: string };
  cells: string[];
};

const ROWS = ["Captured requests a month", "LLM calls a month", "Request history", "Beyond the allowance", "Support"];

const PLANS: Plan[] = [
  {
    name: "Free",
    for: "Side projects, and finding out if you like it",
    monthly: 0,
    annual: 0,
    cta: { label: "Start free", href: SIGNUP_URL },
    cells: ["1 million", "10,000", "7 days", "Capture pauses, metrics continue", "Community"],
  },
  {
    name: "Team",
    for: "An API in production",
    monthly: 29,
    annual: 24,
    cta: { label: "Try 14 days free", href: SIGNUP_URL },
    cells: ["5 million", "100,000", "30 days", "$2 per million, up to a budget you set", "Email, within 2 business days"],
  },
  {
    name: "Business",
    for: "An API your customers depend on",
    monthly: 149,
    annual: 124,
    cta: { label: "Try 14 days free", href: SIGNUP_URL },
    cells: ["25 million", "1 million", "90 days", "$1.50 per million, up to a budget you set", "Priority, within 1 business day, 99.9% SLA"],
  },
  {
    name: "Enterprise",
    for: "Committed volume, dedicated or self-hosted with support",
    monthly: null,
    annual: null,
    cta: { label: "Talk to us", href: CONTACT_URL },
    cells: ["Committed", "Committed", "Up to 1 year", "Contract rate", "Named contact, onboarding, contract SLA"],
  },
];

function Price({ plan, annual }: { plan: Plan; annual: boolean }) {
  const value = annual ? plan.annual : plan.monthly;
  if (value === null)
    return (
      <span className="block">
        <span className="head block text-[56px] leading-none">Custom</span>
        <span className="mt-2 block text-[14px] text-slate">yearly contract</span>
      </span>
    );
  return (
    <span className="block">
      <span className="head block text-[56px] leading-none tabular-nums">${value}</span>
      <span className="mt-2 block text-[14px] text-slate">{value > 0 ? `a month${annual ? ", billed yearly" : ""}` : "for good"}</span>
    </span>
  );
}

/** The prices as a table you can read across, not four boxes to compare by eye. */
export function Pricing() {
  const [annual, setAnnual] = useState(true);

  return (
    <section id="pricing" aria-labelledby="pricing-h" className="wrap py-[clamp(80px,11vw,170px)]">
      <div className="flex flex-wrap items-end justify-between gap-8">
        <div>
          <p className="label">Pricing</p>
          <h2 id="pricing-h" className="head mt-5 max-w-[820px] text-[clamp(40px,5.4vw,84px)]">
            No per-seat bill. No per-host bill. No <em>surprise</em> bill.
          </h2>
          <p className="body-lg mt-6 max-w-[600px]">
            You pay for one thing: requests stored with their full detail. Metrics are unlimited on every plan, so sampling lowers the
            bill without blurring a single chart, and seats, projects and single sign-on are never extra.
          </p>
        </div>
        <div role="group" aria-label="Billing period" className="flex gap-6 text-[15px]">
          {(
            [
              ["Monthly", false],
              ["Yearly, two months free", true],
            ] as const
          ).map(([label, value]) => (
            <button
              key={label}
              type="button"
              aria-pressed={annual === value}
              onClick={() => setAnnual(value)}
              className={`border-b pb-1.5 transition-colors ${annual === value ? "border-ink text-ink" : "border-transparent text-slate hover:text-ink"}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Wide screens: one table. */}
      <div className="mt-16 hidden lg:block">
        <table className="w-full table-fixed border-collapse text-left">
          <thead>
            <tr className="border-t border-ink align-top">
              <th className="w-[19%]" />
              {PLANS.map((p) => (
                <th key={p.name} scope="col" className="pb-8 pr-6 pt-7 font-normal">
                  <span className="block text-[15px] font-medium">{p.name}</span>
                  <span className="mt-1 block min-h-[2.8em] text-[14px] leading-[1.4] text-slate">{p.for}</span>
                  <span className="mt-5 block">
                    <Price plan={p} annual={annual} />
                  </span>
                  <a href={p.cta.href} className={`btn mt-6 !h-11 !px-5 !text-[15px] ${p.name === "Team" ? "btn-ink" : "btn-line"}`}>
                    {p.cta.label}
                  </a>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="text-[15px]">
            {ROWS.map((row, i) => (
              <tr key={row} className="border-t border-mist align-top">
                <th scope="row" className="py-5 pr-6 font-normal text-slate">
                  {row}
                </th>
                {PLANS.map((p) => (
                  <td key={p.name} className="py-5 pr-6">
                    {p.cells[i]}
                  </td>
                ))}
              </tr>
            ))}
            <tr className="border-y border-mist">
              <th scope="row" className="py-5 pr-6 font-normal text-slate">
                On every plan
              </th>
              <td colSpan={4} className="py-5">
                Unlimited metrics, seats, projects and apps · every feature · SSO and audit log · errors are never sampled
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Narrow screens: the same table, one plan at a time. */}
      <div className="mt-12 lg:hidden">
        {PLANS.map((p) => (
          <div key={p.name} className="border-t border-ink py-8">
            <h3 className="text-[16px] font-medium">{p.name}</h3>
            <p className="mt-1 text-[15px] text-slate">{p.for}</p>
            <div className="mt-5">
              <Price plan={p} annual={annual} />
            </div>
            <dl className="mt-6 text-[15px]">
              {ROWS.map((row, i) => (
                <div key={row} className="flex justify-between gap-6 border-t border-mist py-3">
                  <dt className="text-slate">{row}</dt>
                  <dd className="m-0 max-w-[55%] text-right">{p.cells[i]}</dd>
                </div>
              ))}
            </dl>
            <a href={p.cta.href} className={`btn mt-6 w-full justify-center ${p.name === "Team" ? "btn-ink" : "btn-line"}`}>
              {p.cta.label}
            </a>
          </div>
        ))}
        <p className="border-t border-mist pt-5 text-[15px] text-slate">
          On every plan: unlimited metrics, seats, projects and apps, every feature, SSO and audit log. Errors are never sampled.
        </p>
      </div>

      <p className="mt-10 max-w-[720px] text-[16px] text-slate">
        Prefer to run it yourself? Self-hosted APILens is free and MIT licensed, with every feature and no usage limits.{" "}
        <a href={GITHUB_URL} className="link font-medium text-ink">
          Get it on GitHub →
        </a>
      </p>
    </section>
  );
}
