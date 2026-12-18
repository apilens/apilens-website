"use client";

import { useState } from "react";
import { siGooglecloud, siUbuntu, type SimpleIcon } from "simple-icons";
import { Eagle, Logo, type LogoName } from "./logos";
import { PlayOnView } from "./play-on-view";
import "./evidence-terminal.css";

/**
 * PARKED, not on the page yet (the user's call, 2026-12-18). The home page's "All the evidence, in
 * one place." uses EvidenceFlow (evidence-flow.tsx). This is the alternative the user asked to keep
 * ready: keep it in step with the incident story, and to switch to it, render <EvidenceTerminal />
 * in Overview (incident.tsx) in place of <EvidenceFlow />.
 *
 * How it works, "Evidence in, a terminal under the hawk": what your app sends on the left, your
 * machines on the right (apiLens reaches them over SSH, read-only, only after you allow it), the
 * apiLens eagle in the middle. Under it, the terminal where it looks inside the busy VM, and beside
 * that the pull request that comes out of it.
 *
 * Plays once in view: the app's lines light up one after another, then the machines' SSH lines,
 * then the SSH line down into the terminal, which types its commands and output line by line; the
 * pull request and the cause line come last. The lines keep flowing afterwards. Hover a source to
 * read what it told apiLens about the checkout.
 */

const W = 960;
const H = 432;
const C = { x: 480, y: 112 };
const LOGS_ICON = "M5 5h14v14H5zM8 9h8M8 12.5h8M8 16h5";
const REPLAY_ICON = "M3 5h18v14H3zM10 9.5v5l4.5-2.5z";

type Item = { id: string; label: string; sub?: string; bad?: boolean; logos?: LogoName[]; brands?: SimpleIcon[]; icon?: string; y: number; detail: string };

/** What your app sends. */
const IN: Item[] = [
  { id: "users", label: "What users do", icon: REPLAY_ICON, y: 52, detail: "A shopper tapped Place order and waited 5 s for an error." },
  { id: "api", label: "API calls", logos: ["python", "node"], y: 82, detail: "The checkout call failed 30 times in 10 minutes." },
  { id: "steps", label: "Traces", logos: ["otel"], y: 112, detail: "Saving the order waited 5 s for a database connection." },
  { id: "logs", label: "Logs", icon: LOGS_ICON, y: 142, detail: "The payments code gave up waiting for the database." },
  { id: "ai", label: "AI calls", logos: ["anthropic", "gemini"], y: 172, detail: "The fraud check was slow, but it was not the cause." },
];
/** Your machines: apiLens goes in over SSH, read-only, only after you allow it. */
const MACHINES: Item[] = [
  { id: "vm1", label: "checkout-vm-1", sub: "healthy", brands: [siGooglecloud, siUbuntu], y: 88, detail: "Quiet. Its checkouts went through." },
  { id: "vm2", label: "checkout-vm-2", sub: "stuck on a db lock", bad: true, brands: [siGooglecloud, siUbuntu], y: 136, detail: "Checkouts queued on a database lock, with 138 queries waiting." },
];
const PR = { id: "pr", label: "GitHub", detail: "Pull request #418 takes the payment before holding the item, checked against the failed checkout." };

/** The terminal under the hawk: what apiLens ran on the busy VM, and what it found. */
const TERM: { kind: "cmd" | "out" | "end"; text: string; note?: string }[] = [
  { kind: "cmd", text: "ssh checkout-vm-2", note: "read-only, allowed by you" },
  { kind: "cmd", text: "top -bn1 | head -3" },
  { kind: "out", text: "payments-worker  98% cpu, stuck on a db lock" },
  { kind: "cmd", text: 'psql -c "select count(*) from pg_locks where not granted"' },
  { kind: "out", text: "138 queries waiting on a lock" },
  { kind: "cmd", text: "grep -n select_for_update inventory/reserve.py" },
  { kind: "out", text: "86:    rows = select_for_update(cart.skus)" },
  { kind: "end", text: "cause: line 86 locks the stock rows while the payment runs" },
  { kind: "end", text: "fix: take the payment first, pull request #418 opened" },
];

/** Where paths start and end, in viewBox units. */
const SRC_X = 300;
const VM_X = 660;
const HAWK_R = 34;
const ROW2 = 222;
const TERM_BOX = { x: 75, y: ROW2, w: 476, line: 17 };
const PR_BOX = { x: 575, y: ROW2, w: 310, h: 156 };

