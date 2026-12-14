"use client";

import { useEffect, useRef, useState } from "react";
import { Logo, type LogoName } from "./logos";

/**
 * C2 · Correlate: every source of one request flows into APILens and is linked there.
 * Inline SVG on a 960 × 440 stage; packets ride the paths with SMIL animateMotion on one shared
 * loop, so arrival times are known and the hub can pulse in step. Paused off screen; static
 * under reduced motion.
 */

const W = 960;
const H = 440;
const C = { x: 480, y: 214 };
const HUB = 52;
const LOOP = 12;

type Node = { id: string; label: string; logo: LogoName; x: number; y: number; out?: boolean };
/** Deliberately uneven: no clock-face spokes. */
const NODES: Node[] = [
  { id: "replay", label: "Session replay", logo: "safari", x: 150, y: 62 },
  { id: "py", label: "Python", logo: "python", x: 74, y: 212 },
  { id: "node", label: "Node.js", logo: "node", x: 138, y: 342 },
  { id: "java", label: "Java", logo: "java", x: 330, y: 380 },
  { id: "pg", label: "PostgreSQL", logo: "postgres", x: 640, y: 374 },
  { id: "otel", label: "OpenTelemetry", logo: "otel", x: 800, y: 62 },
  { id: "gh", label: "Deploys", logo: "github", x: 884, y: 214 },
  { id: "slack", label: "Slack", logo: "slack", x: 826, y: 338, out: true },
];

type Pt = readonly [number, number];
/** A cubic that leaves the node horizontally and meets the hub on its rim. */
function curve(n: Node): [Pt, Pt, Pt, Pt] {
  const a = Math.atan2(n.y - C.y, n.x - C.x);
  const end: Pt = [C.x + Math.cos(a) * (HUB + 6), C.y + Math.sin(a) * (HUB + 6)];
  const c1: Pt = [n.x + (end[0] - n.x) * 0.55, n.y];
  const c2: Pt = [C.x + Math.cos(a) * (HUB + 110), C.y + Math.sin(a) * (HUB + 34)];
  return [[n.x, n.y], c1, c2, end];
}
/** Rounded so the server and the browser print the same path (no hydration mismatch). */
const q = (v: number) => Math.round(v * 100) / 100;
const pathOf = (n: Node) => {
  const [p0, c1, c2, p1] = curve(n).map(([x, y]) => [q(x), q(y)] as const);
  return `M${p0[0]},${p0[1]} C${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${p1[0]},${p1[1]}`;
};
function at(n: Node, t: number): Pt {
  const [p0, c1, c2, p1] = curve(n);
  const u = 1 - t;
  const f = (i: 0 | 1) => u * u * u * p0[i] + 3 * u * u * t * c1[i] + 3 * u * t * t * c2[i] + t * t * t * p1[i];
  return [q(f(0)), q(f(1))];
}

type Packet = { node: string; text?: string; tone?: "bad" | "ok"; start: number; travel: number };
/** One incident, in order: the tap, the 500, the slow span, the error, the deploy, then the page goes out. */
const PACKETS: Packet[] = [
  { node: "replay", text: "tap “Place order”", start: 0, travel: 2.6 },
  { node: "node", text: "POST /v1/checkout 500", tone: "bad", start: 0.9, travel: 2.3 },
  { node: "otel", text: "span 5,006 ms", start: 1.7, travel: 2.8 },
  { node: "pg", text: "ERROR QueryCanceled", tone: "bad", start: 2.6, travel: 2.4 },
  { node: "gh", text: "deploy v2.41.1", start: 3.9, travel: 2.9 },
  { node: "py", start: 5.3, travel: 2.1 },
  { node: "java", start: 6.4, travel: 2.5 },
  { node: "slack", text: "#incidents · paged", tone: "ok", start: 7.6, travel: 2.7 },
  { node: "otel", start: 9.2, travel: 1.9 },
  { node: "replay", start: 10, travel: 1.8 },
];
const EASE = "0.45 0 0.2 1";
const r3 = (n: number) => Math.round(n * 1000) / 1000;

