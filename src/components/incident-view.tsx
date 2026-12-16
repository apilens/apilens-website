import { Eagle, Logo } from "./logos";
import { PlayOnView } from "./play-on-view";

/**
 * C1 · Detect. One picture, one time axis (03:00–03:35), one point: APILens alerted you 19 minutes
 * before the first customer wrote in. The release, the error line, the alert, the head start and
 * the customer email all sit on the same clock, so the eye reads it left to right.
 *
 * Plays once in view (styles under `.detect-view` in globals.css): the error line draws from the
 * release to the alert → the alert fires (dot, bell, status flips) → time runs on and the green
 * head start fills until the customer email lands. Resting styles are the finished state.
 */

/** Lucide icons (ISC), 24 px grid. */
const ICON = {
  rocket: [
    "M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z",
    "m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z",
    "M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0",
    "M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5",
  ],
  bell: ["M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9", "M10.3 21a1.94 1.94 0 0 0 3.4 0"],
  tag: [
    "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",
    "M7.5 7.5h.01",
  ],
  mail: ["M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z", "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"],
} as const;

function Icon({ name, size = 12 }: { name: keyof typeof ICON; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICON[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

/** The clock: 03:00 → 03:35. */
const SPAN = 35;
const RELEASE = 2;
const ALERT = 12;
const CUSTOMER = 31;
const x = (min: number) => (min / SPAN) * 100;

/** Server error rate, one point every 20 s: calm, climbing after the release, high and staying high. */
const MAX = 16;
const RATE = Array.from({ length: SPAN * 3 + 1 }, (_, i) => {
  const m = i / 3;
  // gentle, real-looking wobble rather than a sawtooth
  const n = Math.sin(i * 0.7) * 0.35 + Math.sin(i * 1.9) * 0.18;
  if (m < 4) return 0.15 + Math.abs(n) * 0.15;
  if (m < ALERT) return 0.3 + (m - 4) * 1.68 + n;
  return 13.6 + n;
});
const W = 1000;
const H = 100;
const line = RATE.map((v, i) => `${i ? "L" : "M"}${((i / (RATE.length - 1)) * W).toFixed(1)},${(H - (v / MAX) * H).toFixed(1)}`).join("");
const ALERT_Y = (1 - RATE[ALERT * 3] / MAX) * 100;

/** A dashed moment on the clock; its pill hangs off the top. */
function Marker({ at, className, children }: { at: number; className: string; children?: React.ReactNode }) {
  return (
    <span aria-hidden="true" className={`absolute inset-y-0 w-0 border-l border-dashed ${className}`} style={{ left: `${x(at)}%` }}>
      {children}
    </span>
  );
}

const PILL = "absolute flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2 py-[3px] text-[11.5px] font-medium shadow-[0_2px_8px_-4px_rgba(22,20,15,0.25)]";

export function IncidentView() {
  return (
    <PlayOnView className="detect-view overflow-hidden rounded-[12px] border border-[#cfcabf] bg-card shadow-[0_30px_60px_-34px_rgba(22,20,15,0.45),0_1px_2px_rgba(22,20,15,0.06)]">
      {/* one quiet bar: which service, and its state */}
      <div className="flex items-center gap-2.5 border-b border-rule bg-paper px-4 py-2.5">
        <Eagle size={18} />
        <span className="min-w-0 truncate text-[13px]">
          <span className="font-medium">checkout-api</span>
          <span className="hidden text-muted sm:inline"> · failed checkouts</span>
        </span>
        <span className="ml-auto grid shrink-0">
          <span aria-hidden="true" className="dv-watch col-start-1 row-start-1 flex items-center gap-1.5 justify-self-end rounded-full bg-green-bg px-2 py-0.5 text-[11.5px] font-medium text-green">
            <i className="block h-1.5 w-1.5 rounded-full bg-green" /> All normal
          </span>
          <span className="dv-alerted col-start-1 row-start-1 flex items-center gap-1.5 justify-self-end rounded-full bg-red px-2 py-0.5 text-[11.5px] font-medium text-white">
            <Icon name="bell" size={11} /> Problem found<span className="hidden sm:inline"> · you were told</span>
          </span>
        </span>
      </div>

      <div
        role="img"
        aria-label="Failed checkouts climb after a new release at 03:02. APILens tells you at 03:12. The first customer complains at 03:31, so you had 19 minutes to fix it first."
        className="px-4 pb-4 pt-3 sm:px-6"
      >
        <p aria-hidden="true" className="mb-9 font-mono text-[10.5px] uppercase tracking-[0.08em] text-muted">
          Failed requests
        </p>
        {/* the chart: everything on one clock */}
        <div className="relative ml-8 h-[clamp(150px,28vh,260px)]">
          {/* the head start, behind everything */}
          <span aria-hidden="true" className="dv-gap absolute inset-y-0 bg-green/[0.08]" style={{ left: `${x(ALERT)}%`, width: `${x(CUSTOMER) - x(ALERT)}%` }} />
          <span
            aria-hidden="true"
            className="dv-gap-label absolute bottom-3 -translate-x-1/2 whitespace-nowrap rounded-full bg-green px-2.5 py-1 font-mono text-[11.5px] font-medium text-white"
            style={{ left: `${(x(ALERT) + x(CUSTOMER)) / 2}%` }}
          >
            <span className="hidden sm:inline">19 minutes to fix it first</span>
            <span className="sm:hidden">19 min head start</span>
          </span>

          {[0, 5, 10, 15].map((g) => (
            <span key={g} aria-hidden="true" className="absolute inset-x-0 border-t border-rule/70" style={{ bottom: `${(g / MAX) * 100}%`, borderStyle: g ? "dashed" : "solid" }}>
              <span className="absolute -left-2 -translate-x-full -translate-y-1/2 font-mono text-[10px] text-muted">{g}%</span>
            </span>
          ))}

          <svg aria-hidden="true" className="dv-line absolute inset-0 h-full w-full overflow-visible" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
            <path d={line} fill="none" stroke="var(--red)" strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          </svg>

          {/* release: the pill sits right of its line */}
          <Marker at={RELEASE} className="border-ink/40">
            {/* the release, as GitHub shows it: tag, version, Latest */}
            <span className={`${PILL} -top-8 -left-3 gap-1.5 border-[#d0d7de] bg-white pr-1.5 text-[#1f2328]`}>
              <Logo name="github" size={13} />
              <span className="hidden text-[#59636e] sm:inline">
                <Icon name="tag" size={11} />
              </span>
              <span className="font-mono text-[11.5px] font-semibold">v2.41.1</span>
              <span className="hidden rounded-full border border-[#1a7f37] px-1.5 text-[10px] font-medium leading-[1.5] text-[#1a7f37] sm:inline">Latest</span>
            </span>
          </Marker>

          {/* the alert */}
          <Marker at={ALERT} className="dv-alert border-red/50">
            <span className={`${PILL} -top-8 -translate-x-1/2 border-red bg-red text-white max-sm:-translate-x-2.5`}>
              <Icon name="bell" /> <span className="hidden sm:inline">APILens alerts you</span>
              <span className="sm:hidden">Alert</span>
            </span>
          </Marker>
          <span aria-hidden="true" className="dv-ring absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-red opacity-0" style={{ left: `${x(ALERT)}%`, top: `${ALERT_Y}%` }} />
          <span aria-hidden="true" className="dv-dot absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-card bg-red shadow-[0_0_0_4px_rgba(207,34,46,0.16)]" style={{ left: `${x(ALERT)}%`, top: `${ALERT_Y}%` }} />

          {/* the customer: the pill sits left of its line */}
          <Marker at={CUSTOMER} className="dv-customer border-ink/30">
            <span className={`${PILL} -top-8 right-[-12px] border-rule bg-card text-muted`}>
              <Icon name="mail" /> <span className="hidden sm:inline">First customer complaint</span>
              <span className="sm:hidden">Customer</span>
            </span>
          </Marker>
        </div>

        {/* the clock, labelled only at the three moments that matter */}
        <div aria-hidden="true" className="relative ml-8 mt-2 h-4 font-mono text-[10.5px] tabular-nums">
          {(
            [
              [RELEASE, "03:02", "text-muted"],
              [ALERT, "03:12", "dv-alert font-medium text-red"],
              [CUSTOMER, "03:31", "dv-customer text-muted"],
            ] as const
          ).map(([m, t, c]) => (
            <span key={t} className={`absolute -translate-x-1/2 ${c}`} style={{ left: `${x(m)}%` }}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </PlayOnView>
  );
}
