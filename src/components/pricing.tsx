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
    forWho: "For side projects and trying it on one service.",
    monthly: 0,
    yearly: 0,
    requests: "1M requests / month",
    includes: ["7 days of request history", "Every feature, unlimited seats", "Hard cap: capture pauses, no bill", "Community support"],
    cta: "Get early access",
    href: EARLY_ACCESS_URL,
  },
  {
    name: "Team",
    forWho: "For a product team running in production.",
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
    forWho: "For several teams and busy APIs.",
    monthly: 149,
    yearly: 124,
    requests: "25M requests / month",
    includes: ["90 days of request history", "$1.50 per extra million, capped at your budget", "Three burst days a month forgiven", "Priority support"],
    cta: "Get early access",
    href: EARLY_ACCESS_URL,
  },
  {
    name: "Enterprise",
    forWho: "For committed volume and procurement.",
    monthly: null,
    yearly: null,
    requests: "Committed volume",
    includes: ["Up to 1 year of request history", "Annual contract and invoicing", "Security review and DPA", "A named engineer"],
    cta: "Talk to us",
    href: CONTACT_URL,
  },
];

const Check = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" className="mt-[3px] shrink-0 fill-green">
    <path d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z" />
  </svg>
);

/** APPX C · Plans, with a monthly / yearly switch. */
export function Pricing() {
  const [yearly, setYearly] = useState(true);
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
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
        <p className="flex flex-wrap gap-x-5 gap-y-1 text-[13px] text-muted">
          {["Every feature on every plan", "Unlimited seats", "Unsampled metrics", "No 429s at your cap"].map((t) => (
            <span key={t} className="flex items-start gap-1.5">
              <Check />
              {t}
            </span>
          ))}
        </p>
      </div>

      <ul className="grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {PLANS.map((p) => {
          const price = yearly ? p.yearly : p.monthly;
          return (
            <li
              key={p.name}
              className={`relative flex flex-col gap-3 rounded-[10px] bg-card p-[18px] ${
                p.featured ? "border-[1.5px] border-ink shadow-[0_24px_48px_-28px_rgba(22,20,15,0.45)]" : "border border-rule"
              }`}
            >
              <div className="flex flex-col gap-1.5">
                <p className="flex items-center justify-between text-[17px] font-semibold">
                  {p.name}
                  {p.featured && <span className="rounded-full bg-ink px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-paper">Most teams</span>}
                </p>
                <p className="text-[13px] leading-[1.45] text-muted">{p.forWho}</p>
              </div>
              <div className="flex flex-col gap-1">
                <p className="flex items-baseline gap-1.5">
                  <span className="serif text-[38px] leading-none tabular-nums">{price === null ? "Custom" : `$${price}`}</span>
                  {price !== null && price > 0 && <span className="text-[13px] text-muted">/ month</span>}
                </p>
                <p className="min-h-[18px] text-[12px] text-muted">
                  {price === null ? "Annual contract" : price === 0 ? "Free forever" : yearly ? `Billed yearly · $${p.monthly} monthly` : `Billed monthly · $${p.yearly} yearly`}
                </p>
              </div>
              <p className="rounded-[6px] bg-paper-2 px-3 py-2 font-mono text-[13px] font-medium">{p.requests}</p>
              <ul className="flex flex-col gap-2 text-[13.5px] leading-[1.4]">
                {p.includes.map((i) => (
                  <li key={i} className="flex gap-2">
                    <Check />
                    {i}
                  </li>
                ))}
              </ul>
              <a href={p.href} className={`btn mt-auto w-full ${p.featured ? "btn-ink" : "btn-line"}`}>
                {p.cta}
              </a>
            </li>
          );
        })}
      </ul>

    </div>
  );
}

const ROWS: { group: string; rows: [string, string, string, string, string][] }[] = [
  {
    group: "Usage",
    rows: [
      ["Captured requests / month", "1M", "5M", "25M", "Committed"],
      ["Extra requests", "Capture pauses", "$2 / million", "$1.50 / million", "Contract rate"],
      ["Request, log and span history", "7 days", "30 days", "90 days", "Up to 1 year"],
      ["Seats, projects and apps", "Unlimited", "Unlimited", "Unlimited", "Unlimited"],
    ],
  },
  {
    group: "Product",
    rows: [
      ["Requests with full bodies", "✓", "✓", "✓", "✓"],
      ["Traces, logs and errors", "✓", "✓", "✓", "✓"],
      ["Session replay", "✓", "✓", "✓", "✓"],
      ["Incidents, alerts and uptime checks", "✓", "✓", "✓", "✓"],
      ["OpenTelemetry traces and logs", "✓", "✓", "✓", "✓"],
    ],
  },
  {
    group: "Security",
    rows: [
      ["Redaction in the SDK", "✓", "✓", "✓", "✓"],
      ["Roles per project", "✓", "✓", "✓", "✓"],
      ["Single sign-on (OIDC)", "✓", "✓", "✓", "✓"],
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
    <div className="overflow-x-auto rounded-[10px] border border-rule bg-card">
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
  );
}
