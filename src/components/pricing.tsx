"use client";

import "./pricing.css";

import { useState } from "react";
import { CONTACT_URL, EARLY_ACCESS_URL } from "@/lib/links";

type Plan = {
  name: string;
  forWho: string;
  monthly: number;
  yearly: number;
  /** Requests a month included, in millions. */
  included: number;
  /** The three things that differ between plans; everything else is on every plan. */
  points: string[];
  cta: string;
  featured?: boolean;
};

/**
 * Prices from the plan doc (docs/pricing/2026-12-01-pricing-and-billing-plan.md in the app repo):
 * one meter, requests kept; every feature and the whole team on every plan. Enterprise has no
 * public price, it is a contract.
 */
/** The spec rows every plan lists, in order. */
const SPEC = ["Requests", "Past the limit", "History", "Support"];

const PLANS: Plan[] = [
  {
    name: "Free",
    forWho: "For side projects",
    monthly: 0,
    yearly: 0,
    included: 1,
    points: ["1 million a month", "Paused, never billed", "7 days", "Community"],
    cta: "Get early access",
  },
  {
    name: "Team",
    forWho: "For most teams",
    monthly: 29,
    yearly: 24,
    included: 5,
    points: ["5 million a month", "$2 per million", "30 days", "Email, within 2 days"],
    cta: "Get early access",
    featured: true,
  },
  {
    name: "Business",
    forWho: "For busy apps",
    monthly: 149,
    yearly: 124,
    included: 25,
    points: ["25 million a month", "$1.50 per million", "90 days", "Priority, 99.9% uptime"],
    cta: "Get early access",
  },
];


/**
 * APPX C · Plans. Kept quiet on purpose: three columns on hairlines, Team tinted, and in each only
 * the name, the price, three plain lines and one button, with room around all of it. No symbols.
 * Extra-request prices and the rest live in the compare table below.
 */
export function Pricing() {
  const [yearly, setYearly] = useState(true);
  return (
    <div className="flex flex-col gap-[clamp(16px,2.6vh,28px)]">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div role="radiogroup" aria-label="Billing period" className="flex w-fit border border-rule bg-card text-[13.5px]">
          {[
            [false, "Monthly"],
            [true, "Yearly, 2 months free"],
          ].map(([v, label], i) => (
            <button
              key={String(v)}
              type="button"
              role="radio"
              aria-checked={yearly === v}
              onClick={() => setYearly(v as boolean)}
              className={`px-4 py-2 font-medium transition-colors ${i ? "border-l border-rule" : ""} ${yearly === v ? "bg-ink text-paper" : "text-muted hover:text-ink"}`}
            >
              {label as string}
            </button>
          ))}
        </div>
        <p className="text-[14px] text-muted">
          Need more, or a yearly contract? Enterprise is priced for your volume.{" "}
          <a href={CONTACT_URL} className="link text-ink">
            Talk to us
          </a>
        </p>
      </div>

      <div className="marks">
      <div className="border border-rule bg-card">
      <ul className="grid grid-cols-[minmax(0,1fr)] md:grid-cols-3">
        {PLANS.map((p, i) => {
          const price = yearly ? p.yearly : p.monthly;
          return (
            <li
              key={p.name}
              className={`flex flex-col px-[clamp(24px,2.4vw,36px)] py-[clamp(12px,1.6vh,32px)] ${i ? "border-t border-rule md:border-l md:border-t-0" : ""} ${p.featured ? "bg-paper-2" : ""}`}
            >
              <p className="flex items-baseline justify-between gap-3">
                <span className="text-[16px] font-medium">{p.name}</span>
                <span className="text-[13px] text-muted/80">{p.forWho}</span>
              </p>
              <p className="mt-[clamp(8px,1.3vh,22px)] flex items-baseline gap-2">
                <span className="text-[clamp(30px,4.4vh,44px)] font-normal leading-none tracking-[-0.03em] tabular-nums text-ink/85">${price}</span>
                <span className="text-[14px] text-muted">{price === 0 ? "forever" : yearly ? "a month, billed yearly" : "a month, billed monthly"}</span>
              </p>
              {/* the plan, set like a spec sheet: what you get, line by line */}
              <dl className="mt-[clamp(8px,1.3vh,22px)] flex flex-1 flex-col border-t border-rule/70 text-[14.5px]">
                {p.points.map((pt, j) => (
                  <div key={pt} className="flex items-baseline justify-between gap-4 border-b border-rule/70 py-[clamp(4px,0.75vh,11px)]">
                    <dt className="text-muted/80">{SPEC[j]}</dt>
                    <dd className={`text-right ${j === 0 ? "text-ink/80" : "text-ink/65"}`}>{pt}</dd>
                  </div>
                ))}
              </dl>
              <a href={EARLY_ACCESS_URL} className={`btn mt-[clamp(10px,1.5vh,28px)] w-full ${p.featured ? "btn-ink" : "btn-line"}`}>
                {p.cta}
              </a>
            </li>
          );
        })}
      </ul>
      {/* what every plan has, said once, inside the frame */}
      <p className="border-t border-rule px-[clamp(24px,2.4vw,36px)] py-[clamp(12px,1.9vh,18px)] text-[14px] text-muted">
        <span className="text-ink/75">Every plan includes</span> every feature, unlimited seats and projects, single sign-on, alerts and
        uptime checks.
      </p>
      </div>
      </div>

      <p className="text-[14px] text-muted [@media(max-height:920px)]:hidden">
        A request is one API call we keep with its details. Counts, charts and errors past your limit are always free.
      </p>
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
      ["Help", "Community", "Email", "Priority", "Named engineer"],
      ["Billing", "Free", "Card", "Card", "Invoice"],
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
      <table className="cmp w-full min-w-[640px] table-fixed text-[14px] leading-[1.4] sm:min-w-[720px] sm:text-[clamp(14px,1.85vh,16px)]">
        <thead>
          <tr className="border-b border-rule text-left">
            <th className="sticky left-0 z-10 w-[30%] bg-card px-5 py-[clamp(8px,1.5vh,16px)] font-mono text-[11.5px] font-medium uppercase tracking-[0.08em] text-muted">Plan</th>
            {["Free", "Team", "Business", "Enterprise"].map((n) => (
              <th key={n} className={`px-5 py-[clamp(8px,1.5vh,16px)] text-[clamp(15px,2.1vh,19px)] font-semibold ${n === "Team" ? "bg-paper-2" : ""}`}>
                {n}
              </th>
            ))}
          </tr>
        </thead>
        {ROWS.map((g) => (
          <tbody key={g.group}>
            {g.rows.map(([k, ...v], r) => (
              <tr key={k} className={r === 0 ? "border-t-2 border-rule" : "border-t border-rule/60"}>
                <td className="cmp-cell sticky left-0 z-10 min-w-[140px] bg-card px-4 sm:min-w-[170px] sm:px-5">
                  {r === 0 && <span className="mr-2.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-muted">{g.group}</span>}
                  {k}
                </td>
                {v.map((c, i) => (
                  <td key={i} className={`cmp-cell px-5 tabular-nums ${i === 1 ? "bg-paper-2" : ""} ${c === "✓" ? "font-medium text-green" : ""}`}>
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
