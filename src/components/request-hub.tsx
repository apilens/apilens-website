"use client";

import { useEffect, useRef, useState } from "react";
import { Eagle, Logo, type LogoName, Wordmark } from "./logos";

/**
 * C2 · Correlate, told left to right: signals of one request flow into apiLens (replay, API
 * requests, traces, logs, AI calls), it opens the incident, and the fix goes out the other side
 * (a pull request on GitHub, merged; Slack told). One SVG on a 960 × 450 stage; packets ride the
 * paths with SMIL animateMotion on one shared loop. Paused off screen; static under reduced motion.
 */

const W = 960;
const H = 470;
const C = { x: 480, y: 244 };
const HUB = 52;
const LOOP = 12;

type Node = {
  id: string;
  label: string;
  logos?: LogoName[];
  icon?: string;
  x: number;
  y: number;
  out?: boolean;
  /** The one line pinned beside the source, always readable. */
  msg: string;
  tone?: "bad" | "ok";
  /** Shown on hover or focus: what this signal told apiLens about the broken checkout. */
  detail: { title: string; rows: [string, string][] };
};
/** Signals in on the left (uneven on purpose), the fix out on the right. */
const NODES: Node[] = [
  {
    id: "replay",
    label: "What users do",
    logos: ["safari"],
    x: 150,
    y: 78,
    msg: "user taps “Place order”",
    detail: { title: "What the user saw", rows: [["When", "03:12:04"], ["Device", "Safari on iPhone"], ["They saw", "a spinner for 5 s, then “Something went wrong”"]] },
  },
  {
    id: "api",
    label: "API calls",
    logos: ["python", "node"],
    x: 104,
    y: 162,
    msg: "checkout failed (error 500)",
    tone: "bad",
    detail: { title: "The failing call", rows: [["Call", "POST /api/checkout"], ["Result", "error 500 after 5.2 s"], ["How many", "30 failed in 10 min, all after the new release"]] },
  },
  {
    id: "trace",
    label: "Each step",
    logos: ["otel"],
    x: 152,
    y: 246,
    msg: "database waited 5 s",
    detail: { title: "Where the time went", rows: [["Step", "saving the order in the database"], ["Waited", "5 s, stuck behind another checkout"], ["Linked", "the same request that failed"]] },
  },
  {
    id: "logs",
    label: "Logs",
    icon: "M5 5h14v14H5zM8 9h8M8 12.5h8M8 16h5",
    x: 108,
    y: 330,
    msg: "error: database too slow",
    tone: "bad",
    detail: { title: "What the app wrote", rows: [["Where", "the payments code"], ["Said", "gave up waiting for the database"], ["Linked", "30 lines, all from the failing requests"]] },
  },
  {
    id: "ai",
    label: "AI calls",
    logos: ["anthropic", "gemini"],
    x: 156,
    y: 410,
    msg: "AI call took 3.9 s",
    detail: { title: "The fraud-check AI", rows: [["Call", "fraud check during checkout"], ["Took", "3.9 s, slower than usual"], ["Verdict", "slow, but not the cause"]] },
  },
  {
    id: "gh",
    label: "GitHub",
    logos: ["github"],
    x: 826,
    y: 162,
    out: true,
    msg: "fix sent → merged",
    tone: "ok",
    detail: { title: "The fix, ready to review", rows: [["Change", "2 lines in the checkout code"], ["Checked", "the failed checkout now works"], ["Approved", "by you at 03:23"]] },
  },
  {
    id: "slack",
    label: "Slack",
    logos: ["slack"],
    x: 826,
    y: 330,
    out: true,
    msg: "team alerted → all clear",
    tone: "ok",
    detail: { title: "What your team heard", rows: [["03:12", "#incidents: checkout is broken"], ["03:22", "the fix is ready for review"], ["03:24", "all clear, checkout works again"]] },
  },
];

