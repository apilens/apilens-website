"use client";

import { useMemo, useState } from "react";
import { Logo, type LogoName } from "./logos";

/**
 * Early access by email: no sign-up yet, so the form writes the email for you (to hello@apilens.ai)
 * and shows it as you type. Submit opens your mail app; Copy is there when there isn't one.
 */

const TO = "hello@apilens.ai";
const SIZES = ["1–10", "11–50", "51–200", "201–1,000", "1,000+"];
const ROLES = ["Lead / staff engineer", "Software engineer", "Engineering manager", "CTO / founder", "SRE / platform"];
const STACKS: [LogoName, string][] = [
  ["python", "Python"],
  ["node", "Node.js"],
  ["java", "Java"],
  ["js", "Browser"],
  ["otel", "OpenTelemetry"],
];

/** What an empty field shows, in the inputs and in the email. */
const EG = { email: "dana@northwind.com", name: "Dana Lee", company: "Northwind", catchFirst: "500s on checkout right after a deploy" };

const field =
  "w-full rounded-[8px] border border-rule bg-card px-3 py-[7px] text-[14px] outline-none transition-colors placeholder:text-muted/70 focus:border-ink";
const label = "flex flex-col gap-1.5 text-[12.5px] font-medium";

export function EarlyAccess() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [size, setSize] = useState(SIZES[1]);
  const [role, setRole] = useState(ROLES[0]);
  const [stack, setStack] = useState<string[]>(["Python"]);
  const [catchFirst, setCatchFirst] = useState("");
  const [state, setState] = useState<"idle" | "opened" | "copied">("idle");

  const v = {
    email: email.trim() || EG.email,
    name: name.trim() || EG.name,
    company: company.trim() || EG.company,
    catchFirst: catchFirst.trim() || EG.catchFirst,
  };
  const subject = `Early access: ${v.company} (${size})`;
  const body = useMemo(
    () =>
      [
        "Hi APILens team,",
        "",
        `I'd like early access for ${v.company}, a team of ${size}.`,
        "",
        `Name: ${v.name}`,
        `Role: ${role}`,
        `Stack: ${stack.length ? stack.join(", ") : "Other"}`,
        `First thing we want it to catch: ${v.catchFirst}`,
        "",
        `Reply to: ${v.email}`,
      ].join("\n"),
    [v.company, v.name, v.catchFirst, v.email, size, role, stack],
  );
  const mailto = `mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const toggle = (s: string) => setStack((cur) => (cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s]));

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.9fr)]">
      <form
        className="flex flex-col gap-3 rounded-[12px] border border-rule bg-card p-5 shadow-[0_24px_48px_-34px_rgba(22,20,15,0.4)]"
        onSubmit={(e) => {
          e.preventDefault();
          window.location.href = mailto;
          setState("opened");
        }}
      >
        <div className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2">
          <label className={label}>
            Work email
            <input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={EG.email} className={field} />
          </label>
          <label className={label}>
            Name
            <input autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder={EG.name} className={field} />
          </label>
          <label className={label}>
            Company
            <input autoComplete="organization" value={company} onChange={(e) => setCompany(e.target.value)} placeholder={EG.company} className={field} />
          </label>
          <label className={label}>
            Your role
            <select value={role} onChange={(e) => setRole(e.target.value)} className={field}>
              {ROLES.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
          </label>
        </div>

        <fieldset className="flex flex-col gap-1.5">
          <legend className="mb-1.5 text-[12.5px] font-medium">Company size</legend>
          <div className="flex flex-wrap gap-1.5">
            {SIZES.map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={size === s}
                onClick={() => setSize(s)}
                className={`rounded-full border px-3 py-1 text-[13px] tabular-nums transition-colors ${size === s ? "border-ink bg-ink text-paper" : "border-rule bg-card hover:border-ink"}`}
              >
                {s}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="flex flex-col gap-1.5">
          <legend className="mb-1.5 text-[12.5px] font-medium">Your stack</legend>
          <div className="flex flex-wrap gap-1.5">
            {STACKS.map(([l, s]) => (
              <button
                key={s}
                type="button"
                aria-pressed={stack.includes(s)}
                onClick={() => toggle(s)}
                className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-[13px] transition-colors ${stack.includes(s) ? "border-ink bg-paper-2" : "border-rule bg-card hover:border-ink"}`}
              >
                <Logo name={l} size={13} />
                {s}
              </button>
            ))}
          </div>
        </fieldset>

        <label className={label}>
          What should it catch first?
          <input value={catchFirst} onChange={(e) => setCatchFirst(e.target.value)} placeholder={EG.catchFirst} className={field} />
        </label>

        <div className="flex flex-wrap items-center gap-3">
          <button type="submit" className="btn btn-ink">
            Email us for early access
          </button>
          <button
            type="button"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(`To: ${TO}\nSubject: ${subject}\n\n${body}`);
                setState("copied");
              } catch {
                setState("idle");
              }
            }}
            className="btn btn-line"
          >
            Copy email
          </button>
          <p aria-live="polite" className="text-[12.5px] text-muted">
            {state === "opened" ? `Your mail app should open. If not, write to ${TO}.` : state === "copied" ? `Copied. Paste it into a new email to ${TO}.` : "We’re adding a few teams at a time."}
          </p>
        </div>
      </form>

      {/* the email, as it will be sent */}
      <div aria-label="Email preview" className="flex flex-col overflow-hidden rounded-[12px] border border-rule bg-card shadow-[0_24px_48px_-34px_rgba(22,20,15,0.4)]">
        <div className="flex items-center gap-1.5 border-b border-rule bg-paper px-4 py-2.5">
          <i className="block h-2.5 w-2.5 rounded-full bg-rule" />
          <i className="block h-2.5 w-2.5 rounded-full bg-rule" />
          <i className="block h-2.5 w-2.5 rounded-full bg-rule" />
          <span className="ml-2 text-[12px] font-medium text-muted">New message</span>
        </div>
        <dl className="flex flex-col text-[13px]">
          {[
            ["To", TO],
            ["From", v.email],
            ["Subject", subject],
          ].map(([k, val]) => (
            <div key={k} className="flex gap-3 border-b border-rule px-4 py-2">
              <dt className="w-14 shrink-0 text-muted">{k}</dt>
              <dd className="min-w-0 truncate">{val}</dd>
            </div>
          ))}
        </dl>
        <pre className="flex-1 whitespace-pre-wrap px-4 py-3.5 font-sans text-[13.5px] leading-[1.6]">{body}</pre>
      </div>
    </div>
  );
}
