"use client";

import { useState } from "react";
import { Eagle, Logo, type LogoName } from "./logos";
import { PlayOnView } from "./play-on-view";
import "./evidence-flow.css";

/**
 * How it works, "Signals into one line": what your app sends on the left, the apiLens eagle in the
 * middle, the fix and the team on the right.
 *
 * Plays once: a short beam per path → the cause, then the outputs. Hover a source to read what it
 * told apiLens about the checkout.
 */

const W = 960;
const H = 262;
const C = { x: 480, y: 128 };
const LOGS_ICON = "M5 5h14v14H5zM8 9h8M8 12.5h8M8 16h5";

type Item = { id: string; label: string; sub?: string; logos?: LogoName[]; icon?: string; y: number; detail: string };

/** What your app sends. */
const IN: Item[] = [
  { id: "users", label: "What users do", logos: ["safari"], y: 52, detail: "A shopper tapped Place order and waited 5 s for an error." },
  { id: "api", label: "API calls", logos: ["python", "node"], y: 90, detail: "The checkout call failed 30 times in 10 minutes." },
  { id: "steps", label: "Each step", logos: ["otel"], y: 128, detail: "Saving the order waited 5 s on the database." },
  { id: "logs", label: "Logs", icon: LOGS_ICON, y: 166, detail: "The payments code gave up waiting for the database." },
  { id: "ai", label: "AI calls", logos: ["anthropic", "gemini"], y: 204, detail: "The fraud check was slow, but it was not the cause." },
];
const OUT: Item[] = [
  { id: "gh", label: "GitHub", sub: "Fix ready to review", logos: ["github"], y: 88, detail: "A two line change, checked against the failed checkout." },
  { id: "slack", label: "Slack", sub: "Team told", logos: ["slack"], y: 168, detail: "Your team heard it broke, and then that it was fixed." },
];

/** Where paths start and end, in viewBox units. */
const IN_X0 = 296;
const IN_X1 = C.x - 46;
const OUT_X0 = C.x + 46;
const OUT_X1 = 664;

const inPath = (it: Item, i: number) => {
  const ey = C.y + (i - 3) * 5;
  return `M${IN_X0},${it.y} C${IN_X0 + 80},${it.y} ${IN_X1 - 70},${ey} ${IN_X1},${ey}`;
};
const outPath = (it: Item, i: number) => {
  const sy = C.y + (i === 0 ? -5 : 5);
  return `M${OUT_X0},${sy} C${OUT_X0 + 70},${sy} ${OUT_X1 - 70},${it.y} ${OUT_X1},${it.y}`;
};

/** Seconds: the paths one after another → the cause → the outputs. */
const STEP = 0.26;
const TRAVEL = 0.5;
const CAUSE_AT = (IN.length - 1) * STEP + TRAVEL + 0.1;
const OUT_AT = CAUSE_AT;

const v = (d: number) => ({ ["--d" as string]: `${Math.round(d * 100) / 100}s` }) as React.CSSProperties;

/** Logos as HTML, for the phone layout. */
function Logos({ it, size }: { it: Item; size: number }) {
  if (it.icon)
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="var(--ink)" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
        <path d={it.icon} />
      </svg>
    );
  return (
    <>
      {it.logos?.map((l) => (
        <Logo key={l} name={l} size={size} />
      ))}
    </>
  );
}

/** Logos drawn inside the SVG, right-aligned to x so every label starts on one line. */
function SvgLogos({ it, x, y, size }: { it: Item; x: number; y: number; size: number }) {
  const n = it.icon ? 1 : (it.logos?.length ?? 0);
  const gap = 5;
  const total = n * size + (n - 1) * gap;
  return (
    <g transform={`translate(${x - total},${y - size / 2})`}>
      {it.icon ? (
        <path d={it.icon} transform={`scale(${size / 24})`} fill="none" stroke="var(--ink)" strokeWidth={1.6 * (24 / size)} strokeLinejoin="round" strokeLinecap="round" />
      ) : (
        it.logos?.map((l, i) => (
          <g key={l} transform={`translate(${i * (size + gap)},0)`}>
            <Logo name={l} size={size} />
          </g>
        ))
      )}
    </g>
  );
}

/** The one line under the diagram: the cause, or what the hovered source said. */
function Cause({ hover }: { hover: Item | null }) {
  return (
    <div className="grid place-items-center px-6 text-center">
      <div className="o3-line col-start-1 row-start-1 grid place-items-center" style={v(CAUSE_AT)}>
        <p
          aria-hidden={!!hover}
          className="serif col-start-1 row-start-1 text-[clamp(19px,min(1.9vw,3vh),26px)] leading-[1.25] text-ink transition-opacity duration-200"
          style={{ opacity: hover ? 0 : 1 }}
        >
          The database waited 5&nbsp;s. <span className="text-green">The fix is ready.</span>
        </p>
        <p
          aria-live="polite"
          className="col-start-1 row-start-1 text-[clamp(14px,min(1.2vw,2vh),16px)] leading-[1.4] text-muted transition-opacity duration-200"
          style={{ opacity: hover ? 1 : 0 }}
        >
          {hover ? (
            <>
              <span className="text-ink">{hover.label}.</span> {hover.detail}
            </>
          ) : null}
        </p>
      </div>
    </div>
  );
}

