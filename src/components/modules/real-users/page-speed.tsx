import { Eagle } from "@/components/logos";
import { PlayOnView } from "@/components/play-on-view";

/**
 * Section two: how fast each page is for the people using it, as the Real users overview shows it
 * (apps/ui components/rum/overview.tsx): the strip of numbers for the last 24 hours, then "Pages to
 * fix first", the worst 75th-percentile vital weighted by views. One point: checkout takes 4.6 s
 * to show its main content. Column names keep the real ones, with the plain meaning beside them.
 *
 * Plays once in view (`.rs-view` in real-users.css): the pages arrive one by one, then the slow
 * checkout number is marked. Resting styles are the end state.
 */

const KPIS: [string, string, string?][] = [
  ["Sessions", "18,240"],
  ["Page views", "61,904"],
  ["Score", "74", "of 100"],
  ["LCP", "2.9 s", "p75"],
  ["INP", "168 ms", "p75"],
  ["CLS", "0.04", "p75"],
  ["JS errors", "212"],
];

type Page = { page: string; views: string; lcp: string; inp: string; cls: string; errors: string; score: number; worst?: boolean };
const PAGES: Page[] = [
  { page: "/checkout", views: "8,412", lcp: "4.6 s", inp: "240 ms", cls: "0.03", errors: "96", score: 52, worst: true },
  { page: "/products/{id}", views: "21,307", lcp: "2.8 s", inp: "150 ms", cls: "0.12", errors: "41", score: 71 },
  { page: "/cart", views: "9,880", lcp: "2.1 s", inp: "120 ms", cls: "0.02", errors: "18", score: 88 },
  { page: "/", views: "15,034", lcp: "1.9 s", inp: "90 ms", cls: "0.01", errors: "9", score: 93 },
];

const COLS: [string, string][] = [
  ["LCP p75", "Main content shows"],
  ["INP p75", "Answers a tap"],
  ["CLS p75", "Page jumps"],
];

export function PageSpeed() {
  return (
    <PlayOnView className="rs-view marks mx-auto w-full max-w-[1100px] rounded-[4px] border border-rule bg-card">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-rule px-5 py-3">
        <Eagle size={18} />
        <span className="text-[14px] font-medium">Real users</span>
        <span className="text-[13px] text-muted">shop.northwind.dev</span>
        <span className="ml-auto flex overflow-hidden rounded-[3px] border border-rule text-[12px]">
          {["1h", "6h", "24h", "7d"].map((r) => (
            <span key={r} className={`border-rule px-2.5 py-0.5 [&+&]:border-l ${r === "24h" ? "bg-paper-2 font-medium text-ink" : "text-muted"}`}>
              {r}
            </span>
          ))}
        </span>
      </div>

      {/* the last 24 hours in numbers */}
      <dl className="grid grid-cols-2 border-b border-rule sm:grid-cols-4 lg:grid-cols-7">
        {KPIS.map(([label, value, aside], i) => (
          <div key={label} className={`flex flex-col gap-0.5 px-5 py-3 ${i ? "lg:border-l lg:border-rule" : ""} ${i >= 4 ? "hidden sm:flex" : ""}`}>
            <dt className="text-[12px] text-muted">{label}</dt>
            <dd className="flex items-baseline gap-1.5">
              <span className="text-[19px] font-medium tabular-nums text-ink/80">{value}</span>
              {aside && <span className="text-[11.5px] text-muted">{aside}</span>}
            </dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-wrap items-baseline gap-x-3 px-5 pb-1 pt-3.5">
        <span className="text-[14px] font-medium">Pages to fix first</span>
        <span className="text-[12px] text-muted">The worst p75 vital, weighted by views</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-[13px]">
          <thead>
            <tr className="border-b border-rule align-bottom text-[12px] text-muted">
              <th className="px-5 py-2 font-normal">Page</th>
              <th className="px-3 py-2 text-right font-normal">Views</th>
              {COLS.map(([name, plain]) => (
                <th key={name} className="px-3 py-2 text-right font-normal">
                  <span className="block text-ink/80">{plain}</span>
                  <span className="text-[11px]">{name}</span>
                </th>
              ))}
              <th className="px-3 py-2 text-right font-normal">Errors</th>
              <th className="px-5 py-2 text-right font-normal">Score</th>
            </tr>
          </thead>
          <tbody>
            {PAGES.map((p, i) => (
              <tr key={p.page} className="rs-row border-b border-rule/60 last:border-b-0" style={{ "--i": i } as React.CSSProperties}>
                <th scope="row" className={`px-5 py-[clamp(7px,1.3vh,11px)] font-mono text-[12.5px] font-medium ${p.worst ? "text-ink" : "text-ink/70"}`}>
                  {p.page}
                </th>
                <td className="px-3 text-right tabular-nums text-muted">{p.views}</td>
                <td className="px-3 text-right tabular-nums">
                  {p.worst ? <span className="rs-worst inline-block rounded-[3px] bg-red-bg px-2 py-0.5 font-semibold text-red">{p.lcp}</span> : <span className="text-ink/60">{p.lcp}</span>}
                </td>
                <td className="px-3 text-right tabular-nums text-ink/60">{p.inp}</td>
                <td className="px-3 text-right tabular-nums text-ink/60">{p.cls}</td>
                <td className="px-3 text-right tabular-nums text-muted">{p.errors}</td>
                <td className="px-5 text-right tabular-nums text-ink/60">{p.score}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PlayOnView>
  );
}
