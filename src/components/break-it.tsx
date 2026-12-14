"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { BUGS, type Bug } from "@/lib/bugs";
import { SIGNUP_URL } from "@/lib/links";
import { Artifact, Diff, Receipt } from "./evidence";

type Phase = "pick" | "ship" | "breaks" | "caught" | "pr" | "merged";

const STEPS: { phase: Exclude<Phase, "pick">; label: string }[] = [
  { phase: "ship", label: "Ship" },
  { phase: "breaks", label: "Breaks" },
  { phase: "caught", label: "Caught" },
  { phase: "pr", label: "PR" },
  { phase: "merged", label: "Merge" },
];

/** When each phase starts, in ms after Ship. The PR waits for you; a watched run merges by itself. */
const AT = { breaks: 4500, caught: 10500, pr: 15000, autoMerge: 6000 };
const PIN_EVERY = 700;

const NARRATION: Record<Exclude<Phase, "pick">, (bug: Bug) => React.ReactNode> = {
  ship: () => (
    <>
      You just shipped it. Tests passed. Nothing looks wrong. <em>Yet.</em>
    </>
  ),
  breaks: (b) => (
    <>
      Shoppers hit it. {b.symptom}. <em>Your phone would be buzzing now.</em>
    </>
  ),
  caught: () => (
    <>
      APILens pins the evidence: what the shopper did, the request, the cause, <em>and your deploy.</em>
    </>
  ),
  pr: () => (
    <>
      A pull request with receipts, and a test made from the request that failed. <em>Your call.</em>
    </>
  ),
  merged: () => (
    <>
      Fixed, and you pressed the button. <em>Now picture it on your own API.</em>
    </>
  ),
};

const clock = (ms: number) => {
  const s = Math.max(0, Math.floor(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

/** The hero: pick a bug, ship it to the demo shop, and watch APILens take it from incident to merged PR. */
export function BreakIt() {
  const [bugId, setBugId] = useState(BUGS[0].id);
  const [phase, setPhase] = useState<Phase>("pick");
  const [auto, setAuto] = useState(false);
  const [now, setNow] = useState(0);
  const [marks, setMarks] = useState<Partial<Record<Phase, number>>>({});
  const t0 = useRef(0);
  const stage = useRef<HTMLDivElement>(null);
  const bug = BUGS.find((b) => b.id === bugId) ?? BUGS[0];
  const running = phase !== "pick" && phase !== "merged";

  const go = useCallback((to: Phase) => {
    const at = Date.now() - t0.current;
    setMarks((m) => ({ ...m, [to]: at }));
    setNow(at);
    setPhase(to);
  }, []);

  // The clock ticks while a run is going.
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setNow(Date.now() - t0.current), 250);
    return () => clearInterval(id);
  }, [running]);

  // Each phase hands over to the next on the run's own schedule.
  useEffect(() => {
    const next: Partial<Record<Phase, [Phase, number]>> = {
      ship: ["breaks", AT.breaks],
      breaks: ["caught", AT.caught],
      caught: ["pr", AT.pr],
    };
    const step = next[phase];
    if (step) {
      const [to, at] = step;
      const id = setTimeout(() => go(to), Math.max(0, at - (Date.now() - t0.current)));
      return () => clearTimeout(id);
    }
    if (phase === "pr" && auto) {
      const id = setTimeout(() => go("merged"), AT.autoMerge);
      return () => clearTimeout(id);
    }
  }, [phase, auto, go]);

  function ship(watch = false) {
    t0.current = Date.now();
    setAuto(watch);
    setMarks({ ship: 0 });
    setNow(0);
    setPhase("ship");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    requestAnimationFrame(() => stage.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }));
  }

  function reset() {
    setPhase("pick");
    setMarks({});
    setNow(0);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <section id="break-it" aria-labelledby="break-h" className="pt-[clamp(96px,12vh,140px)]">
      <div className="wrap grid grid-cols-[minmax(0,1fr)] items-end gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
        <div>
          <p className="kicker text-red">Incident → pull request</p>
          <h1 id="break-h" className="serif mt-5 text-[clamp(56px,8.2vw,124px)]">
            Break our shop. <em>Watch the fix arrive.</em>
          </h1>
          <p className="lede mt-7 max-w-[560px]">
            Ship a bug to our demo store. APILens catches it, follows the failing request to the line that caused it,
            and opens the pull request. You press merge.
          </p>
        </div>

        <Picker bugId={bugId} onPick={setBugId} onShip={() => ship(false)} busy={running} />
      </div>

      <div className="wrap mt-10">
        <div className="flex flex-wrap items-center gap-x-10 gap-y-2 rounded-[2px] bg-night px-5 py-3.5 font-mono text-[12px] text-paper">
          <span className="text-[#7ee2a8]">● demo shop: {phase === "pick" || phase === "merged" ? "healthy" : phase === "ship" ? "deploying" : "on fire"}</span>
          <span className="text-night-muted">six bugs, each one has taken down a real checkout</span>
          <button type="button" onClick={() => ship(true)} disabled={running} className="text-paper underline-offset-4 hover:underline disabled:opacity-40">
            ▶ Rather watch? Play a run
          </button>
        </div>
      </div>

      <div ref={stage} className="scroll-mt-20">
        {phase !== "pick" && <Run bug={bug} phase={phase} now={now} marks={marks} auto={auto} onMerge={() => go("merged")} onReset={reset} />}
      </div>
    </section>
  );
}