export function EvidenceFlow() {
  const [hoverId, setHoverId] = useState<string | null>(null);
  const hover = [...IN, ...OUT].find((n) => n.id === hoverId) ?? null;
  const dim = (id: string) => ({ opacity: hoverId && hoverId !== id ? 0.3 : 1, transition: "opacity 0.2s" });
  const node = (it: Item) => ({
    onPointerEnter: () => setHoverId(it.id),
    onFocus: () => setHoverId(it.id),
    onBlur: () => setHoverId(null),
    tabIndex: 0,
    role: "button",
    "aria-label": `${it.label}: ${it.detail}`,
    className: "o3-node",
  });

  return (
    <PlayOnView className="o3">
      {/* wide screens: the diagram */}
      <div className="marks relative hidden rounded-[2px] border border-rule bg-card md:block" onPointerLeave={() => setHoverId(null)}>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="mx-auto block w-full"
          style={{ height: "clamp(168px, calc((100svh - var(--nav) - 362px) * 0.76), 305px)" }}
          role="img"
          aria-label="What users do, API calls, each step, logs and AI calls flow into apiLens. apiLens sends a fix to GitHub for review and tells your team on Slack."
        >
          {/* the paths: a hairline at rest, a short beam that runs once */}
          {IN.map((it, i) => (
            <g key={it.id} style={dim(it.id)}>
              <path d={inPath(it, i)} className="o3-wire" style={v(i * STEP + TRAVEL)} />
              <path d={inPath(it, i)} pathLength={1} className="o3-beam" style={v(i * STEP)} />
            </g>
          ))}
          {OUT.map((it, i) => (
            <g key={it.id} style={dim(it.id)}>
              <path d={outPath(it, i)} className="o3-wire o3-wire-out" style={v(OUT_AT + i * STEP + TRAVEL)} />
              <path d={outPath(it, i)} pathLength={1} className="o3-beam o3-beam-out" style={v(OUT_AT + i * STEP)} />
            </g>
          ))}

          {/* apiLens */}
          <image href="/brand/eagle-light-128.png" x={C.x - 34} y={C.y - 38} width={68} height={68} />
          <text x={C.x} y={C.y + 56} textAnchor="middle" fontSize={16} className="brand-word" fill="var(--ink)">
            apiLens
          </text>

          <text x={96} y={24} fontSize={12.5} fill="var(--muted)" className="o3-label">
            From your app
          </text>

          {/* sources */}
          {IN.map((it) => (
            <g key={it.id} {...node(it)} style={dim(it.id)}>
              <rect x={96} y={it.y - 24} width={IN_X0 - 90} height={48} fill="transparent" />
              <SvgLogos it={it} x={160} y={it.y} size={20} />
              <text x={176} y={it.y + 5.5} fontSize={16.5} fill="var(--ink)" className="o3-label">
                {it.label}
              </text>
              <circle cx={IN_X0} cy={it.y} r={2.2} fill="var(--ink)" opacity={0.4} />
            </g>
          ))}

          {/* outcomes */}
          {OUT.map((it, i) => (
            <g key={it.id} {...node(it)}>
              <g className="o3-out" style={v(OUT_AT + i * STEP + TRAVEL - 0.08)}>
                <g style={dim(it.id)}>
                  <rect x={OUT_X1 - 6} y={it.y - 26} width={220} height={52} fill="transparent" />
                  <circle cx={OUT_X1} cy={it.y} r={2.2} fill="var(--green)" />
                  <SvgLogos it={it} x={OUT_X1 + 40} y={it.y} size={22} />
                  <text x={OUT_X1 + 54} y={it.y - 3} fontSize={16.5} fill="var(--ink)" className="o3-label">
                    {it.label}
                  </text>
                  <text x={OUT_X1 + 54} y={it.y + 17} fontSize={14.5} fill="var(--green)" className="o3-label">
                    {it.sub}
                  </text>
                </g>
              </g>
            </g>
          ))}
        </svg>
        <div className="pb-[clamp(18px,3.4vh,36px)]">
          <Cause hover={hover} />
        </div>
      </div>

      {/* phones: the same story, top to bottom */}
      <div className="marks relative rounded-[2px] border border-rule bg-card px-5 py-6 md:hidden">
        <ul className="mx-auto grid w-fit grid-cols-1 gap-3.5">
          {IN.map((it) => (
            <li key={it.id} className="flex items-center gap-3 text-[15px] text-ink">
              <span className="flex w-[44px] shrink-0 items-center justify-end gap-1.5">
                <Logos it={it} size={18} />
              </span>
              {it.label}
            </li>
          ))}
        </ul>
        <span aria-hidden="true" className="mx-auto my-5 block h-8 w-px bg-rule" />
        <div className="flex flex-col items-center gap-2">
          <Eagle size={52} />
          <span className="brand-word text-[15px]">apiLens</span>
        </div>
        <p className="serif mt-4 text-center text-[21px] leading-[1.25] text-ink">
          The database waited 5&nbsp;s. <span className="block text-green">The fix is ready.</span>
        </p>
        <span aria-hidden="true" className="mx-auto my-5 block h-8 w-px bg-rule" />
        <ul className="mx-auto grid w-fit grid-cols-1 gap-3.5">
          {OUT.map((it) => (
            <li key={it.id} className="flex items-center gap-3 text-[15px]">
              <span className="flex w-[44px] shrink-0 items-center justify-end">
                <Logos it={it} size={20} />
              </span>
              <span className="text-ink">{it.label}</span>
              <span className="text-green">{it.sub}</span>
            </li>
          ))}
        </ul>
      </div>
    </PlayOnView>
  );
}