const inPath = (it: Item, i: number) => {
  const ey = C.y - 12 + i * 5;
  return `M${SRC_X},${it.y} C${SRC_X + 90},${it.y} ${C.x - HAWK_R - 80},${ey} ${C.x - HAWK_R},${ey}`;
};
/** From apiLens out to each machine: it reaches in over SSH. */
const machinePath = (it: Item, i: number) => {
  const sy = C.y - 4 + i * 8;
  return `M${C.x + HAWK_R},${sy} C${C.x + HAWK_R + 70},${sy} ${VM_X - 70},${it.y} ${VM_X},${it.y}`;
};
const SSH_PATH = `M${C.x},${C.y + 52} V${TERM_BOX.y}`;
const OUT_PATH = `M${TERM_BOX.x + TERM_BOX.w},${ROW2 + 78} H${PR_BOX.x}`;

/** Seconds: app lines one after another → machine lines → SSH down → the terminal types → the PR → the cause. */
const STEP = 0.18;
const MACHINE_AT = IN.length * STEP + 0.2;
const SSH_AT = MACHINE_AT + MACHINES.length * STEP + 0.25;
const TYPE_AT = SSH_AT + 0.45;
const TYPE_STEP = 0.32;
const PR_AT = TYPE_AT + TERM.length * TYPE_STEP + 0.15;
const CAUSE_AT = PR_AT + 0.35;

const v = (d: number) => ({ ["--d" as string]: `${Math.round(d * 100) / 100}s` }) as React.CSSProperties;

/** Logos as HTML, for the phone layout. */
function Brand({ icon, size }: { icon: SimpleIcon; size: number }) {
  return (
    <svg role="img" aria-label={icon.title} viewBox="0 0 24 24" width={size} height={size} fill={`#${icon.hex}`}>
      <path d={icon.path} />
    </svg>
  );
}

