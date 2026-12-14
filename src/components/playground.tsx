"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { BUGS, type Bug } from "@/lib/bugs";
import { Chapter } from "./incident";

type Phase = "idle" | "ship" | "breaks" | "caught" | "pr" | "merged";

/** The five bugs of the Figma playground, by their label there. */
const MENU: [string, string][] = [
  ["lock", "Lock the inventory row too early"],
  ["null", "Throw on an empty cart"],
  ["n1", "N+1 query on /reports"],
  ["leak", "Leak 16 MB per request"],
  ["slow", "Slow third-party call"],
];

const STEPS: [Exclude<Phase, "idle">, string][] = [
  ["ship", "ship"],
  ["breaks", "breaks"],
  ["caught", "caught"],
  ["pr", "PR"],
  ["merged", "merge"],
];

/** When each phase starts, in ms after Ship. The PR waits for your merge. */
const AT: Partial<Record<Phase, [Phase, number]>> = {
  ship: ["breaks", 3500],
  breaks: ["caught", 8000],
  caught: ["pr", 12500],
};
const PIN_EVERY = 600;

const clock = (ms: number) => {
  const s = Math.max(0, Math.floor(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

/** A1 · Break it yourself: pick a bug, ship it, watch the incident open and the PR arrive. */
export function Playground() {
  const [bugId, setBugId] = useState(MENU[0][0]);
  const [phase, setPhase] = useState<Phase>("idle");
  const [now, setNow] = useState(0);
  const [marks, setMarks] = useState<Partial<Record<Phase, number>>>({});
  const t0 = useRef(0);
  const bug = BUGS.find((b) => b.id === bugId) ?? BUGS[0];
  const running = phase !== "idle" && phase !== "merged";

  const go = useCallback((to: Phase) => {
    const at = Date.now() - t0.current;
    setMarks((m) => ({ ...m, [to]: at }));
    setNow(at);
    setPhase(to);
  }, []);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setNow(Date.now() - t0.current), 200);
    return () => clearInterval(id);
  }, [running]);

  useEffect(() => {
    const next = AT[phase];
    if (!next) return;
    const id = setTimeout(() => go(next[0]), Math.max(0, next[1] - (Date.now() - t0.current)));
    return () => clearTimeout(id);
  }, [phase, go]);

  function ship() {
    t0.current = Date.now();
    setMarks({ ship: 0 });
    setNow(0);
    setPhase("ship");
  }

  function reset() {
    setPhase("idle");
    setMarks({});
    setNow(0);
  }

  const stepIdx = STEPS.findIndex(([p]) => p === phase);
  return (
    <Chapter
      id="break-it"
      time="APPX A"
      step="Playground"
      dot="bg-red"
      tone="bg-paper-2"
      title={
        <>
          Don’t take our word.
          <br />
          <em>Break our shop.</em>
        </>
      }
      wide
      lede="A demo store wired to APILens. Pick a bug, ship it, and watch the incident open and the PR arrive, right here in your browser."
    >
      <div className="grid gap-6 lg:grid-cols-[300px_minmax(0,612px)]">
        <div className="flex flex-col gap-2.5">
          <p id="bug-h" className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-muted">
            1 · Pick a bug
          </p>
          <div role="radiogroup" aria-labelledby="bug-h" className="flex flex-col gap-2.5">
            {MENU.map(([id, label]) => (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={id === bugId}
                disabled={running}
                onClick={() => setBugId(id)}
                className={`rounded-[2px] border border-ink px-3.5 py-3 text-left font-mono text-[14px] transition-colors disabled:cursor-not-allowed ${
                  id === bugId ? "bg-ink text-white" : "bg-card hover:bg-paper"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <button type="button" onClick={ship} disabled={running} className="btn btn-ink w-fit">
            {phase === "merged" ? "Ship another →" : "Ship it to the demo shop →"}
          </button>
        </div>

        <div className="flex flex-col gap-2.5">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-muted">2 · Watch it happen (simulated in your browser)</p>
          <div className="grid min-h-[380px] gap-2.5 rounded-[2px] border border-ink bg-card p-2.5 sm:grid-cols-2">
            <ShopPane bug={bug} phase={phase} />
            <LensPane bug={bug} phase={phase} now={now} marks={marks} onMerge={() => go("merged")} onReset={reset} />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[12px] text-muted" aria-live="polite">
            <ol className="flex flex-wrap gap-x-3.5 gap-y-1" aria-label="Progress">
              {STEPS.map(([p, l], i) => (
                <li key={p} className={`flex items-center gap-1.5 ${i === stepIdx ? "text-ink" : ""}`} aria-current={i === stepIdx ? "step" : undefined}>
                  <i className={`block h-2 w-2 rounded-full ${i < stepIdx || phase === "merged" ? "bg-green" : i === stepIdx ? "pulse bg-red" : "bg-rule"}`} />
                  {l}
                </li>
              ))}
            </ol>
            <span className="tabular-nums">
              ⏱ {clock(phase === "merged" ? (marks.merged ?? now) : now)}
              {phase !== "idle" && (
                <button type="button" onClick={reset} className="ml-3 hover:text-ink hover:underline">
                  ↺ reset
                </button>
              )}
            </span>
          </div>
        </div>
      </div>
    </Chapter>
  );
}

function ShopPane({ bug, phase }: { bug: Bug; phase: Phase }) {
  const broken = phase === "breaks" || phase === "caught" || phase === "pr";
  const fixed = phase === "merged";
  return (
    <div className="flex flex-col gap-3 bg-paper-2 p-3">
      <p className="font-mono text-[12px] text-muted">Demo shop · northwind.example</p>
      {phase === "idle" ? (
        <p className="font-mono text-[12px] leading-[1.6] text-muted">Real-looking traffic, 38 shoppers a second. The bug you ship turns it red.</p>
      ) : null}
      <div className="rounded-[10px] bg-white p-3 font-sans">
        <div className="flex items-center justify-between">
          <span className="text-[15px] font-semibold tracking-tight">Northwind</span>
          <span className="text-[12px] text-[#5a6577]">{bug.breaks === "reports" ? "Reports" : "Cart (2)"}</span>
        </div>
        <div className="mt-2.5 grid grid-cols-3 gap-1.5">
          {[0, 1, 2].map((i) => (
            <i key={i} className="block aspect-[4/3] rounded-[6px] bg-[#e7ecf4]" />
          ))}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className={`inline-flex items-center gap-1.5 rounded-[8px] px-3 py-1.5 text-[12px] font-semibold text-white ${broken ? "bg-[#9aa4b2]" : "bg-[#2f6fed]"}`}>
            {broken && <span className="spin">⟳</span>}
            {bug.breaks === "reports" ? (broken ? "Loading…" : "View orders") : broken ? "Placing order…" : "Place order"}
          </span>
          {fixed && <span className="land text-[12px] text-green">✓ works again</span>}
        </div>
        {broken && <p className="land mt-2 rounded-[6px] bg-red-bg px-2 py-1 text-[11px] text-red">{bug.shopError}</p>}
        {phase === "ship" && <p className="land mt-2 rounded-[6px] bg-[#fff6e5] px-2 py-1 text-[11px] text-amber">Deploying “{bug.commit}” …</p>}
      </div>
      <div className="mt-auto rounded-[8px] bg-white p-2.5">
        <p className={`font-mono text-[11px] ${broken ? "text-red" : "text-green"}`}>{broken ? bug.metric.bad : fixed ? bug.metric.fixed : bug.metric.ok}</p>
        <div className="mt-1.5 flex h-6 items-end gap-[2px]" aria-hidden="true">
          {Array.from({ length: 30 }, (_, i) => {
            const bad = (broken && i > 18) || (fixed && i > 12 && i < 24);
            const good = fixed && i >= 24;
            return <i key={i} className={`block w-[4px] ${bad ? "bg-red" : good ? "bg-green" : "bg-[#9db8f5]"}`} style={{ height: bad ? 6 + ((i * 13) % 18) : 10 + ((i * 7) % 9) }} />;
          })}
        </div>
      </div>
    </div>
  );
}

function LensPane({
  bug,
  phase,
  now,
  marks,
  onMerge,
  onReset,
}: {
  bug: Bug;
  phase: Phase;
  now: number;
  marks: Partial<Record<Phase, number>>;
  onMerge: () => void;
  onReset: () => void;
}) {
  const label = <p className="font-mono text-[12px] text-muted">APILens</p>;
  const box = "flex flex-col gap-3 bg-paper-2 p-3";

  if (phase === "idle")
    return (
      <div className={box}>
        {label}
        <p className="font-mono text-[12px] leading-[1.6] text-muted">incident opens → evidence pins → PR appears with its diff</p>
      </div>
    );

  if (phase === "ship")
    return (
      <div className={box}>
        {label}
        <div className="land rounded-[2px] bg-ink p-2.5 font-mono text-[11px] leading-[1.6] text-paper">
          <p>$ git commit -m &quot;{bug.commit}&quot;</p>
          <p className="text-night-muted">build ✓ tests ✓ rollout 100%</p>
        </div>
        <p className="text-[13px] leading-[1.5] text-muted">Watching every request. No alert yet: nothing has failed.</p>
      </div>
    );

  if (phase === "breaks")
    return (
      <div className={box}>
        {label}
        <div className="divide-y divide-rule rounded-[2px] border border-rule bg-card font-mono text-[11px]">
          {bug.log.slice(0, 4).map((r, i) => (
            <p key={i} className={`land flex gap-2 truncate px-2 py-1 ${r.status >= 500 ? "bg-red-bg" : ""}`} style={{ animationDelay: `${i * 0.5}s` }}>
              <span className={r.status >= 500 ? "text-red" : "text-green"}>{r.status}</span>
              <span className="truncate">
                {r.method} {r.path}
              </span>
            </p>
          ))}
        </div>
        <p className="land flex items-start gap-2 rounded-[2px] border-[1.5px] border-red bg-card px-2.5 py-2 font-mono text-[11px] font-medium" style={{ animationDelay: "2.2s" }}>
          <i className="pulse mt-1 block h-2 w-2 shrink-0 rounded-full bg-red" />
          PAGE · {bug.alert}
        </p>
      </div>
    );

  if (phase === "caught") {
    const pins = Math.min(bug.evidence.length, 1 + Math.floor((now - (marks.caught ?? now)) / PIN_EVERY));
    return (
      <div className={box}>
        <p className="font-mono text-[12px] text-red">Incident open · pinning evidence</p>
        <div className="flex flex-col gap-1.5">
          {bug.evidence.slice(0, pins).map((e) => (
            <div key={e.type} className="land rounded-[2px] border border-ink bg-card">
              <p className="border-b border-ink bg-paper-2 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.06em]">{e.type}</p>
              <p className="px-2 py-1 text-[12px] leading-snug">{e.title}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (phase === "pr")
    return (
      <div className={box}>
        <p className="text-[13px] font-semibold leading-snug">{bug.pr.title}</p>
        <div className="overflow-hidden rounded-[2px] border border-rule bg-card text-[11px]">
          {bug.pr.diff.slice(-3).map((l, i) => (
            <p key={i} className={`truncate px-2 py-0.5 font-mono ${l.kind === "-" ? "bg-red-bg" : l.kind === "+" ? "bg-green-bg" : ""}`}>
              <span className={l.kind === "-" ? "text-red" : l.kind === "+" ? "text-green" : "text-muted"}>{l.kind === "-" ? "−" : l.kind}</span> {l.code.trim()}
            </p>
          ))}
        </div>
        <p className="land font-mono text-[11px] leading-[1.5] text-green">✓ test from the captured request: fails before, passes after</p>
        <button type="button" onClick={onMerge} className="btn btn-green !min-h-10 w-full !text-[14px]">
          Merge it yourself →
        </button>
      </div>
    );

  const rel = (p: Phase) => clock((marks[p] ?? 0) - (AT.ship?.[1] ?? 0));
  return (
    <div className={`${box} items-start`}>
      {label}
      <span className="stamp mt-1 border-[3px] border-green px-3 py-1 font-mono text-[18px] font-medium tracking-[0.16em] text-green">RESOLVED</span>
      <dl className="grid w-full grid-cols-3 gap-2 font-mono text-[11px]">
        {[
          ["caught", rel("caught")],
          ["PR", rel("pr")],
          ["merged", rel("merged")],
        ].map(([k, v]) => (
          <div key={k}>
            <dt className="text-muted">{k}</dt>
            <dd className="text-[14px] font-medium">{v}</dd>
          </div>
        ))}
      </dl>
      <p className="font-mono text-[10px] text-muted">Simulated times, from the first failure.</p>
      <div className="flex flex-wrap gap-2">
        <a
          className="btn btn-line !min-h-8 !px-2.5 text-[12px]"
          target="_blank"
          rel="noreferrer"
          href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(`I broke the APILens demo shop with “${bug.name.toLowerCase()}” and merged the fix it opened.`)}&url=${encodeURIComponent("https://apilens.ai/#break-it")}`}
        >
          Share
        </a>
        <button type="button" onClick={onReset} className="btn btn-line !min-h-8 !px-2.5 text-[12px]">
          Try another ↺
        </button>
      </div>
    </div>
  );
}
