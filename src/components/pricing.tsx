"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { CONTACT_URL, GITHUB_URL, SIGNUP_URL } from "@/lib/links";
import { Reveal } from "./reveal";

type Plan = {
  name: string;
  blurb: string;
  monthly: number | null;
  annual: number | null;
  unit: string;
  cta: { label: string; href: string };
  featured?: boolean;
  points: string[];
};

const PLANS: Plan[] = [
  {
    name: "Free",
    blurb: "For side projects and trying it out",
    monthly: 0,
    annual: 0,
    unit: "1M captured requests a month",
    cta: { label: "Start free", href: SIGNUP_URL },
    points: ["Unlimited metrics", "10k LLM calls", "7-day request history", "Every feature, no card"],
  },
  {
    name: "Team",
    blurb: "For a production API",
    monthly: 29,
    annual: 24,
    unit: "5M captured requests a month",
    cta: { label: "Start 14-day trial", href: SIGNUP_URL },
    featured: true,
    points: ["Unlimited metrics", "100k LLM calls", "30-day request history", "$2 per extra million, with a budget you set"],
  },
  {
    name: "Business",
    blurb: "For APIs customers depend on",
    monthly: 149,
    annual: 124,
    unit: "25M captured requests a month",
    cta: { label: "Start 14-day trial", href: SIGNUP_URL },
    points: ["Unlimited metrics", "1M LLM calls", "90-day request history", "Priority support and 99.9% SLA"],
  },
];

export function Pricing() {
  const [annual, setAnnual] = useState(true);

  return (
    <section id="pricing" aria-labelledby="pricing-h" className="mx-auto max-w-[1180px] px-6 py-28">
      <Reveal className="flex flex-wrap items-end justify-between gap-8">
        <div>
          <p className="eyebrow">Pricing</p>
          <h2 id="pricing-h" className="display mt-4 max-w-[640px] text-[clamp(36px,5vw,64px)]">
            Pay for the requests you keep.
          </h2>
          <p className="lede mt-5 max-w-[560px]">
            Metrics are unlimited on every plan. You pay for requests stored with their detail, so sampling lowers your bill
            without blurring your dashboards. Seats, projects and SSO are never extra.
          </p>
        </div>
        <div role="group" aria-label="Billing period" className="relative flex rounded-full border border-line-2 p-1 text-[13px]">
          {[
            ["Monthly", false],
            ["Annual · save 17%", true],
          ].map(([label, val]) => (
            <button
              key={label as string}
              aria-pressed={annual === val}
              onClick={() => setAnnual(val as boolean)}
              className={`relative rounded-full px-4 py-1.5 transition-colors ${annual === val ? "text-bg" : "text-ink-2 hover:text-ink"}`}
            >
              {annual === val ? (
                <motion.span layoutId="period" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
              ) : null}
              <span className="relative">{label as string}</span>
            </button>
          ))}
        </div>
      </Reveal>

      <div className="mt-14 grid grid-cols-3 gap-4 max-lg:grid-cols-1">
        {PLANS.map((p, i) => {
          const price = annual ? p.annual : p.monthly;
          return (
            <Reveal key={p.name} delay={i * 0.08}>
              <article
                className={`relative flex h-full flex-col rounded-[22px] border p-7 ${
                  p.featured ? "border-lens/40 bg-[linear-gradient(180deg,rgba(94,234,212,0.07),rgba(8,11,16,0.6)_45%)]" : "border-line bg-bg-1"
                }`}
              >
                {p.featured ? (
                  <span className="absolute -top-px left-8 right-8 h-px bg-gradient-to-r from-transparent via-lens to-transparent" aria-hidden="true" />
                ) : null}
                <h3 className="text-[18px] font-medium">{p.name}</h3>
                <p className="mt-1 text-[14px] text-ink-3">{p.blurb}</p>
                <div className="mt-7 flex items-baseline gap-1.5">
                  <motion.span key={`${p.name}-${price}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="text-[44px] font-semibold tracking-[-0.04em]">
                    ${price}
                  </motion.span>
                  <span className="text-[14px] text-ink-3">/ month{annual && price ? ", billed yearly" : ""}</span>
                </div>
                <p className="mt-2 font-mono text-[12px] text-lens">{p.unit}</p>
                <ul className="mt-7 flex-1 space-y-3 text-[14px] text-ink-2">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex gap-3">
                      <svg width="16" height="16" viewBox="0 0 16 16" className="mt-0.5 shrink-0 text-lens" aria-hidden="true">
                        <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {pt}
                    </li>
                  ))}
                </ul>
                <a href={p.cta.href} className={`btn mt-8 w-full justify-center ${p.featured ? "btn-primary" : "btn-ghost"}`}>
                  {p.cta.label}
                </a>
              </article>
            </Reveal>
          );
        })}
      </div>

      <Reveal delay={0.1} className="mt-4 grid grid-cols-2 gap-4 max-md:grid-cols-1">
        <div className="flex items-center justify-between gap-6 rounded-[22px] border border-line bg-bg-1 p-7">
          <div>
            <h3 className="text-[18px] font-medium">Enterprise</h3>
            <p className="mt-1 text-[14px] text-ink-3">Committed volume, up to a year of history, dedicated or self-hosted with support, invoicing.</p>
          </div>
          <a href={CONTACT_URL} className="btn btn-ghost shrink-0">
            Talk to us
          </a>
        </div>
        <div className="flex items-center justify-between gap-6 rounded-[22px] border border-line bg-bg-1 p-7">
          <div>
            <h3 className="text-[18px] font-medium">Self-hosted</h3>
            <p className="mt-1 text-[14px] text-ink-3">Free forever under MIT. Every feature, unlimited volume, on your own servers.</p>
          </div>
          <a href={GITHUB_URL} className="btn btn-ghost shrink-0">
            Get the code
          </a>
        </div>
      </Reveal>
    </section>
  );
}
