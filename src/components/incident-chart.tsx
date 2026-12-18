import "./incident-chart.css";
import { Eagle, Logo } from "./logos";
import { PlayOnView } from "./play-on-view";

/**
 * The checkout chart the story opens and closes on. One clock, 03:00 to 03:30, the same size both
 * times, so the last step reads as the first one carried on:
 *
 *   "spotted"  a release breaks checkout, apiLens spots it at 03:12 and gets to work. The line
 *              stops at 03:14 (now, a minute before it finds the cause); beside it, what apiLens is doing, one task at a time.
 *   "fixed"    the whole night: release, spotted, apiLens at work, your merge at 03:23, and
 *              failed checkouts back to normal. A Slack notification tells the team, and under the
 *              chart the same night without apiLens: who found it, and how long it stayed broken.
 *
 * Plays once in view (incident-chart.css). Resting styles are the finished state.
 */

type Stage = "spotted" | "fixed";

/** The clock, in minutes after 03:00. */
const SPAN = 30;
const RELEASE = 2;
const SPOT = 12;
const NOW = 14;
const MERGE = 23;
const x = (min: number) => (min / SPAN) * 100;

/** Failed checkouts, one point every 20 s: calm, climbing after the release, high until the merge, then calm. */
const MAX = 16;
const RATE = Array.from({ length: SPAN * 3 + 1 }, (_, i) => {
  const m = i / 3;
  const n = Math.sin(i * 0.7) * 0.35 + Math.sin(i * 1.9) * 0.18;
  if (m < 4) return 0.15 + Math.abs(n) * 0.15;
  if (m < SPOT) return 0.3 + (m - 4) * 1.68 + n;
  if (m < MERGE + 0.3) return 13.6 + n;
  if (m < MERGE + 1.3) return 13.6 - (m - MERGE - 0.3) * 13.5 + n * 0.3;
  return 0.15 + Math.abs(n) * 0.15;
});
const W = 1000;
const H = 100;
const at = (min: number) => Math.round(min * 3);
const path = (from: number, to: number) =>
  RATE.slice(from, to + 1)
    .map((v, k) => `${k ? "L" : "M"}${(((from + k) / (RATE.length - 1)) * W).toFixed(1)},${(H - (v / MAX) * H).toFixed(1)}`)
    .join("");
const SPOT_Y = (1 - RATE[at(SPOT)] / MAX) * 100;
const NOW_Y = (1 - RATE[at(NOW)] / MAX) * 100;

const PILL = "absolute flex items-center gap-1.5 whitespace-nowrap rounded-[3px] border px-2 py-[3px] text-[11.5px] font-medium shadow-[0_2px_8px_-4px_rgba(22,20,15,0.25)]";

/** What apiLens does in its first minutes, in order; the last one is still going. */
const TASKS = ["Read the 30 failed checkouts", "Followed each step of one", "Matched it to release v2.41.1", "Finding the line that broke it"];

function Bell() {
  return (
    <svg viewBox="0 0 24 24" width={12} height={12} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
      <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
    </svg>
  );
}

function MergeIcon() {
  return (
    <svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor" aria-hidden="true">
      <path d="M5.45 5.154A4.25 4.25 0 0 0 9.25 7.5h1.378a2.251 2.251 0 1 1 0 1.5H9.25A5.734 5.734 0 0 1 5 7.123v3.505a2.25 2.25 0 1 1-1.5 0V5.372a2.25 2.25 0 1 1 1.95-.218ZM4.25 13.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm8.5-4.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM5 3.25a.75.75 0 1 0 0 .005V3.25Z" />
    </svg>
  );
}

/** A dashed moment on the clock; its pill hangs off the top. */
function Marker({ min, className, children }: { min: number; className: string; children?: React.ReactNode }) {
  return (
    <span aria-hidden="true" className={`absolute inset-y-0 w-0 border-l border-dashed ${className}`} style={{ left: `${x(min)}%` }}>
      {children}
    </span>
  );
}