function Logos({ it, size }: { it: Item; size: number }) {
  if (it.brands)
    return (
      <>
        {it.brands.map((b) => (
          <Brand key={b.slug} icon={b} size={size} />
        ))}
      </>
    );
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
  const n = it.icon ? 1 : (it.brands?.length ?? it.logos?.length ?? 0);
  const gap = 5;
  const total = n * size + (n - 1) * gap;
  return (
    <g transform={`translate(${x - total},${y - size / 2})`}>
      {it.brands ? (
        it.brands.map((b, i) => <path key={b.slug} d={b.path} fill={`#${b.hex}`} transform={`translate(${i * (size + gap)},0) scale(${size / 24})`} />)
      ) : it.icon ? (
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

/** One terminal line, coloured by what it is. */
function TermLine({ line }: { line: (typeof TERM)[number] }) {
  if (line.kind === "cmd")
    return (
      <>
        <tspan fill="var(--muted)">$ </tspan>
        <tspan fill="var(--ink)">{line.text}</tspan>
        {line.note ? <tspan fill="var(--green)">{`  (${line.note})`}</tspan> : null}
      </>
    );
  if (line.kind === "out") return <tspan fill="var(--red)">{`  ${line.text}`}</tspan>;
  return <tspan fill="var(--green)">{line.text}</tspan>;
}

/** The pull request card, drawn in the SVG. */
function PullRequest() {
  const { x, y, w, h } = PR_BOX;
  return (
    <g transform={`translate(${x},${y})`}>
      <rect width={w} height={h} rx={6} fill="var(--card)" stroke="var(--green)" strokeOpacity={0.45} />
      <g transform="translate(14,13)">
        <Logo name="github" size={18} />
      </g>
      <text x={42} y={27} fontSize={13} fill="var(--ink)" className="o3-label">
        Take the payment before holding the item
      </text>
      <text x={42} y={44} fontSize={12} fill="var(--muted)" className="o3-label">
        #418 by apiLens, into main
      </text>
      <rect x={14} y={54} width={w - 28} height={58} rx={3} fill="var(--paper)" />
      <text x={22} y={70} fontSize={11} fill="var(--red)" className="o3-mono">
        - rows = select_for_update(cart.skus)
      </text>
      <text x={22} y={86} fontSize={11} fill="var(--muted)" className="o3-mono" style={{ whiteSpace: "pre" }}>
        {"  charge = payment.capture(cart)"}
      </text>
      <text x={22} y={102} fontSize={11} fill="var(--green)" className="o3-mono">
        + rows = select_for_update(cart.skus)
      </text>
      <text x={14} y={137} fontSize={12} fill="var(--green)" className="o3-label">
        3 checks passed
      </text>
      <rect x={w - 120} y={121} width={106} height={24} rx={4} fill="var(--ink)" />
      <text x={w - 67} y={137} fontSize={12} textAnchor="middle" fill="var(--paper)" className="o3-label">
        Ready to review
      </text>
    </g>
  );
}

/** The one line under the diagram: the cause, or what the hovered source said. */
function Cause({ hover }: { hover: { label: string; detail: string } | null }) {
  return (
    <div className="o3-line grid place-items-center px-6 text-center" style={v(CAUSE_AT)}>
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
  );
}

export function EvidenceTerminal() {
  const [hoverId, setHoverId] = useState<string | null>(null);
  const hover = [...IN, ...MACHINES, PR].find((n) => n.id === hoverId) ?? null;
  const dim = (id: string) => ({ opacity: hoverId && hoverId !== id ? 0.3 : 1, transition: "opacity 0.2s" });
  const node = (it: { id: string; label: string; detail: string }) => ({
    onPointerEnter: () => setHoverId(it.id),
    onFocus: () => setHoverId(it.id),
    onBlur: () => setHoverId(null),
    tabIndex: 0,
    role: "button",
    "aria-label": `${it.label}: ${it.detail}`,
    className: "o3-node",
  });
  const termH = 40 + TERM.length * TERM_BOX.line;

  return (
    <PlayOnView className="o3">
      {/* wide screens: the diagram */}
      <div className="marks relative hidden rounded-[2px] border border-rule bg-card md:block" onPointerLeave={() => setHoverId(null)}>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="mx-auto block w-full"
          style={{ height: "clamp(340px, calc(100svh - var(--nav) - 360px), 560px)" }}
          role="img"
          aria-label="What users do, API calls, traces, logs and AI calls flow into apiLens, and so do your checkout VMs over SSH after you allow it. Under apiLens, a terminal shows it checking checkout-vm-2: payments-worker stuck on a database lock and 138 queries waiting. The cause is line 86 of inventory/reserve.py, which locks the stock rows while the payment runs. It opens pull request 418, which takes the payment before holding the item, ready for you to review."
        >
          {/* the app's lines, then the machines' SSH lines; they keep flowing once lit */}
          {IN.map((it, i) => (
            <g key={it.id} style={dim(it.id)}>
              <path d={inPath(it, i)} className="o3-wire" style={v(i * STEP)} />
            </g>
          ))}
          {MACHINES.map((it, i) => (
            <g key={it.id} style={dim(it.id)}>
              <path d={machinePath(it, i)} className="o3-wire o3-ssh" style={v(MACHINE_AT + i * STEP)} />
            </g>
          ))}
          <path d={SSH_PATH} className="o3-wire o3-ssh" style={v(SSH_AT)} />
          <g style={dim(PR.id)}>
            <path d={OUT_PATH} className="o3-wire o3-out-wire" style={v(PR_AT)} />
          </g>

          {/* apiLens */}
          <image href="/brand/eagle-light-128.png" x={C.x - 30} y={C.y - 32} width={60} height={60} />
          <text x={C.x} y={C.y + 42} textAnchor="middle" fontSize={13} className="brand-word" fill="var(--ink)" opacity={0.85}>
            apiLens
          </text>

          {/* the two stacks' captions, on one line */}
          <text x={96} y={24} fontSize={12} fill="var(--muted)" className="o3-label">
            From your app
          </text>
          <g transform={`translate(${VM_X + 12},14) scale(0.5)`} fill="none" stroke="var(--green)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="4" y="10" width="16" height="11" rx="2" />
            <path d="M8 10V7a4 4 0 0 1 7.75-1.4" />
          </g>
          <text x={VM_X + 28} y={24} fontSize={12} fill="var(--muted)" className="o3-label">
            Your machines, over SSH, read-only
          </text>

          {/* sources: your app on the left, your machines on the right */}
          {IN.map((it) => (
            <g key={it.id} {...node(it)} style={dim(it.id)}>
              <rect x={96} y={it.y - 14} width={SRC_X - 90} height={28} fill="transparent" />
              <SvgLogos it={it} x={160} y={it.y} size={16} />
              <text x={174} y={it.y + 5} fontSize={14} fill="var(--ink)" fillOpacity={0.82} className="o3-label">
                {it.label}
              </text>
              <circle cx={SRC_X} cy={it.y} r={2} fill="var(--ink)" opacity={0.4} />
            </g>
          ))}
          {MACHINES.map((it) => (
            <g key={it.id} {...node(it)} style={dim(it.id)}>
              <rect x={VM_X} y={it.y - 14} width={210} height={36} fill="transparent" />
              <circle cx={VM_X} cy={it.y} r={2} fill="var(--green)" />
              <SvgLogos it={it} x={VM_X + 49} y={it.y} size={16} />
              <text x={VM_X + 60} y={it.y + 5} fontSize={14} fill="var(--ink)" fillOpacity={0.82} className="o3-label">
                {it.label}
              </text>
              <text x={VM_X + 60} y={it.y + 22} fontSize={12} fill={it.bad ? "var(--red)" : "var(--muted)"} className="o3-label">
                {it.sub}
              </text>
            </g>
          ))}

          {/* the terminal under the hawk */}
          <g transform={`translate(${TERM_BOX.x},${TERM_BOX.y})`}>
            <rect width={TERM_BOX.w} height={termH} rx={6} fill="var(--paper)" stroke="var(--green)" strokeOpacity={0.35} />
            {[16, 29, 42].map((cx) => (
              <circle key={cx} cx={cx} cy={14} r={3.5} fill="var(--rule)" />
            ))}
            <text x={58} y={18} fontSize={11} fill="var(--muted)" className="o3-mono">
              apiLens on checkout-vm-2
            </text>
            <path d={`M0 27 H${TERM_BOX.w}`} stroke="var(--rule)" />
            {TERM.map((line, i) => (
              <text key={i} x={14} y={46 + i * TERM_BOX.line} fontSize={12} className="o3-mono o3-type" style={{ ...v(TYPE_AT + i * TYPE_STEP), whiteSpace: "pre" }}>
                <TermLine line={line} />
              </text>
            ))}
          </g>

          {/* the pull request */}
          <g {...node(PR)}>
            <g className="o3-fade" style={v(PR_AT)}>
              <g style={dim(PR.id)}>
                <PullRequest />
              </g>
            </g>
          </g>
        </svg>
        <div className="pb-[clamp(18px,3.4vh,36px)]">
          <Cause hover={hover} />
        </div>
      </div>

      {/* phones: the same story, top to bottom */}
      <div className="marks relative rounded-[2px] border border-rule bg-card px-5 py-6 md:hidden">
        <ul className="mx-auto grid w-fit grid-cols-1 gap-3">
          {IN.map((it) => (
            <li key={it.id} className="flex items-center gap-3 text-[15px] text-ink/85">
              <span className="flex w-[40px] shrink-0 items-center justify-end gap-1.5">
                <Logos it={it} size={16} />
              </span>
              {it.label}
            </li>
          ))}
        </ul>
        <p className="mt-5 text-center text-[13px] text-muted">Your machines, over SSH after you allow it</p>
        <ul className="mx-auto mt-3 grid w-fit grid-cols-1 gap-3">
          {MACHINES.map((it) => (
            <li key={it.id} className="flex items-center gap-3 text-[15px] text-ink/85">
              <span className="flex w-[40px] shrink-0 items-center justify-end gap-1.5">
                <Logos it={it} size={16} />
              </span>
              <span className="font-mono text-[14px]">{it.label}</span>
              <span className={it.bad ? "text-[13px] text-red" : "text-[13px] text-muted"}>{it.sub}</span>
            </li>
          ))}
        </ul>
        <span aria-hidden="true" className="mx-auto my-5 block h-8 w-px bg-rule" />
        <div className="flex flex-col items-center gap-2">
          <Eagle size={48} />
          <span className="brand-word text-[14px]">apiLens</span>
        </div>
        <span aria-hidden="true" className="mx-auto my-4 block h-6 w-px bg-green/60" />
        <pre className="overflow-x-auto rounded-[6px] border border-green/35 bg-paper p-3 font-mono text-[12px] leading-[1.6]">
          {TERM.map((line, i) => (
            <div key={i} className={line.kind === "cmd" ? "text-ink" : line.kind === "out" ? "text-red" : "text-green"}>
              {line.kind === "cmd" ? <span className="text-muted">$ </span> : line.kind === "end" ? "" : "  "}
              {line.text}
              {line.note ? <span className="text-green">{`  (${line.note})`}</span> : null}
            </div>
          ))}
        </pre>
        <div className="mt-4 rounded-[6px] border border-green/45 bg-paper-2 p-3 text-[14px]">
          <div className="flex items-center gap-2 text-ink">
            <Logo name="github" size={16} /> Take the payment before holding the item
          </div>
          <div className="mt-1 text-[12px] text-muted">#418, ready to review, 3 checks passed</div>
        </div>
        <p className="serif mt-5 text-center text-[21px] leading-[1.25] text-ink">
          The database waited 5&nbsp;s. <span className="block text-green">The fix is ready.</span>
        </p>
      </div>
    </PlayOnView>
  );
}