type Pt = readonly [number, number];
const q = (v: number) => Math.round(v * 100) / 100;
/** A cubic that leaves the node horizontally and meets the hub on its rim; rounded so server and browser agree. */
function curve(n: Node): [Pt, Pt, Pt, Pt] {
  const a = Math.atan2(n.y - C.y, n.x - C.x);
  const end: Pt = [C.x + Math.cos(a) * (HUB + 6), C.y + Math.sin(a) * (HUB + 6)];
  const c1: Pt = [n.x + (end[0] - n.x) * 0.55, n.y];
  const c2: Pt = [C.x + Math.cos(a) * (HUB + 110), C.y + Math.sin(a) * (HUB + 30)];
  return [[n.x, n.y], c1, c2, end].map(([x, y]) => [q(x), q(y)] as const) as [Pt, Pt, Pt, Pt];
}
const pathOf = (n: Node) => {
  const [p0, c1, c2, p1] = curve(n);
  return `M${p0[0]},${p0[1]} C${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${p1[0]},${p1[1]}`;
};

type Packet = { node: string; tone?: "bad" | "ok"; start: number; travel: number };
/** One incident: the signals arrive, the incident opens, the fix goes out, it merges, Slack hears. */
const PACKETS: Packet[] = [
  { node: "replay", start: 0, travel: 2.4 },
  { node: "api", tone: "bad", start: 0.7, travel: 2.3 },
  { node: "trace", start: 1.4, travel: 2.4 },
  { node: "logs", tone: "bad", start: 2.1, travel: 2.3 },
  { node: "ai", start: 2.8, travel: 2.3 },
  { node: "api", start: 3.6, travel: 1.9 },
  { node: "gh", start: 6.1, travel: 2.0 },
  { node: "slack", start: 6.7, travel: 2.0 },
  { node: "gh", tone: "ok", start: 9.0, travel: 1.9 },
  { node: "slack", tone: "ok", start: 9.6, travel: 1.9 },
  { node: "trace", start: 10.4, travel: 1.5 },
];
const EASE = "0.45 0 0.2 1";
const r3 = (n: number) => Math.round(n * 1000) / 1000;
/** When the hub shows the incident open, then resolved (seconds into the loop). */
const OPEN = [5.2, 8.9] as const;
const DONE = [9.3, 11.8] as const;

function Chip({ text, tone, strong }: { text: string; tone?: "bad" | "ok"; strong?: boolean }) {
  const w = text.length * (strong ? 6.6 : 6.15) + 22;
  const c = tone === "bad" ? "var(--red)" : tone === "ok" ? "var(--green)" : "var(--ink)";
  return (
    <g transform={`translate(${-w / 2},-11)`}>
      <rect width={w} height={22} rx={6} fill={strong ? c : "var(--card)"} stroke={c} strokeOpacity={strong ? 1 : tone ? 0.45 : 0.18} />
      <circle cx={10} cy={11} r={2.5} fill={strong ? "var(--card)" : c} />
      <text
        x={17}
        y={14.6}
        fontSize={strong ? 11 : 10.5}
        fontWeight={strong ? 600 : 400}
        fill={strong ? "var(--card)" : "var(--ink)"}
        style={{ fontFamily: "var(--font-geist-mono), monospace" }}
      >
        {text}
      </text>
    </g>
  );
}

/** Where a node's pinned message sits: right of an input tile, left of an output tile. */
function chipBox(n: Node) {
  const w = n.msg.length * 6.35 + 28;
  const tile = (n.logos?.length ?? 1) > 1 ? 58 : 46;
  const x = n.out ? n.x - tile / 2 - 12 - w : n.x + tile / 2 + 12;
  return { x, y: n.y - 12, w, h: 24 };
}

/** stroke-opacity keyframes that light a chip up while its signal is on the wire. */
function litFrames(id: string, base: number) {
  const times = [0];
  const values = [base];
  for (const p of PACKETS.filter((p) => p.node === id).sort((a, b) => a.start - b.start)) {
    const keys: [number, number][] = [
      [p.start / LOOP, base],
      [p.start / LOOP + 0.02, 1],
      [(p.start + p.travel) / LOOP, 1],
      [(p.start + p.travel) / LOOP + 0.04, base],
    ];
    for (const [k, v] of keys) {
      const t = r3(k);
      if (t > times[times.length - 1] && t < 1) {
        times.push(t);
        values.push(v);
      }
    }
  }
  times.push(1);
  values.push(base);
  return { keyTimes: times.join(";"), values: values.join(";") };
}

