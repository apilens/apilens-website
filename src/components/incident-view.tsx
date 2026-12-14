import { Avatar, Eagle, Logo } from "./logos";

/**
 * C1 · Detect, drawn as the APILens incident screen: app chrome, the incident header, the error-rate
 * chart against the deploy, and the failing requests. One sample incident (inc-2291) throughout.
 */

/** Server error rate 03:00–03:15, one point per 10 s; v2.41.1 ships at 03:02. */
const RATE = Array.from({ length: 91 }, (_, i) => {
  const n = ((i * 37) % 11) / 10;
  if (i < 12) return 0.1 + n * 0.08;
  if (i < 30) return 0.3 + (i - 12) * 0.28 + n * 0.5;
  if (i < 73) return Math.min(14.2, 5.4 + (i - 30) * 0.21 + n * 0.9);
  return 13.4 + n * 1.2;
});
const W = 560;
const H = 120;
const MAX = 16;
const pts = RATE.map((v, i) => [(i / (RATE.length - 1)) * W, H - (v / MAX) * H] as const);
const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join("");
const area = `${line}L${W},${H}L0,${H}Z`;
const DEPLOY_X = (12 / (RATE.length - 1)) * 100;
const PAGE_I = 73;
const PAGE_X = (PAGE_I / (RATE.length - 1)) * 100;
const PAGE_Y = (1 - RATE[PAGE_I] / MAX) * 100;

const FAILING = [
  ["03:12:02", "5.02 s", "kiosk-17", 1],
  ["03:11:47", "5.01 s", "kiosk-04", 0.998],
  ["03:11:19", "5.03 s", "kiosk-17", 1],
  ["03:10:58", "5.01 s", "kiosk-22", 0.998],
] as const;

/** Tiny line icons for the rail (24 px grid, 1.6 stroke). */
const RAIL: [string, string, boolean?][] = [
  ["Overview", "M4 13h6V4H4zM14 20h6v-9h-6zM14 4h6v4h-6zM4 20h6v-4H4z"],
  ["Requests", "M4 6h16M4 12h16M4 18h10"],
  ["Traces", "M4 6h9M7 12h11M10 18h8"],
  ["Logs", "M5 5h14v14H5zM8 9h8M8 13h5"],
  ["Replays", "M8 5v14l11-7z"],
  ["Incidents", "M12 4 3 20h18zM12 10v4M12 17h.01", true],
];

