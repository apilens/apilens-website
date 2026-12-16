"use client";

import { useState } from "react";
import { CONTACT_URL, EARLY_ACCESS_URL } from "@/lib/links";

type Plan = {
  name: string;
  forWho: string;
  monthly: number | null;
  yearly: number | null;
  requests: string;
  includes: string[];
  cta: string;
  href: string;
  featured?: boolean;
};

/** From the pricing plan: one meter (captured requests), every feature on every plan, no seats. */
const PLANS: Plan[] = [
  {
    name: "Free",
    forWho: "For side projects and trying it out.",
    monthly: 0,
    yearly: 0,
    requests: "1M requests / month",
    includes: ["7 days of request history", "Every feature, unlimited seats", "Hit the limit? We pause, never charge", "Community support"],
    cta: "Get early access",
    href: EARLY_ACCESS_URL,
  },
  {
    name: "Team",
    forWho: "For a team with real users.",
    monthly: 29,
    yearly: 24,
    requests: "5M requests / month",
    includes: ["30 days of request history", "$2 per extra million, capped at your budget", "Usage alerts at 50, 80 and 100%", "Email support"],
    cta: "Get early access",
    href: EARLY_ACCESS_URL,
    featured: true,
  },
  {
    name: "Business",
    forWho: "For several busy teams.",
    monthly: 149,
    yearly: 124,
    requests: "25M requests / month",
    includes: ["90 days of request history", "$1.50 per extra million, capped at your budget", "3 extra-busy days a month, free", "Priority support"],
    cta: "Get early access",
    href: EARLY_ACCESS_URL,
  },
  {
    name: "Enterprise",
    forWho: "For large companies.",
    monthly: null,
    yearly: null,
    requests: "Your yearly volume",
    includes: ["Up to 1 year of history", "Annual contract and invoicing", "Security review and data agreement", "A named engineer"],
    cta: "Talk to us",
    href: CONTACT_URL,
  },
];

const INCLUDED = ["Every feature", "Unlimited seats", "Every request counted", "Your app is never blocked"];

/** APPX C · Plans, with a monthly / yearly switch. Drawn like the compare table below it: one ruled
 *  frame, a column per plan with its rows lined up across plans, and Team on the tinted column. */