function Picker({ bugId, onPick, onShip, busy }: { bugId: string; onPick: (id: string) => void; onShip: () => void; busy: boolean }) {
  return (
    <div className="rounded-[2px] border border-ink bg-card p-5 sm:p-6">
      <p id="pick-h" className="kicker text-green">
        Pick a bug to ship
      </p>
      <div role="radiogroup" aria-labelledby="pick-h" className="mt-4 grid gap-2">
        {BUGS.map((b) => {
          const on = b.id === bugId;
          return (
            <button
              key={b.id}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => onPick(b.id)}
              className={`flex items-center justify-between gap-4 rounded-[2px] border border-ink px-4 py-2.5 text-left transition-colors ${
                on ? "bg-ink text-paper" : "bg-card hover:bg-paper-2"
              }`}
            >
              <span>
                <span className="block text-[15px] font-medium">{b.name}</span>
                <span className={`block text-[13px] ${on ? "text-night-muted" : "text-muted"}`}>{b.symptom}</span>
              </span>
              <span className={`hidden shrink-0 font-mono text-[11px] sm:inline ${on ? "text-night-muted" : "text-muted"}`}>{b.shows}</span>
            </button>
          );
        })}
      </div>
      <button type="button" onClick={onShip} disabled={busy} className="btn btn-red mt-4 w-full text-[16px]">
        Ship it to production →
      </button>
      <p className="mt-3 font-mono text-[11px] text-muted">A simulation that runs in your browser · no sign-up</p>
    </div>
  );
}

function Run({
  bug,
  phase,
  now,
  marks,
  auto,
  onMerge,
  onReset,
}: {
  bug: Bug;
  phase: Exclude<Phase, "pick">;
  now: number;
  marks: Partial<Record<Phase, number>>;
  auto: boolean;
  onMerge: () => void;
  onReset: () => void;
}) {
  const idx = STEPS.findIndex((s) => s.phase === phase);
  const shown = phase === "merged" ? (marks.merged ?? now) : now;
  return (
    <div className="wrap mt-10">
      <div className="overflow-hidden rounded-[2px] border border-ink bg-paper">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 bg-night px-5 py-3 font-mono text-[12px] text-paper">
          <span className="kicker text-[11px]">Break it · {bug.name}</span>
          <ol className="flex flex-wrap gap-x-4 gap-y-1" aria-label="Progress">
            {STEPS.map((s, i) => (
              <li key={s.phase} className={`flex items-center gap-1.5 ${i === idx ? "text-paper" : "text-night-muted"}`} aria-current={i === idx ? "step" : undefined}>
                <i
                  className={`block h-2 w-2 rounded-full ${
                    i < idx || phase === "merged" ? "bg-[#3fb950]" : i === idx ? "pulse bg-red" : "bg-[#4a463d]"
                  }`}
                />
                {i + 1} {s.label}
              </li>
            ))}
          </ol>
          <span className="flex items-center gap-4">
            <span className="tabular-nums" aria-label="Elapsed">
              ⏱ {clock(shown)}
            </span>
            <button type="button" onClick={onReset} className="hover:underline">
              ↺ reset
            </button>
          </span>
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)] gap-5 p-4 sm:p-6 lg:grid-cols-2">
          <Shop bug={bug} phase={phase} />
          <div className="min-h-[420px] rounded-[2px] border border-ink bg-card p-5 sm:p-6">
            <Lens bug={bug} phase={phase} now={now} marks={marks} auto={auto} onMerge={onMerge} onReset={onReset} />
          </div>
        </div>

        <div className="flex items-baseline gap-4 border-t border-rule px-5 py-5 sm:px-8" aria-live="polite">
          <span className="font-mono text-[13px] text-red">0{idx + 1}</span>
          <p key={phase} className="serif land text-[clamp(22px,2.4vw,34px)] leading-[1.15]">
            {NARRATION[phase](bug)}
          </p>
        </div>
      </div>
    </div>
  );
}

