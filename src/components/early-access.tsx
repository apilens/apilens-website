"use client";

import { useState } from "react";

/**
 * Early access by email: no sign-up yet. Three fields, one button; the button opens a short,
 * pre-written email to hello@apilens.ai in the visitor's mail app.
 */

const TO = "hello@apilens.ai";
const SIZES = ["1–10", "11–50", "51–200", "201–1,000", "1,000+"];

const field =
  "h-12 w-full rounded-[8px] border border-rule bg-card px-3.5 text-[15px] outline-none transition-colors placeholder:text-muted/70 focus:border-ink";

export function EarlyAccess() {
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [size, setSize] = useState(SIZES[1]);
  const [opened, setOpened] = useState(false);

  return (
    <div className="mx-auto flex w-full max-w-[860px] flex-col gap-4">
      <form
        className="grid grid-cols-[minmax(0,1fr)] gap-2.5 rounded-[12px] border border-rule bg-card p-2.5 shadow-[0_24px_48px_-34px_rgba(22,20,15,0.4)] md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_150px_auto]"
        onSubmit={(e) => {
          e.preventDefault();
          const co = company.trim() || "our team";
          const subject = `Early access: ${co} (${size})`;
          const body = `Hi apiLens team,\n\nWe'd like early access for ${co}, a team of ${size}.\n\nReply to: ${email.trim()}`;
          window.location.href = `mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
          setOpened(true);
        }}
      >
        <label className="sr-only" htmlFor="ea-email">
          Work email
        </label>
        <input id="ea-email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" className={field} />
        <label className="sr-only" htmlFor="ea-company">
          Company
        </label>
        <input id="ea-company" autoComplete="organization" value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Company" className={field} />
        <label className="sr-only" htmlFor="ea-size">
          Team size
        </label>
        <select id="ea-size" value={size} onChange={(e) => setSize(e.target.value)} className={field}>
          {SIZES.map((s) => (
            <option key={s} value={s}>
              {s} people
            </option>
          ))}
        </select>
        <button type="submit" className="btn btn-ink h-12 whitespace-nowrap">
          Get early access
        </button>
      </form>
      <p aria-live="polite" className="text-center text-[14px] text-muted">
        {opened ? (
          <>Your mail app should open with a short note. If it doesn’t, write to {TO}.</>
        ) : (
          <>
            We’re adding a few teams at a time. Prefer to just write?{" "}
            <a href={`mailto:${TO}`} className="link text-ink">
              {TO}
            </a>
          </>
        )}
      </p>
    </div>
  );
}