export function IncidentView() {
  return (
    <div className="overflow-hidden rounded-[12px] border border-[#cfcabf] bg-card shadow-[0_30px_60px_-34px_rgba(22,20,15,0.45),0_1px_2px_rgba(22,20,15,0.06)]">
      {/* app bar */}
      <div className="flex items-center gap-3 border-b border-rule bg-paper px-3.5 py-2">
        <Eagle size={18} />
        <span className="flex items-center gap-1.5 text-[12.5px]">
          <span className="text-muted">northwind</span>
          <span className="text-rule">/</span>
          <span className="font-medium">checkout-api</span>
          <span className="rounded-[4px] bg-paper-2 px-1.5 py-px font-mono text-[10px] text-muted">production</span>
        </span>
        <span className="ml-auto hidden items-center gap-2 rounded-[6px] border border-rule bg-card px-2.5 py-1 text-[11.5px] text-muted sm:flex">
          Search requests, traces, logs
          <kbd className="rounded-[3px] border border-rule px-1 font-mono text-[10px]">⌘K</kbd>
        </span>
        <Avatar name="you" tone="#2f6fed" size={22} />
      </div>

      <div className="flex">
        {/* rail */}
        <nav aria-hidden="true" className="hidden w-[52px] shrink-0 flex-col items-center gap-1.5 border-r border-rule bg-paper py-3 sm:flex">
          {RAIL.map(([label, d, on]) => (
            <span key={label} title={label} className={`relative flex h-8 w-8 items-center justify-center rounded-[7px] ${on ? "bg-card text-ink shadow-[0_0_0_1px_var(--rule)]" : "text-muted"}`}>
              <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
                <path d={d} />
              </svg>
              {on && <i className="pulse absolute right-1 top-1 block h-1.5 w-1.5 rounded-full bg-red" />}
            </span>
          ))}
        </nav>

        <div className="flex min-w-0 flex-1 flex-col">
          {/* incident header */}
          <div className="flex flex-col gap-2 border-b border-rule px-5 pb-0 pt-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-[4px] bg-red px-1.5 py-0.5 font-mono text-[10.5px] font-semibold text-white">SEV-2</span>
              <span className="flex items-center gap-1.5 rounded-full bg-red-bg px-2 py-0.5 text-[11.5px] font-medium text-red">
                <i className="pulse block h-1.5 w-1.5 rounded-full bg-red" /> Triggered 03:12:07
              </span>
              <span className="font-mono text-[11px] text-muted">INC-2291</span>
              <span className="ml-auto flex items-center gap-1.5 text-[11.5px] text-muted">
                <Logo name="pagerduty" size={12} /> Paged
                <Avatar name="you" tone="#2f6fed" size={18} /> you
              </span>
            </div>
            <p className="text-[17px] font-semibold tracking-[-0.01em]">Server errors on POST /v1/checkout</p>
            <div className="flex gap-5 text-[12.5px]">
              {[
                ["Overview", true],
                ["Requests", false, "30"],
                ["Timeline", false],
                ["Evidence", false, "5"],
              ].map(([t, on, n]) => (
                <span key={t as string} className={`flex items-center gap-1.5 pb-2 ${on ? "border-b-2 border-ink font-medium" : "text-muted"}`}>
                  {t}
                  {n && <span className="rounded-full bg-paper-2 px-1.5 font-mono text-[10px]">{n}</span>}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-[minmax(0,1fr)] gap-0 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
            {/* chart */}
            <div className="flex flex-col gap-2.5 border-rule px-5 py-4 lg:border-r">
              <div className="flex items-baseline justify-between">
                <p className="text-[12.5px] font-medium">Server error rate</p>
                <p className="text-[12px] tabular-nums text-muted">
                  0.1% <span className="text-rule">→</span> <span className="font-semibold text-red">14.2%</span>
                </p>
              </div>
              <div className="relative ml-7 mr-1 h-[clamp(92px,13vh,120px)]">
                {[0, 5, 10, 15].map((g) => (
                  <span key={g} className="absolute inset-x-0 border-t border-rule/70" style={{ bottom: `${(g / MAX) * 100}%`, borderStyle: g ? "dashed" : "solid" }}>
                    <span className="absolute -left-2 -translate-x-full -translate-y-1/2 font-mono text-[9.5px] text-muted">{g}%</span>
                  </span>
                ))}
                <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
                  <defs>
                    <linearGradient id="err-fill" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0" stopColor="var(--red)" stopOpacity="0.22" />
                      <stop offset="1" stopColor="var(--red)" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d={area} fill="url(#err-fill)" />
                  <path d={line} fill="none" stroke="var(--red)" strokeWidth="1.6" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
                </svg>
                <span className="absolute inset-y-0 border-l border-dashed border-ink/60" style={{ left: `${DEPLOY_X}%` }}>
                  <span className="absolute -top-1 left-1.5 flex items-center gap-1 whitespace-nowrap rounded-[4px] border border-rule bg-card px-1.5 py-0.5 font-mono text-[9.5px] shadow-[0_2px_6px_-3px_rgba(22,20,15,0.3)]">
                    <Logo name="github" size={9} /> v2.41.1
                  </span>
                </span>
                <span className="absolute inset-y-0 border-l border-red/40" style={{ left: `${PAGE_X}%` }} />
                <span className="absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-card bg-red shadow-[0_0_0_3px_rgba(207,34,46,0.18)]" style={{ left: `${PAGE_X}%`, top: `${PAGE_Y}%` }} />
                <span
                  className="absolute -translate-x-[calc(100%+10px)] whitespace-nowrap rounded-[6px] bg-ink px-2 py-1.5 font-mono text-[10px] leading-[1.45] text-paper shadow-[0_8px_18px_-8px_rgba(22,20,15,0.6)]"
                  style={{ left: `${PAGE_X}%`, top: `calc(${PAGE_Y}% + 6px)` }}
                >
                  03:12:07 · 14.2%
                  <br />
                  <span className="text-night-muted">30 of 211 calls failed</span>
                </span>
                {["03:00", "03:05", "03:10", "03:15"].map((t, i) => (
                  <span key={t} className="absolute -bottom-5 -translate-x-1/2 font-mono text-[9.5px] text-muted" style={{ left: `${(i / 3) * 100}%` }}>
                    {t}
                  </span>
                ))}
              </div>
              <dl className="mt-4 grid grid-cols-3 gap-2">
                {[
                  ["p95 latency", "5.0 s", "from 552 ms"],
                  ["Client 4xx", "0.4%", "unchanged"],
                  ["First customer report", "03:31", "19 min later"],
                ].map(([k, v, d], i) => (
                  <div key={k} className="rounded-[8px] border border-rule px-3 py-2">
                    <dt className="text-[10.5px] text-muted">{k}</dt>
                    <dd className={`text-[16px] font-semibold tabular-nums tracking-[-0.01em] ${i === 0 ? "text-red" : ""}`}>{v}</dd>
                    <dd className="text-[10.5px] text-muted">{d}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* failing requests */}
            <div className="flex flex-col">
              <div className="flex items-center justify-between px-4 pb-2 pt-4">
                <p className="text-[12.5px] font-medium">Failing requests</p>
                <span className="rounded-[5px] border border-rule px-1.5 py-0.5 font-mono text-[10px] text-muted">status:5xx</span>
              </div>
              <ul className="flex flex-col">
                {FAILING.map(([t, d, c, w], i) => (
                  <li key={t} className={`flex items-center gap-2.5 border-t border-rule px-4 py-[7px] ${i === 0 ? "bg-red-bg/40" : ""}`}>
                    <span className="rounded-[4px] bg-red-bg px-1.5 py-px font-mono text-[10.5px] font-medium text-red">500</span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-mono text-[11.5px]">POST /v1/checkout</span>
                      <span className="block font-mono text-[10px] text-muted">
                        {t} · {c}
                      </span>
                    </span>
                    <span className="flex w-[74px] flex-col items-end gap-1">
                      <span className="font-mono text-[11px] tabular-nums text-red">{d}</span>
                      <span className="block h-1 w-full overflow-hidden rounded-full bg-paper-2">
                        <span className="block h-full rounded-full bg-red/80" style={{ width: `${w * 100}%` }} />
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-auto border-t border-rule px-4 py-2.5 text-[11.5px] text-muted">
                30 requests · bodies and headers kept in full <span className="text-ink">View all →</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