const BARS = Array.from({ length: 40 }, (_, i) => 12 + ((i * 7) % 11));

/** The demo store, drawn as somebody else's app: rounded, blue, Inter-ish. */
function Shop({ bug, phase }: { bug: Bug; phase: Exclude<Phase, "pick"> }) {
  const broken = phase === "breaks" || phase === "caught" || phase === "pr";
  const fixed = phase === "merged";
  const metric = broken ? bug.metric.bad : fixed ? bug.metric.fixed : bug.metric.ok;
  return (
    <div className="overflow-hidden rounded-[12px] border border-rule bg-white font-sans" aria-label="Demo shop">
      <div className="flex items-center gap-2 bg-[#eef1f6] px-4 py-2.5">
        {[0, 1, 2].map((i) => (
          <i key={i} className="block h-2.5 w-2.5 rounded-full bg-[#c9d0db]" />
        ))}
        <span className="ml-1 truncate font-mono text-[12px] text-[#5a6577]">northwind.example · demo shop</span>
      </div>
      <div className="space-y-5 p-5 sm:p-7">
        <div className="flex items-center justify-between">
          <span className="text-[22px] font-semibold tracking-tight">Northwind</span>
          <span className="text-[14px] text-[#5a6577]">{bug.breaks === "reports" ? "Reports" : "Cart (2)"}</span>
        </div>
        {phase === "ship" && (
          <p className="land rounded-[8px] bg-[#fff6e5] px-3.5 py-2 text-[13px] text-amber">
            Deploying “{bug.commit}” … everything still looks fine
          </p>
        )}
        {bug.breaks === "everything" && broken ? (
          <div className="land grid h-[150px] place-items-center rounded-[10px] bg-[#f6f8fb] text-center">
            <span>
              <span className="block text-[28px] font-semibold text-[#9aa4b2]">503</span>
              <span className="text-[14px] text-[#5a6577]">Service unavailable</span>
            </span>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-3">
            {[
              ["Alpine Parka", "$189"],
              ["Trail Boots", "$142"],
              ["Wool Beanie", "$28"],
            ].map(([n, p]) => (
              <div key={n}>
                <div className="aspect-[4/3] rounded-[10px] bg-[#e7ecf4]" />
                <p className="mt-2 text-[14px]">{n}</p>
                <p className="text-[13px] text-[#5a6577]">{p}</p>
              </div>
            ))}
          </div>
        )}
        <div className="flex flex-wrap items-center gap-3">
          <span className={`inline-flex items-center gap-2 rounded-[10px] px-5 py-3 text-[15px] font-semibold text-white ${broken ? "bg-[#9aa4b2]" : "bg-[#2f6fed]"}`}>
            {broken && bug.breaks !== "everything" && <span className="spin">⟳</span>}
            {bug.breaks === "reports" ? (broken ? "Loading orders…" : "View orders") : broken ? "Placing order…" : "Place order · $331"}
          </span>
          {broken && <span className="land rounded-[8px] bg-red-bg px-3 py-2 text-[13px] text-red">{bug.shopError}</span>}
          {fixed && <span className="land text-[14px] text-green">✓ {bug.breaks === "reports" ? "Orders loaded in 0.2 s" : "Order #10482 placed"}</span>}
        </div>
        <div className="rounded-[8px] bg-[#f6f8fb] p-3.5">
          <div className="flex justify-between gap-4 font-mono text-[12px]">
            <span className="text-[#5a6577]">traffic bot · 38 shoppers/s</span>
            <span className={broken ? "text-red" : "text-green"}>{metric}</span>
          </div>
          <div className="mt-2 flex h-8 items-end gap-[3px]" aria-hidden="true">
            {BARS.map((h, i) => {
              const bad = (broken && i > 24) || (fixed && i > 18 && i < 32);
              const good = fixed && i >= 32;
              return (
                <i
                  key={i}
                  className={`block w-[5px] transition-all duration-500 ${bad ? "bg-red" : good ? "bg-green" : "bg-[#9db8f5]"}`}
                  style={{ height: bad ? 8 + ((i * 13) % 24) : h }}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

/** The APILens side of the run: what it sees and does at each step. */
function Lens({
  bug,
  phase,
  now,
  marks,
  auto,
  onMerge,
  onReset,
}: {
  bug: Bug;
  phase: Exclude<Phase, "pick">;
  now: number;
  marks: Partial<Record<Phase, number>>;
  auto: boolean;
  onMerge: () => void;
  onReset: () => void;
}) {
  if (phase === "ship")
    return (
      <div>
        <p className="kicker text-muted">Your deploy</p>
        <div className="mt-3 space-y-1 rounded-[2px] bg-night p-4 font-mono text-[13px] leading-[1.6] text-paper">
          <p className="land">$ git commit -m &quot;{bug.commit}&quot;</p>
          <p className="land text-night-muted" style={{ animationDelay: "0.4s" }}>
            1 file changed
          </p>
          <p className="land" style={{ animationDelay: "1s" }}>
            $ deploy demo-shop
          </p>
          <p className="land" style={{ animationDelay: "1.8s" }}>
            build ✓ tests ✓ rollout 100%
          </p>
          <p className="land text-[#7ee2a8]" style={{ animationDelay: "2.6s" }}>
            live
          </p>
        </div>
        <Diff lines={bug.badDiff} className="land mt-4" />
        <p className="mt-4 text-[15px] leading-[1.5] text-muted">APILens is watching every request. No alert yet: nothing has failed.</p>
      </div>
    );

  if (phase === "breaks")
    return (
      <div>
        <p className="kicker text-muted">Live requests · demo shop</p>
        <div className="mt-3 divide-y divide-rule rounded-[2px] border border-rule font-mono text-[13px]">
          {bug.log.map((r, i) => {
            const bad = r.status >= 500;
            return (
              <div key={i} className={`land flex gap-4 px-3 py-1.5 ${bad ? "bg-red-bg" : ""}`} style={{ animationDelay: `${i * 0.6}s` }}>
                <span className={bad ? "text-red" : "text-green"}>{r.status}</span>
                <span className="min-w-0 flex-1 truncate">
                  {r.method} {r.path}
                </span>
                {r.ms && <span className={r.ms > 1000 ? "text-red" : "text-muted"}>{r.ms >= 1000 ? `${(r.ms / 1000).toFixed(2)} s` : `${r.ms} ms`}</span>}
              </div>
            );
          })}
        </div>
        <div className="land mt-4 flex items-center gap-3 rounded-[2px] border-[1.5px] border-red bg-card px-4 py-3" style={{ animationDelay: "3.2s" }}>
          <i className="pulse block h-2.5 w-2.5 shrink-0 rounded-full bg-red" />
          <span className="font-mono text-[13px] font-medium">PAGE · {bug.alert} · opening incident…</span>
        </div>
      </div>
    );

  if (phase === "caught") {
    const pins = Math.min(bug.evidence.length, 1 + Math.floor((now - (marks.caught ?? now)) / PIN_EVERY));
    const after = ((marks.caught ?? 0) - AT.breaks) / 1000;
    return (
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="kicker text-red">Incident inc-0007 · open</p>
          <p className="font-mono text-[12px] text-muted">caught {after.toFixed(0)} s after the first failure</p>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {bug.evidence.slice(0, pins).map((e, i) => (
            <Artifact key={e.type} type={e.type} refLabel={e.ref} title={e.title} className="land" style={{ rotate: `${[-0.6, 0.5, 0.4, -0.5][i]}deg` }}>
              {e.body}
            </Artifact>
          ))}
        </div>
        {pins === bug.evidence.length && <p className="land mt-4 font-mono text-[12px] text-red">all four are one thread: the same trace, end to end</p>}
      </div>
    );
  }

  if (phase === "pr")
    return (
      <div>
        <p className="text-[17px] font-semibold leading-snug">
          {bug.pr.title} <span className="font-normal text-muted">#7</span>
        </p>
        <p className="mt-1 font-mono text-[12px] text-muted">apilens-bot wants to merge 1 commit · links inc-0007</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {bug.evidence.map((e) => (
            <Receipt key={e.type}>{e.ref === "your commit" ? "deploy" : e.ref}</Receipt>
          ))}
        </div>
        <p className="land mt-3 text-[14px] leading-[1.55]">{bug.pr.why}</p>
        <Diff lines={bug.pr.diff} className="land mt-3" />
        <div className="mt-3 space-y-1 rounded-[2px] bg-paper-2 px-3.5 py-3 font-mono text-[12px] leading-[1.6]">
          <p className="land text-green" style={{ animationDelay: "0.8s" }}>
            ✓ {bug.pr.test}: fails before, passes after
          </p>
          <p className="land text-green" style={{ animationDelay: "1.6s" }}>
            ✓ CI · all tests passed
          </p>
          <p className="land text-muted" style={{ animationDelay: "2.2s" }}>
            ○ {auto ? "merging for you in a few seconds (watch mode)" : "waiting for your review"}
          </p>
        </div>
        <div className="mt-4 flex flex-wrap gap-2.5">
          <button type="button" onClick={onMerge} className="btn btn-green">
            Merge it yourself →
          </button>
        </div>
      </div>
    );

  return <Report bug={bug} marks={marks} onReset={onReset} />;
}

function Report({ bug, marks, onReset }: { bug: Bug; marks: Partial<Record<Phase, number>>; onReset: () => void }) {
  const [copied, setCopied] = useState(false);
  const url = "https://apilens.ai/#break-it";
  const text = `I shipped “${bug.name.toLowerCase()}” to the APILens demo shop. It caught it and opened the fix as a PR; I merged it. Break it yourself:`;
  const rel = (p: Phase) => clock((marks[p] ?? 0) - AT.breaks);
  return (
    <div>
      <p className="kicker text-green">Your incident report</p>
      <div className="relative mt-3 border-2 border-ink bg-paper p-5 sm:p-6">
        <p className="pr-32 font-mono text-[12px] text-muted">INCIDENT REPORT · inc-0007</p>
        <p className="pr-32 font-mono text-[12px] text-muted">{bug.name}</p>
        <p className="serif mt-3 text-[clamp(30px,3vw,40px)] leading-[1.05]">
          You broke it, <em>and you shipped the fix.</em>
        </p>
        <dl className="mt-5 grid grid-cols-3 gap-3 font-mono text-[12px]">
          {[
            ["caught", rel("caught")],
            ["PR opened", rel("pr")],
            ["merged by you", rel("merged")],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-muted">{k}</dt>
              <dd className="mt-0.5 text-[16px] font-medium text-ink">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 font-mono text-[11px] text-muted">Times are from this simulation, counted from the first failure.</p>
        <span className="stamp absolute right-5 top-5 border-[3px] border-green px-3 py-1 font-mono text-[15px] font-medium tracking-[0.18em] text-green">
          RESOLVED
        </span>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <a
          className="btn btn-line !min-h-10 !px-3.5 text-[13px]"
          href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`}
          target="_blank"
          rel="noreferrer"
        >
          Share on X
        </a>
        <a
          className="btn btn-line !min-h-10 !px-3.5 text-[13px]"
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
          target="_blank"
          rel="noreferrer"
        >
          Share on LinkedIn
        </a>
        <button
          type="button"
          className="btn btn-line !min-h-10 !px-3.5 text-[13px]"
          onClick={() => navigator.clipboard?.writeText(url).then(() => setCopied(true), () => {})}
        >
          {copied ? "Copied" : "Copy link"}
        </button>
        <button type="button" className="btn btn-line !min-h-10 !px-3.5 text-[13px]" onClick={onReset}>
          Try another bug ↺
        </button>
      </div>
      <a href={SIGNUP_URL} className="mt-4 flex items-center justify-between gap-4 bg-night px-5 py-4 text-paper">
        <span className="serif text-[24px]">Now do this on your own API.</span>
        <span className="shrink-0 text-[15px] font-medium">Start free →</span>
      </a>
    </div>
  );
}