function PinnedChip({ n, reduced, dim }: { n: Node; reduced: boolean; dim: boolean }) {
  const { x, y, w, h } = chipBox(n);
  const c = n.tone === "bad" ? "var(--red)" : n.tone === "ok" ? "var(--green)" : "var(--ink)";
  const base = n.tone ? 0.4 : 0.2;
  const lit = litFrames(n.id, base);
  return (
    <g transform={`translate(${x},${y})`} opacity={dim ? 0.35 : 1} style={{ transition: "opacity 0.2s" }}>
      <rect width={w} height={h} rx={6} fill="var(--card)" stroke={c} strokeOpacity={base}>
        {!reduced && <animate attributeName="stroke-opacity" dur={`${LOOP}s`} repeatCount="indefinite" keyTimes={lit.keyTimes} values={lit.values} />}
      </rect>
      <circle cx={11} cy={h / 2} r={2.6} fill={c}>
        {!reduced && <animate attributeName="r" dur={`${LOOP}s`} repeatCount="indefinite" keyTimes={lit.keyTimes} values={lit.values.split(";").map((v) => (+v === 1 ? "3.6" : "2.6")).join(";")} />}
      </circle>
      <text x={20} y={h / 2 + 3.6} fontSize={10.5} fill="var(--ink)" style={{ fontFamily: "var(--font-geist-mono), monospace" }}>
        {n.msg}
      </text>
    </g>
  );
}

/** A window of the loop in which something is visible. */
function Show({ from, to, children, reduced }: { from: number; to: number; children: React.ReactNode; reduced: boolean }) {
  if (reduced) return <>{children}</>;
  const a = r3(from / LOOP);
  const b = r3(to / LOOP);
  return (
    <g opacity={0}>
      <animate attributeName="opacity" dur={`${LOOP}s`} repeatCount="indefinite" keyTimes={`0;${a};${r3(a + 0.02)};${r3(b - 0.02)};${b};1`} values="0;0;1;1;0;0" />
      {children}
    </g>
  );
}