/** What apiLens is doing right now: beside the line on laptops, under the chart on phones. */
function Tasks({ className, style }: { className: string; style?: React.CSSProperties }) {
  return (
    <div aria-hidden="true" className={`ic-tasks rounded-[4px] border border-rule bg-card p-3 shadow-[0_18px_36px_-24px_rgba(0,0,0,0.6)] ${className}`} style={style}>
      <p className="mb-2 flex items-center gap-2 text-[12.5px] font-medium">
        <Eagle size={15} /> <span className="ic-live">apiLens is on it</span>
        <span className="ml-auto font-mono text-[10.5px] font-normal tabular-nums text-muted">since 03:12</span>
      </p>
      <ul className="flex flex-col gap-1.5 text-[12px]">
        {TASKS.map((t, i) => {
          const last = i === TASKS.length - 1;
          return (
            <li key={t} className="ic-task flex items-center gap-2" style={{ "--i": i } as React.CSSProperties}>
              {last ? (
                <span className="ic-spin h-3 w-3 shrink-0 rounded-full border-[1.5px] border-ink/25 border-t-ink" />
              ) : (
                <svg viewBox="0 0 16 16" width="12" height="12" className="shrink-0 fill-green" aria-hidden="true">
                  <path d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z" />
                </svg>
              )}
              <span className={last ? "text-ink" : "text-muted"}>{t}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function IncidentChart({ stage }: { stage: Stage }) {
  const fixed = stage === "fixed";
  return (
    <PlayOnView className={`ic relative w-full ic-${stage}`}>
      <div className="overflow-hidden rounded-[4px] border border-[#cfcabf] bg-card shadow-[0_30px_60px_-34px_rgba(22,20,15,0.45),0_1px_2px_rgba(22,20,15,0.06)]">
        <div className="flex items-center gap-2.5 border-b border-rule bg-paper px-4 py-2.5">
          <Eagle size={18} />
          <span className="min-w-0 truncate text-[13px]">
            <span className="font-medium">checkout-api</span>
            <span className="hidden text-muted sm:inline"> · failed checkouts</span>
          </span>
          <span className="ml-auto shrink-0 font-mono text-[11px] tabular-nums text-muted">03:00–03:30</span>
        </div>

        <div
          role="img"
          aria-label={
            fixed
              ? "Failed checkouts climb after release v2.41.1 at 03:02. apiLens spots it at 03:12 and works on it until you merge the fix at 03:23. By 03:24 checkout is back to normal."
              : "Failed checkouts climb after release v2.41.1 at 03:02. apiLens spots it at 03:12 and starts working on it."
          }
          className="px-4 pb-4 pt-3 sm:px-6"
        >
          <p aria-hidden="true" className="mb-9 font-mono text-[10.5px] uppercase tracking-[0.08em] text-muted">
            Failed requests
          </p>
          <div className="relative ml-8 h-[clamp(160px,28vh,260px)]">
            {/* apiLens at work, from the moment it spots the problem */}
            <span aria-hidden="true" className="ic-band absolute inset-y-0 bg-ink/[0.05]" style={{ left: `${x(SPOT)}%`, width: `${x(fixed ? MERGE : NOW) - x(SPOT)}%` }} />

            {[0, 5, 10, 15].map((g) => (
              <span key={g} aria-hidden="true" className="absolute inset-x-0 border-t border-rule/70" style={{ bottom: `${(g / MAX) * 100}%`, borderStyle: g ? "dashed" : "solid" }}>
                <span className="absolute -left-2 -translate-x-full -translate-y-1/2 font-mono text-[10px] text-muted">{g}%</span>
              </span>
            ))}

            <svg aria-hidden="true" className="ic-line absolute inset-0 h-full w-full overflow-visible" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
              <path d={path(0, at(fixed ? MERGE + 0.3 : NOW))} fill="none" stroke="var(--red)" strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
              {fixed && <path d={path(at(MERGE + 0.3), RATE.length - 1)} fill="none" stroke="var(--green)" strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />}
            </svg>

            {/* the release, as GitHub shows it */}
            <Marker min={RELEASE} className="border-ink/40">
              <span className={`${PILL} -top-8 -left-3 border-[#d0d7de] bg-white pr-1.5 text-[#1f2328]`}>
                <span className="hidden sm:inline-flex">
                  <Logo name="github" size={13} />
                </span>
                <span className="font-mono text-[11.5px] font-semibold">v2.41.1</span>
                <span className="hidden rounded-[3px] border border-[#1a7f37] px-1.5 text-[10px] font-medium leading-[1.5] text-[#1a7f37] sm:inline">Latest</span>
              </span>
            </Marker>

            {/* apiLens spots it */}
            <Marker min={SPOT} className="ic-spot border-red/50">
              <span className={`${PILL} -top-8 -translate-x-1/2 border-red bg-red text-white`}>
                <Bell /> <span className="hidden sm:inline">apiLens spots it</span>
                <span className="sm:hidden">Spotted</span>
              </span>
            </Marker>
            <span aria-hidden="true" className="ic-spot absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-card bg-red" style={{ left: `${x(SPOT)}%`, top: `${SPOT_Y}%` }} />

            {fixed ? (
              <>
                {/* your merge, then back to normal */}
                <Marker min={MERGE} className="ic-merge border-[#8250df]/70">
                  <span className={`${PILL} -top-8 -translate-x-1/2 border-[#8250df] bg-[#8250df] text-white`}>
                    <MergeIcon /> <span className="hidden sm:inline">You merge the fix</span>
                    <span className="sm:hidden">Merged</span>
                  </span>
                </Marker>
                <span aria-hidden="true" className="ic-ok absolute bottom-[12%] -translate-x-1/2 whitespace-nowrap rounded-[3px] bg-green px-2.5 py-1 font-mono text-[11.5px] font-medium text-white" style={{ left: `${(x(MERGE + 1.5) + 100) / 2}%` }}>
                  Back to normal
                </span>
                <span aria-hidden="true" className="ic-band-label absolute bottom-3 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap text-[11.5px] text-muted" style={{ left: `${(x(SPOT) + x(MERGE)) / 2}%` }}>
                  <Eagle size={13} /> apiLens on it for 11 minutes
                </span>
              </>
            ) : (
              <>
                {/* now: the line stops here, and apiLens is at work */}
                <span aria-hidden="true" className="ic-now absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red" style={{ left: `${x(NOW)}%`, top: `${NOW_Y}%` }} />
                <Tasks className="absolute top-[8%] w-[min(300px,46%)] max-sm:hidden" style={{ left: `calc(${x(NOW)}% + 20px)` }} />
              </>
            )}
          </div>

          {/* the clock, labelled only at the moments that matter */}
          <div aria-hidden="true" className="relative ml-8 mt-2 h-4 font-mono text-[10.5px] tabular-nums">
            {(
              [
                [RELEASE, "03:02", "text-muted"],
                [SPOT, "03:12", "ic-spot font-medium text-red"],
                ...(fixed ? ([[MERGE, "03:23", "ic-merge font-medium text-[#8250df]"]] as const) : ([[NOW, "03:14", "text-muted"]] as const)),
              ] as const
            ).map(([m, t, c]) => (
              <span key={t} className={`absolute -translate-x-1/2 ${c}`} style={{ left: `${x(m)}%` }}>
                {t}
              </span>
            ))}
          </div>
          {!fixed && <Tasks className="mt-4 sm:hidden" />}
        </div>
      </div>

      {/* the same night without apiLens, side by side with this one: who found it, and for how long it was broken */}
      {fixed && (
        <dl className="ic-outcome marks relative mt-4 grid grid-cols-1 border border-rule bg-card sm:grid-cols-2">
          {(
            [
              [false, "A customer", "2 h 10 min"],
              [true, "You", "22 min"],
            ] as const
          ).map(([good, who, broken]) => (
            <div key={who} className={`flex flex-col ${good ? "" : "border-b border-rule text-muted sm:border-b-0 sm:border-r"}`}>
              <p className="flex items-center gap-2 border-b border-rule px-5 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.08em]">
                <i className={`block h-2 w-2 rounded-full ${good ? "bg-green" : "bg-red"}`} />
                <span className={good ? "text-ink" : ""}>{good ? "With apiLens" : "Without apiLens"}</span>
              </p>
              <div className="grid grid-cols-2">
                <div className="px-5 py-[clamp(8px,1.4vh,14px)]">
                  <dt className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-muted">Who found it</dt>
                  <dd className={`serif mt-1 text-[clamp(20px,2.6vh,28px)] leading-none ${good ? "text-ink" : ""}`}>{who}</dd>
                </div>
                <div className="border-l border-rule px-5 py-[clamp(8px,1.4vh,14px)]">
                  <dt className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-muted">Broken for</dt>
                  <dd className={`serif mt-1 text-[clamp(20px,2.6vh,28px)] leading-none ${good ? "text-ink" : ""}`}>{broken}</dd>
                </div>
              </div>
            </div>
          ))}
        </dl>
      )}

      {/* the team hears it in Slack: a notification from apiLens, in Slack's own dark colours, over the chart */}
      {fixed && (
        <div className="ic-toast mt-3 flex w-full items-start gap-3 rounded-[12px] border border-[#35373b] bg-[#1a1d21] p-3.5 text-[#d1d2d3] shadow-[0_24px_48px_-18px_rgba(0,0,0,0.7)] sm:absolute sm:-top-7 sm:right-4 sm:mt-0 sm:w-[360px]">
          {/* apiLens is the sender; the small Slack mark says where it arrived */}
          <span className="relative shrink-0">
            <span className="flex h-10 w-10 items-center justify-center rounded-[8px] bg-[#f8f8f8]">
              <Eagle size={28} />
            </span>
            <span className="absolute -bottom-1 -right-1 flex h-[18px] w-[18px] items-center justify-center rounded-[5px] bg-[#1a1d21] ring-2 ring-[#1a1d21]">
              <Logo name="slack" size={14} />
            </span>
          </span>
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <p className="flex items-center gap-1.5 text-[12.5px]">
              <span className="font-bold text-white">apiLens</span>
              <span className="rounded-[3px] bg-[#35373b] px-1 text-[9px] font-semibold text-[#ababad]">APP</span>
              <span className="text-[#ababad]">in #incidents</span>
              <span className="ml-auto text-[11.5px] text-[#ababad]">now</span>
            </p>
            <p className="text-[13px] leading-[1.45]">
              <span className="text-[#2bac76]">✓ </span>Checkout is fixed. Failed checkouts are back to normal.
            </p>
          </div>
        </div>
      )}
    </PlayOnView>
  );
}
