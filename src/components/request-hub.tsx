"use client";

import { useEffect, useRef, useState } from "react";
import { Eagle, Logo, type LogoName } from "./logos";

/**
 * C2 · Correlate, told left to right: signals of one request flow into APILens (replay, API
 * requests, traces, logs, AI calls), it opens the incident, and the fix goes out the other side
 * (a pull request on GitHub, merged; Slack told). One SVG on a 960 × 450 stage; packets ride the
 * paths with SMIL animateMotion on one shared loop. Paused off screen; static under reduced motion.
 */

const W = 960;
const H = 470;
const C = { x: 480, y: 244 };
const HUB = 52;
const LOOP = 12;

type Node = { id: string; label: string; logos?: LogoName[]; icon?: string; x: number; y: number; out?: boolean };
/** Signals in on the left (uneven on purpose), the fix out on the right. */
const NODES: Node[] = [
  { id: "replay", label: "User sessions", logos: ["safari"], x: 150, y: 78 },
  { id: "api", label: "API calls", logos: ["python", "node"], x: 104, y: 162 },
  { id: "trace", label: "Traces", logos: ["otel"], x: 152, y: 246 },
  { id: "logs", label: "Logs", icon: "M5 5h14v14H5zM8 9h8M8 12.5h8M8 16h5", x: 108, y: 330 },
  { id: "ai", label: "AI calls", logos: ["anthropic", "gemini"], x: 156, y: 410 },
  { id: "gh", label: "GitHub", logos: ["github"], x: 826, y: 162, out: true },
  { id: "slack", label: "Slack", logos: ["slack"], x: 826, y: 330, out: true },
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
function at(n: Node, t: number): Pt {
  const [p0, c1, c2, p1] = curve(n);
  const u = 1 - t;
  const f = (i: 0 | 1) => u * u * u * p0[i] + 3 * u * u * t * c1[i] + 3 * u * t * t * c2[i] + t * t * t * p1[i];
  return [q(f(0)), q(f(1))];
}

type Packet = { node: string; text?: string; tone?: "bad" | "ok"; start: number; travel: number };
/** One incident: the signals arrive, the incident opens, the fix goes out, it merges, Slack hears. */
const PACKETS: Packet[] = [
  { node: "replay", text: "user taps “Place order”", start: 0, travel: 2.4 },
  { node: "api", text: "checkout failed · 500", tone: "bad", start: 0.7, travel: 2.3 },
  { node: "trace", text: "database waited 5 s", start: 1.4, travel: 2.4 },
  { node: "logs", text: "error: query timed out", tone: "bad", start: 2.1, travel: 2.3 },
  { node: "ai", text: "AI call took 3.9 s", start: 2.8, travel: 2.3 },
  { node: "api", start: 3.6, travel: 1.9 },
  { node: "gh", text: "fix opened · PR #418", start: 6.1, travel: 2.0 },
  { node: "slack", text: "team alerted", start: 6.7, travel: 2.0 },
  { node: "gh", text: "fix merged", tone: "ok", start: 9.0, travel: 1.9 },
  { node: "slack", text: "all clear", tone: "ok", start: 9.6, travel: 1.9 },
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

  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    const io = new IntersectionObserver(
      ([e]) => {
        const s = svg.current;
        if (!s || typeof s.pauseAnimations !== "function") return;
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
    <div className="hidden rounded-[12px] border border-rule bg-card shadow-[0_30px_60px_-38px_rgba(22,20,15,0.4)] md:block">
      <svg
        ref={svg}
        viewBox={`0 0 ${W} ${H}`}
        className="block h-auto w-full"
        role="img"
        aria-label="Session replay, API requests, traces, logs and AI calls flow into APILens, which opens the incident, sends the fix to GitHub as a pull request that is merged, and tells Slack"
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
          WHAT COMES IN
        </text>
        <text x={W - 40} y={36} textAnchor="end" fontSize={10.5} fill="var(--muted)" letterSpacing="0.08em" style={{ fontFamily: "var(--font-geist-mono), monospace" }}>
          WHAT GOES OUT
        </text>

        <circle cx={C.x} cy={C.y} r={150} fill="url(#hub-glow)" />
        {NODES.map((n) => (
          <use
            key={n.id}
            href={`#hub-${n.id}`}
            fill="none"
            stroke={n.out ? "var(--green)" : "var(--ink)"}
            strokeOpacity={n.out ? 0.35 : 0.2}
            strokeWidth={1}
            strokeDasharray={n.out ? "4 4" : undefined}
            vectorEffect="non-scaling-stroke"
          />
        ))}

        {/* hub */}
        <circle cx={C.x} cy={C.y} r={HUB + 12} fill="none" stroke="var(--ink)" strokeOpacity={0} strokeWidth={1.5}>
          {!reduced && <animate attributeName="stroke-opacity" dur={`${LOOP}s`} repeatCount="indefinite" keyTimes={ringTimes.join(";")} values={ringValues.join(";")} />}
        </circle>
        <circle cx={C.x} cy={C.y} r={HUB} fill="var(--paper)" stroke="var(--ink)" strokeOpacity={0.16} />
        <image href="/brand/eagle-light-128.png" x={C.x - 33} y={C.y - 34} width={66} height={66} />
        <text x={C.x} y={C.y + HUB + 24} textAnchor="middle" fontSize={15} fontWeight={700} fill="var(--ink)" style={{ fontFamily: "var(--font-space-grotesk), sans-serif", letterSpacing: "0.03em" }}>
          APILens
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
                {p.text ? <Chip text={p.text} tone={p.tone} /> : <circle r={2.6} fill="var(--ink)" opacity={0.5} />}
              </g>
            );
          })}

        {reduced &&
          PACKETS.filter((p) => p.text)
            .filter((p, i, all) => all.findIndex((x) => x.node === p.node) === i)
            .map((p) => {
              const [x, y] = at(byId[p.node], 0.5);
              return (
                <g key={p.node} transform={`translate(${x},${y})`}>
                  <Chip text={p.text as string} tone={p.tone} />
                </g>
              );
            })}
      </svg>
    </div>
    </>
  );
}

const IN: { logos?: LogoName[]; icon?: string; label: string; what: string; bad?: boolean }[] = [
  { logos: ["safari"], label: "User sessions", what: "user taps “Place order”" },
  { logos: ["python", "node"], label: "API calls", what: "checkout failed · 500", bad: true },
  { logos: ["otel"], label: "Traces", what: "database waited 5 s" },
  { icon: "M5 5h14v14H5zM8 9h8M8 12.5h8M8 16h5", label: "Logs", what: "error: query timed out", bad: true },
  { logos: ["anthropic", "gemini"], label: "AI calls", what: "AI call took 3.9 s" },
];
const OUT: { logos: LogoName[]; label: string; what: string }[] = [
  { logos: ["github"], label: "GitHub", what: "fix opened → merged" },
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
      <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-muted">What comes in</p>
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
        <span className="font-display text-[15px] font-bold tracking-[0.03em]">APILens</span>
        <span className="font-mono text-[10.5px] text-muted">everything linked to one request</span>
      </div>
      <span aria-hidden="true" className="flow-down mx-auto my-1 block h-8 w-px text-green" />
      <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-muted">What goes out</p>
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