export function RequestHub() {
  const svg = useRef<SVGSVGElement>(null);
  const [reduced, setReduced] = useState(false);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState<string | null>(null);

  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    const io = new IntersectionObserver(
      ([e]) => {
        const s = svg.current;
        if (!s || typeof s.pauseAnimations !== "function") return;
        setPaused(!e.isIntersecting);
        if (e.isIntersecting) s.unpauseAnimations();
        else s.pauseAnimations();
      },
      { threshold: 0.15 },
    );
    if (svg.current) io.observe(svg.current);
    return () => {
      io.disconnect();
      mq.removeEventListener("change", sync);
    };
  }, []);

  const byId = Object.fromEntries(NODES.map((n) => [n.id, n]));
  // The hub ring swells as each inbound signal lands; keyTimes must strictly increase.
  const arrivals = PACKETS.filter((p) => !byId[p.node].out)
    .map((p) => r3((p.start + p.travel) / LOOP))
    .sort((a, b) => a - b);
  const ringTimes = [0];
  const ringValues = ["0"];
  arrivals.forEach((t, i) => {
    const next = arrivals[i + 1] ?? 1;
    [t - 0.002, t + 0.01, Math.min(t + 0.06, next - 0.006)].map(r3).forEach((k, j) => {
      if (k > ringTimes[ringTimes.length - 1] && k < 1) {
        ringTimes.push(k);
        ringValues.push(j === 1 ? "0.5" : "0");
      }
    });
  });
  ringTimes.push(1);
  ringValues.push("0");

  return (
    <>
    <MobileFlow />
    <div
      style={{ maxWidth: "calc((100svh - var(--nav) - 250px - 8vh) * 2.04)" }}
      className="hub marks relative mx-auto hidden w-full rounded-[2px] border border-rule bg-card shadow-[0_30px_60px_-38px_rgba(22,20,15,0.4)] md:block"
      data-paused={paused ? "1" : "0"}
      onPointerLeave={() => setHover(null)}
    >
      <svg
        ref={svg}
        viewBox={`0 0 ${W} ${H}`}
        className="block h-auto w-full"
        role="img"
        aria-label="Session replay, API requests, traces, logs and AI calls flow into apiLens, which opens the incident, sends the fix to GitHub as a pull request that is merged, and tells Slack"
      >
        <defs>
          {NODES.map((n) => (
            <path key={n.id} id={`hub-${n.id}`} d={pathOf(n)} />
          ))}
          <radialGradient id="hub-glow">
            <stop offset="0" stopColor="var(--ink)" stopOpacity="0.07" />
            <stop offset="1" stopColor="var(--ink)" stopOpacity="0" />
          </radialGradient>
        </defs>

        <text x={40} y={36} fontSize={10.5} fill="var(--muted)" letterSpacing="0.08em" style={{ fontFamily: "var(--font-geist-mono), monospace" }}>
          WHAT YOUR APP SENDS
        </text>
        <text x={W - 40} y={36} textAnchor="end" fontSize={10.5} fill="var(--muted)" letterSpacing="0.08em" style={{ fontFamily: "var(--font-geist-mono), monospace" }}>
          WHAT YOU GET
        </text>

        <circle cx={C.x} cy={C.y} r={150} fill="url(#hub-glow)" />
        {NODES.map((n) => {
          const on = hover === n.id;
          return (
            <g key={n.id} opacity={hover && !on ? 0.35 : 1} style={{ transition: "opacity 0.2s" }}>
              <use
                href={`#hub-${n.id}`}
                fill="none"
                stroke={n.out ? "var(--green)" : "var(--ink)"}
                strokeOpacity={on ? 0.55 : n.out ? 0.3 : 0.16}
                strokeWidth={on ? 1.5 : 1}
                vectorEffect="non-scaling-stroke"
                style={{ transition: "stroke-opacity 0.2s" }}
              />
              {/* the wire is live: small dashes flow toward the hub, or out of it to GitHub and Slack */}
              {!reduced && (
                <use
                  href={`#hub-${n.id}`}
                  className={n.out ? "hub-flow hub-flow-out" : "hub-flow"}
                  fill="none"
                  stroke={n.out ? "var(--green)" : n.tone === "bad" ? "var(--red)" : "var(--ink)"}
                  strokeOpacity={on ? 0.8 : 0.4}
                  strokeWidth={1.4}
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              )}
            </g>
          );
        })}

        {/* hub */}
        <circle cx={C.x} cy={C.y} r={HUB + 12} fill="none" stroke="var(--ink)" strokeOpacity={0} strokeWidth={1.5}>
          {!reduced && <animate attributeName="stroke-opacity" dur={`${LOOP}s`} repeatCount="indefinite" keyTimes={ringTimes.join(";")} values={ringValues.join(";")} />}
        </circle>
        <circle cx={C.x} cy={C.y} r={HUB} fill="var(--paper)" stroke="var(--ink)" strokeOpacity={0.16} />
        <image href="/brand/eagle-light-128.png" x={C.x - 33} y={C.y - 34} width={66} height={66} />
        <text x={C.x} y={C.y + HUB + 24} textAnchor="middle" fontSize={15} fontWeight={700} fill="var(--ink)" style={{ fontFamily: "var(--font-chakra-petch), sans-serif", letterSpacing: "-0.005em" }}>
          apiLens
        </text>
        <text x={C.x} y={C.y + HUB + 42} textAnchor="middle" fontSize={10.5} fill="var(--muted)" style={{ fontFamily: "var(--font-geist-mono), monospace" }}>
          everything linked to one request
        </text>

        {/* incident state above the hub: opened, then resolved */}
        {!reduced && (
          <Show from={OPEN[0]} to={OPEN[1]} reduced={false}>
            <g transform={`translate(${C.x},${C.y - HUB - 30})`}>
              <Chip text="Checkout is broken" tone="bad" strong />
            </g>
          </Show>
        )}
        <Show from={DONE[0]} to={DONE[1]} reduced={reduced}>
          <g transform={`translate(${C.x},${C.y - HUB - 30})`}>
            <Chip text="Fixed in 11 minutes" tone="ok" strong />
          </g>
        </Show>

        {/* sources and destinations */}
        {NODES.map((n) => {
          const logos = n.logos ?? [];
          const size = logos.length > 1 ? 18 : 24;
          const w = logos.length > 1 ? 58 : 46;
          return (
            <g key={n.id} transform={`translate(${n.x},${n.y})`}>
              <rect x={-w / 2} y={-23} width={w} height={46} rx={11} fill="var(--card)" stroke={n.out ? "var(--green)" : "var(--ink)"} strokeOpacity={n.out ? 0.4 : 0.12} />
              {n.icon ? (
                <path d={n.icon} transform="translate(-12,-12)" fill="none" stroke="var(--ink)" strokeWidth={1.6} strokeLinejoin="round" strokeLinecap="round" />
              ) : (
                logos.map((l, i) => (
                  <g key={l} transform={`translate(${-(logos.length * size + (logos.length - 1) * 4) / 2 + i * (size + 4)},${-size / 2})`}>
                    <Logo name={l} size={size} />
                  </g>
                ))
              )}
              <text y={40} textAnchor="middle" fontSize={11.5} fill="var(--muted)" style={{ fontFamily: "var(--font-geist), sans-serif" }}>
                {n.label}
              </text>
            </g>
          );
        })}

        {/* packets on top */}
        {!reduced &&
          PACKETS.map((p, i) => {
            const t0 = r3(p.start / LOOP);
            const t1 = r3((p.start + p.travel) / LOOP);
            const out = byId[p.node].out;
            return (
              <g key={i} opacity={0}>
                <animate attributeName="opacity" dur={`${LOOP}s`} repeatCount="indefinite" keyTimes={`0;${t0};${r3(t0 + 0.01)};${r3(t1 - 0.01)};${t1};1`} values="0;0;1;1;0;0" />
                <animateMotion
                  dur={`${LOOP}s`}
                  repeatCount="indefinite"
                  calcMode="spline"
                  keyPoints={out ? "1;1;0;0" : "0;0;1;1"}
                  keyTimes={`0;${t0};${t1};1`}
                  keySplines={`0 0 1 1;${EASE};0 0 1 1`}
                >
                  <mpath href={`#hub-${p.node}`} />
                </animateMotion>
                <circle r={6} fill={p.tone === "bad" ? "var(--red)" : p.tone === "ok" || out ? "var(--green)" : "var(--ink)"} opacity={0.12} />
                <circle r={3} fill={p.tone === "bad" ? "var(--red)" : p.tone === "ok" || out ? "var(--green)" : "var(--ink)"} />
              </g>
            );
          })}

        {/* the messages, pinned beside their source so they can be read */}
        {NODES.map((n) => (
          <PinnedChip key={n.id} n={n} reduced={reduced} dim={!!hover && hover !== n.id} />
        ))}
      </svg>
      {/* hover or focus a source for the details behind its message */}
      {NODES.map((n) => {
        const b = chipBox(n);
        const tile = (n.logos?.length ?? 1) > 1 ? 58 : 46;
        const left = Math.min(b.x, n.x - tile / 2);
        const right = Math.max(b.x + b.w, n.x + tile / 2);
        const below = n.y < H * 0.6;
        return (
          <div
            key={n.id}
            className="absolute"
            style={{ left: `${(left / W) * 100}%`, width: `${((right - left) / W) * 100}%`, top: `${((n.y - 26) / H) * 100}%`, height: `${(70 / H) * 100}%` }}
          >
            <button
              type="button"
              aria-describedby={`hub-tip-${n.id}`}
              aria-label={`${n.label}: ${n.msg}`}
              className="block h-full w-full cursor-default rounded-[10px] focus-visible:outline-offset-0"
              onPointerEnter={() => setHover(n.id)}
              onFocus={() => setHover(n.id)}
              onBlur={() => setHover(null)}
            />
            <div
              id={`hub-tip-${n.id}`}
              role="tooltip"
              data-open={hover === n.id ? "1" : "0"}
              className={`hub-tip pointer-events-none absolute z-10 w-[280px] rounded-[10px] border border-rule bg-card p-3.5 shadow-[0_18px_40px_-18px_rgba(22,20,15,0.35)] ${n.out ? "right-0" : "left-0"} ${below ? "top-[calc(100%+4px)] origin-top" : "bottom-[calc(100%+4px)] origin-bottom"}`}
            >
              <p className="flex items-center gap-2 font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-muted">
                <i className={`block h-1.5 w-1.5 rounded-full ${n.tone === "bad" ? "bg-red" : n.tone === "ok" ? "bg-green" : "bg-ink"}`} />
                {n.label} · {n.detail.title}
              </p>
              <dl className="mt-2.5 grid grid-cols-[72px_minmax(0,1fr)] gap-x-3 gap-y-1.5 text-[12.5px] leading-[1.4]">
                {n.detail.rows.map(([k, v]) => (
                  <div key={k} className="contents">
                    <dt className="font-mono text-[11px] text-muted">{k}</dt>
                    <dd className="text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        );
      })}
    </div>
    </>
  );
}

const IN: { logos?: LogoName[]; icon?: string; label: string; what: string; bad?: boolean }[] = [
  { logos: ["safari"], label: "What users do", what: "user taps “Place order”" },
  { logos: ["python", "node"], label: "API calls", what: "checkout failed (error 500)", bad: true },
  { logos: ["otel"], label: "Each step", what: "database waited 5 s" },
  { icon: "M5 5h14v14H5zM8 9h8M8 12.5h8M8 16h5", label: "Logs", what: "error: database too slow", bad: true },
  { logos: ["anthropic", "gemini"], label: "AI calls", what: "AI call took 3.9 s" },
];
const OUT: { logos: LogoName[]; label: string; what: string }[] = [
  { logos: ["github"], label: "GitHub", what: "fix sent → merged" },
  { logos: ["slack"], label: "Slack", what: "team alerted → all clear" },
];

function Tile({ logos, icon }: { logos?: LogoName[]; icon?: string }) {
  return (
    <span className="flex h-9 min-w-9 shrink-0 items-center justify-center gap-1 rounded-[9px] border border-rule bg-card px-1.5">
      {icon ? (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
          <path d={icon} />
        </svg>
      ) : (
        logos?.map((l) => <Logo key={l} name={l} size={logos.length > 1 ? 15 : 18} />)
      )}
    </span>
  );
}

/** Phones: the same story, top to bottom, at a size you can read. */
function MobileFlow() {
  return (
    <div className="flex flex-col items-stretch rounded-[12px] border border-rule bg-card p-4 shadow-[0_30px_60px_-38px_rgba(22,20,15,0.4)] md:hidden">
      <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-muted">What your app sends</p>
      <ul className="mt-2 flex flex-col divide-y divide-rule">
        {IN.map((r) => (
          <li key={r.label} className="flex items-center gap-3 py-2">
            <Tile logos={r.logos} icon={r.icon} />
            <span className="min-w-0 flex-1">
              <span className="block text-[13.5px] font-medium">{r.label}</span>
              <span className={`block truncate font-mono text-[11px] ${r.bad ? "text-red" : "text-muted"}`}>{r.what}</span>
            </span>
          </li>
        ))}
      </ul>
      <span aria-hidden="true" className="flow-down mx-auto my-1 block h-8 w-px text-ink/40" />
      <div className="flex flex-col items-center gap-2">
        <span className="rounded-[6px] bg-red px-2 py-0.5 font-mono text-[11px] font-semibold text-white">Checkout is broken</span>
        <span className="flex h-16 w-16 items-center justify-center rounded-full border border-rule bg-paper">
          <Eagle size={44} />
        </span>
        <Wordmark size={15} label />
        <span className="font-mono text-[10.5px] text-muted">everything linked to one request</span>
      </div>
      <span aria-hidden="true" className="flow-down mx-auto my-1 block h-8 w-px text-green" />
      <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-muted">What you get</p>
      <ul className="mt-2 flex flex-col divide-y divide-rule">
        {OUT.map((r) => (
          <li key={r.label} className="flex items-center gap-3 py-2">
            <Tile logos={r.logos} />
            <span className="min-w-0 flex-1">
              <span className="block text-[13.5px] font-medium">{r.label}</span>
              <span className="block truncate font-mono text-[11px] text-green">{r.what}</span>
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-3 rounded-[8px] bg-green-bg px-3 py-2 text-center font-mono text-[11.5px] font-medium text-green">Fixed in 11 minutes</p>
    </div>
  );
}