function Chip({ text, tone }: { text: string; tone?: "bad" | "ok" }) {
  const w = text.length * 6.15 + 22;
  const c = tone === "bad" ? "var(--red)" : tone === "ok" ? "var(--green)" : "var(--ink)";
  return (
    <g transform={`translate(${-w / 2},-11)`}>
      <rect width={w} height={22} rx={6} fill="var(--card)" stroke={c} strokeOpacity={tone ? 0.45 : 0.18} />
      <circle cx={10} cy={11} r={2.5} fill={c} />
      <text x={17} y={14.6} fontSize={10.5} fill="var(--ink)" style={{ fontFamily: "var(--font-geist-mono), monospace" }}>
        {text}
      </text>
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
  const arrivals = PACKETS.map((p) => r3((p.start + p.travel) / LOOP)).sort((a, b) => a - b);
  // Each arrival: rise in ~120 ms, decay over ~700 ms, never past the next arrival (keyTimes must increase).
  const ringTimes = [0];
  const ringValues = ["0"];
  arrivals.forEach((t, i) => {
    const next = arrivals[i + 1] ?? 1;
    const keys = [t - 0.002, t + 0.01, Math.min(t + 0.06, next - 0.006)].map(r3);
    keys.forEach((k, j) => {
      if (k > ringTimes[ringTimes.length - 1] && k < 1) {
        ringTimes.push(k);
        ringValues.push(j === 1 ? "0.5" : "0");
      }
    });
  });
  ringTimes.push(1);
  ringValues.push("0");

  return (
    <div className="rounded-[12px] border border-rule bg-card shadow-[0_30px_60px_-38px_rgba(22,20,15,0.4)]">
      <svg
        ref={svg}
        viewBox={`0 0 ${W} ${H}`}
        className="block h-auto w-full"
        role="img"
        aria-label="The session, the request, the trace, the logs and the deploy of one request all flow into APILens and are linked there"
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

        <circle cx={C.x} cy={C.y} r={150} fill="url(#hub-glow)" />
        {NODES.map((n) => (
          <use key={n.id} href={`#hub-${n.id}`} fill="none" stroke="var(--ink)" strokeOpacity={0.2} strokeWidth={1} vectorEffect="non-scaling-stroke" />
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
          one request · req_8f2a1c
        </text>

        {/* sources */}
        {NODES.map((n) => (
          <g key={n.id} transform={`translate(${n.x},${n.y})`}>
            <rect x={-23} y={-23} width={46} height={46} rx={11} fill="var(--card)" stroke="var(--ink)" strokeOpacity={0.12} />
            <g transform="translate(-12,-12)">
              <Logo name={n.logo} size={24} />
            </g>
            <text y={40} textAnchor="middle" fontSize={11.5} fill="var(--muted)" style={{ fontFamily: "var(--font-geist), sans-serif" }}>
              {n.label}
            </text>
          </g>
        ))}
        {!reduced &&
          PACKETS.map((p, i) => {
            const t0 = r3(p.start / LOOP);
            const t1 = r3((p.start + p.travel) / LOOP);
            const out = byId[p.node].out;
            return (
              <g key={i} opacity={0}>
                <animate
                  attributeName="opacity"
                  dur={`${LOOP}s`}
                  repeatCount="indefinite"
                  keyTimes={`0;${t0};${r3(t0 + 0.01)};${r3(t1 - 0.01)};${t1};1`}
                  values="0;0;1;1;0;0"
                />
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
          PACKETS.filter((p) => p.text).map((p) => {
            const [x, y] = at(byId[p.node], 0.55);
            return (
              <g key={p.node} transform={`translate(${x},${y})`}>
                <Chip text={p.text as string} tone={p.tone} />
              </g>
            );
          })}

      </svg>
    </div>
  );
}
