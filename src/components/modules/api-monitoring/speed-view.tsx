import { PlayOnView } from "@/components/play-on-view";
import { Screen } from "./screen";

/**
 * Section 2: fast or slow. The Performance page's response time distribution for a day of
 * POST /api/checkout (apps/ui components/performance/performance-view.tsx: the histogram, the
 * p50 to p99 presets that pick what counts as slow, and "All N slow requests" into Explore), with
 * the two numbers the endpoints table also shows told in plain words: half finish within 142 ms,
 * and 1 in 20 wait more than 3.1 s. The slow tail is red; the p95 number is the focal point.
 *
 * Plays once in view (api-monitoring.css, `.am-speed`): the bars rise left to right, then the
 * typical mark, then the slow one. Resting styles are the finished state.
 */

/** The x axis: 5 ms to 20 s on a log scale, as response times spread. */
const LO = Math.log10(5);
const HI = Math.log10(20_000);
const at = (ms: number) => (Math.log10(ms) - LO) / (HI - LO);

const P50 = 142;
const P95 = 3100;

/** 44 bins: most checkouts near 130 ms, and a small hump of slow ones near 3.6 s. */
const BINS = Array.from({ length: 44 }, (_, i) => {
  const x = LO + ((i + 0.5) / 44) * (HI - LO);
  const g = (m: number, s: number) => Math.exp(-((x - m) ** 2) / (2 * s * s));
  return { v: g(Math.log10(130), 0.22) + 0.11 * g(Math.log10(3600), 0.12), slow: (i + 0.5) / 44 >= at(P95) };
});
const MAX = Math.max(...BINS.map((b) => b.v));

const PRESETS: [string, string][] = [
  ["p50", "142 ms"],
  ["p75", "310 ms"],
  ["p95", "3.1 s"],
  ["p99", "4.8 s"],
];

const TICKS: [number, string][] = [
  [10, "10 ms"],
  [100, "100 ms"],
  [1000, "1 s"],
  [10_000, "10 s"],
];

export function SpeedView() {
  return (
    <PlayOnView className="am-speed">
      <Screen
        page="Performance"
        right={
          <>
            <span className="font-mono text-[11.5px] text-ink/70">POST /api/checkout</span>
            <span className="hidden sm:inline">148,210 requests today</span>
          </>
        }
      >
        {/* the card's title and the presets that pick what counts as slow, p95 picked */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 pt-3 sm:px-8">
          <p className="text-[13px] font-medium text-ink/80">
            Response time distribution <span className="hidden font-normal text-muted sm:inline">&ensp;slow means slower than 3.1 s</span>
          </p>
          <span className="flex overflow-hidden rounded-[3px] border border-rule font-mono text-[11px] text-muted">
            {PRESETS.map(([l, v]) => (
              <span key={l} className={`border-l border-rule px-2 py-[3px] first:border-0 ${l === "p95" ? "bg-paper font-medium text-ink shadow-[inset_0_-2px_0_var(--ink)]" : ""}`}>
                {l} <span className="hidden sm:inline">{v}</span>
              </span>
            ))}
          </span>
        </div>
        <div className="px-5 pb-4 pt-5 sm:px-8 sm:pt-[clamp(44px,7vh,64px)]">
          {/* the requests, placed by how long each took */}
          <div className="relative h-[clamp(96px,19vh,190px)]">
            <div aria-hidden="true" className="flex h-full items-end gap-[2px] sm:gap-[3px]">
              {BINS.map((b, i) => (
                <span
                  key={i}
                  className={`am-bin flex-1 rounded-t-[1px] ${b.slow ? "bg-red/70" : "bg-ink/[0.18]"}`}
                  style={{ height: `${Math.max(1.5, (b.v / MAX) * 100)}%`, "--i": i } as React.CSSProperties}
                />
              ))}
            </div>

            {/* half are faster than this */}
            <span aria-hidden="true" className="am-p50 absolute inset-y-0 border-l border-dashed border-ink/40" style={{ left: `${at(P50) * 100}%` }}>
              <span className="absolute -top-[clamp(34px,5.4vh,44px)] left-2 hidden whitespace-nowrap sm:block text-[12.5px] leading-tight text-ink/60">
                Half finish within <span className="tabular-nums text-ink/80">142 ms</span>
                <span className="block font-mono text-[11px] text-muted">p50</span>
              </span>
            </span>

            {/* 1 in 20 are slower than this */}
            <span aria-hidden="true" className="am-p95 absolute inset-y-0 border-l border-red" style={{ left: `${at(P95) * 100}%` }}>
              <span className="absolute -top-[clamp(34px,5.4vh,44px)] left-2 hidden whitespace-nowrap text-[12.5px] leading-tight text-ink/80 sm:block">
                1 in 20 wait more than <span className="font-semibold tabular-nums text-red">3.1 s</span>
                <span className="block font-mono text-[11px] text-muted">p95</span>
              </span>
            </span>
          </div>

          {/* the axis */}
          <div aria-hidden="true" className="relative mt-2 h-4 border-t border-rule font-mono text-[10.5px] text-muted">
            {TICKS.map(([ms, l]) => (
              <span key={l} className="absolute top-1 -translate-x-1/2" style={{ left: `${at(ms) * 100}%` }}>
                {l}
              </span>
            ))}
          </div>
          {/* on phones the two marks are read under the chart instead */}
          <ul className="mt-5 flex flex-col gap-1 text-[13px] text-ink/60 sm:sr-only">
            <li>
              Half finish within <span className="text-ink/80">142 ms</span>
            </li>
            <li className="text-ink/80">
              1 in 20 wait more than <span className="font-semibold text-red">3.1 s</span>
            </li>
          </ul>
        </div>

        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-rule bg-paper px-5 py-2.5 text-[13px] text-muted sm:px-8">
          <span>Each bar is a group of requests that took about that long.</span>
          <span className="rounded-[3px] border border-rule bg-card px-2.5 py-1 text-[12.5px] text-ink">All 7,410 slow requests</span>
        </div>
      </Screen>
    </PlayOnView>
  );
}