export function Pricing() {
  const [yearly, setYearly] = useState(true);
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
      <div role="radiogroup" aria-label="Billing period" className="flex w-fit items-center gap-1 rounded-full border border-rule bg-card p-1 text-[13px]">
        {[
          [false, "Monthly"],
          [true, "Yearly · 2 months free"],
        ].map(([v, label]) => (
          <button
            key={String(v)}
            type="button"
            role="radio"
            aria-checked={yearly === v}
            onClick={() => setYearly(v as boolean)}
            className={`rounded-full px-3.5 py-1.5 font-medium transition-colors ${yearly === v ? "bg-ink text-paper" : "text-muted hover:text-ink"}`}
          >
            {label as string}
          </button>
        ))}
      </div>
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px]">
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-muted">Every plan</span>
          {INCLUDED.map((t) => (
            <span key={t} className="flex items-center gap-1.5">
              <span aria-hidden="true" className="font-medium text-green">✓</span>
              {t}
            </span>
          ))}
        </p>
      </div>

      <div className="marks relative isolate">
      <div aria-hidden="true" className="prism -right-6 -top-28 hidden xl:block" />
      <div className="overflow-hidden rounded-[2px] border border-rule bg-rule">
        <ul className="grid grid-cols-[minmax(0,1fr)] gap-px sm:grid-cols-2 xl:grid-cols-4">
          {PLANS.map((p) => {
            const price = yearly ? p.yearly : p.monthly;
            return (
              <li key={p.name} className={`row-span-8 grid grid-rows-subgrid ${p.featured ? "bg-paper-2" : "bg-card"}`}>
                <div className="flex flex-col gap-1 px-5 pt-3.5">
                  <p className="flex items-baseline justify-between gap-2 text-[15px] font-semibold">
                    {p.name}
                    {p.featured && <span className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-muted">Most teams</span>}
                  </p>
                  <p className="text-[13px] leading-[1.45] text-muted">{p.forWho}</p>
                </div>
                <div className="flex flex-col gap-1 px-5 pt-2 pb-3">
                  <p className="flex items-baseline gap-1.5">
                    <span className="serif text-[32px] leading-none tabular-nums">{price === null ? "Custom" : `$${price}`}</span>
                    {price !== null && price > 0 && <span className="text-[13px] text-muted">/ month</span>}
                  </p>
                  <p className="text-[12px] text-muted">
                    {price === null ? "Annual contract" : price === 0 ? "Free forever" : yearly ? `Billed yearly · $${p.monthly} monthly` : `Billed monthly · $${p.yearly} yearly`}
                  </p>
                </div>
                <p className="border-t border-rule/60 px-5 py-2 font-mono text-[12.5px] font-medium">{p.requests}</p>
                {/* Each line is its own row of the shared grid, so the rules run straight across plans. */}
                {p.includes.map((i) => (
                  <p key={i} className="flex gap-2 border-t border-rule/60 px-5 py-[6px] text-[13px] leading-[1.4]">
                    <span aria-hidden="true" className="font-medium text-green">✓</span>
                    {i}
                  </p>
                ))}
                <div className="border-t border-rule/60 px-5 pt-3 pb-3.5">
                  <a href={p.href} className={`btn w-full ${p.featured ? "btn-ink" : "btn-line"}`}>
                    {p.cta}
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
      </div>
    </div>
  );
}

const ROWS: { group: string; rows: [string, string, string, string, string][] }[] = [
  {
    group: "Usage",
    rows: [
      ["Requests / month", "1M", "5M", "25M", "Yearly plan"],
      ["Extra requests", "Pauses, no charge", "$2 / million", "$1.50 / million", "Agreed rate"],
      ["How long we keep your data", "7 days", "30 days", "90 days", "Up to 1 year"],
      ["Seats, projects and apps", "Unlimited", "Unlimited", "Unlimited", "Unlimited"],
    ],
  },
  {
    group: "Product",
    rows: [
      ["Full details of every request", "✓", "✓", "✓", "✓"],
      ["Errors, logs and every step of a request", "✓", "✓", "✓", "✓"],
      ["Replays of what users saw", "✓", "✓", "✓", "✓"],
      ["Alerts and uptime checks", "✓", "✓", "✓", "✓"],
      ["OpenTelemetry traces and logs", "✓", "✓", "✓", "✓"],
    ],
  },
  {
    group: "Security",
    rows: [
      ["Private data hidden in your app", "✓", "✓", "✓", "✓"],
      ["Team roles", "✓", "✓", "✓", "✓"],
      ["Single sign-on", "✓", "✓", "✓", "✓"],
      ["Audit log", "✓", "✓", "✓", "✓"],
    ],
  },
  {
    group: "Support",
    rows: [
      ["Support and billing", "Community", "Email · card", "Priority · card", "Named engineer · invoice"],
    ],
  },
];

/** APPX C · The same four plans, line by line. */
export function ComparePlans() {
  return (
    <div className="flex flex-col gap-2">
    <p className="font-mono text-[11px] text-muted md:hidden">Swipe the table to compare plans →</p>
    <div className="marks">
    <div className="overflow-x-auto rounded-[2px] border border-rule bg-card">
      <table className="w-full min-w-[640px] text-[12.5px] sm:min-w-[720px] sm:text-[13px]">
        <thead>
          <tr className="border-b border-rule text-left">
            <th className="sticky left-0 z-10 w-[34%] bg-card px-5 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-muted">Plan</th>
            {["Free", "Team", "Business", "Enterprise"].map((n) => (
              <th key={n} className={`px-4 py-3 text-[14px] font-semibold ${n === "Team" ? "bg-paper-2" : ""}`}>
                {n}
              </th>
            ))}
          </tr>
        </thead>
        {ROWS.map((g) => (
          <tbody key={g.group}>
            {g.rows.map(([k, ...v], r) => (
              <tr key={k} className={r === 0 ? "border-t-2 border-rule" : "border-t border-rule/60"}>
                <td className="sticky left-0 z-10 min-w-[140px] bg-card px-4 py-[5px] sm:min-w-[170px] sm:px-5">
                  {r === 0 && <span className="mr-2 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-muted">{g.group}</span>}
                  {k}
                </td>
                {v.map((c, i) => (
                  <td key={i} className={`px-4 py-[5px] tabular-nums ${i === 1 ? "bg-paper-2" : ""} ${c === "✓" ? "font-medium text-green" : ""}`}>
                    {c === "✓" ? <span aria-label="Included">✓</span> : c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </div>
    </div>
    </div>
  );
}
