import { Live, Pill, Screen } from "./screen";

/**
 * The hero: apiLens's Traffic page (apps/ui components/traffic/traffic.tsx on main-sandbox) for a
 * day of northwind's shop: the scope (production, last 24 hours, Live), the strip (requests,
 * errors split into 4xx, the caller's fault, and 5xx, your code's, then p95), then the endpoints
 * table with its default columns, busiest first. The chart is left out so the hero fits one
 * laptop screen. One thing happens: POST /api/checkout's 5xx turns red. That row is the point.
 *
 * Runs once on load (api-monitoring.css, `.am-hero`): the hero is on screen at once, so it does
 * not wait for PlayOnView. Resting styles are the finished state.
 */

type Row = { method: string; path: string; requests: string; c4: string; c5: string; p95: string; hot?: boolean; tall?: boolean };

/** The endpoints table, busiest first. Only the checkout row is failing on the server. */
const ROWS: Row[] = [
  { method: "GET", path: "/api/products/{id}", requests: "512,340", c4: "1,204 (0.2%)", c5: "0", p95: "64 ms" },
  { method: "GET", path: "/api/cart", requests: "301,877", c4: "0", c5: "0", p95: "38 ms" },
  { method: "POST", path: "/api/checkout", requests: "148,210", c4: "310 (0.2%)", c5: "2,941 (2.0%)", p95: "3.1 s", hot: true },
  { method: "POST", path: "/api/auth/login", requests: "92,118", c4: "6,898 (7.5%)", c5: "0", p95: "210 ms", tall: true },
];

const NUM_SHORT = "px-3 py-[clamp(3px,0.6vh,8px)] text-right tabular-nums";

/** With `tall` (the home page's product glimpse) the table runs on to a fifth endpoint. */
const MORE: Row[] = [
  { method: "GET", path: "/api/search", requests: "88,406", c4: "412 (0.5%)", c5: "0", p95: "142 ms" },
];

/**
 * The chart above the table when `tall`: the last 24 hours in 15-minute bins, ending 03:45.
 * Requests follow the shop's day (quiet before dawn, busiest late afternoon); 4xx stay a steady
 * trickle; 5xx are zero until v2.41.1 reaches production at 03:02, then checkout fails.
 */
const BINS = 96;
const START = 3.75; // the first bin opens at 03:45 yesterday
const REQ = Array.from({ length: BINS }, (_, i) => {
  const t = (START + i / 4) % 24;
  const day = 0.5 + 0.5 * Math.cos((2 * Math.PI * (t - 16.5)) / 24);
  const jitter = Math.sin(i * 12.9898) * 0.035 + Math.sin(i * 4.1) * 0.02;
  return Math.round(Math.min(1, 0.2 + 0.72 * day + jitter) * 1000) / 1000;
});
const C4 = REQ.map((v, i) => Math.round((0.14 + v * 0.22 + Math.abs(Math.sin(i * 7.31)) * 0.1) * 1000) / 1000);
const C5 = REQ.map((_, i) => (i === 93 ? 0.62 : i === 94 ? 1 : i === 95 ? 0.9 : 0));
const AT = (h: number) => `${((((h - START + 24) % 24) / 24) * 100).toFixed(3)}%`;
const TICKS = ["06:00", "09:00", "12:00", "15:00", "18:00", "21:00", "00:00", "03:00"];
const RELEASE = AT(3 + 2 / 60);

function Chart() {
  return (
    <div className="border-b border-rule px-4 pt-3 pb-2">
      <div className="mb-2 flex items-center gap-4 text-[11.5px] text-muted">
        <span className="text-ink/75">Requests and errors</span>
        <span className="text-muted">15 min</span>
        <span className="ml-auto flex items-center gap-1.5">
          <i className="block h-2 w-2 rounded-[1px] bg-ink/25" /> Requests
        </span>
        <span className="flex items-center gap-1.5">
          <i className="block h-2 w-2 rounded-[1px] bg-amber/70" /> 4xx
        </span>
        <span className="flex items-center gap-1.5">
          <i className="block h-2 w-2 rounded-[1px] bg-red" /> 5xx
        </span>
        <span className="flex items-center gap-1.5">
          <i className="block h-2.5 border-l border-dashed border-ink/60" /> Release
        </span>
      </div>
      <div className="grid grid-cols-[64px_1fr] gap-x-2 text-[11px] text-muted">
        <span className="self-start">Requests</span>
        <div className="relative h-[64px] border-b border-rule">
          <div className="absolute inset-0 flex items-end gap-[2px]">
            {REQ.map((v, i) => (
              <i key={i} className="block flex-1 rounded-t-[1px] bg-ink/20" style={{ height: `${v * 100}%` }} />
            ))}
          </div>
          <span className="absolute top-0 bottom-0 border-l border-dashed border-ink/60" style={{ left: RELEASE }} />
          <span className="absolute -top-[2px] -translate-x-full whitespace-nowrap pr-1.5 font-mono text-[11px] text-ink/80" style={{ left: RELEASE }}>
            v2.41.1 · 03:02
          </span>
        </div>
        <span className="mt-2 self-start">Errors</span>
        <div className="relative mt-2 h-[30px] border-b border-rule">
          <div className="absolute inset-0 flex items-end gap-[2px]">
            {C5.map((v, i) => (
              <i key={i} className="flex flex-1 flex-col justify-end" style={{ height: "100%" }}>
                {v > 0 && <b className="block rounded-t-[1px] bg-red" style={{ height: `${v * 100}%` }} />}
                <b className="block bg-amber/60" style={{ height: `${C4[i] * 22}%` }} />
              </i>
            ))}
          </div>
          <span className="absolute top-0 bottom-0 border-l border-dashed border-ink/60" style={{ left: RELEASE }} />
        </div>
        <span />
        <div className="relative mt-1 h-[14px] tabular-nums">
          {TICKS.map((t) => (
            <span key={t} className="absolute -translate-x-1/2" style={{ left: AT(Number(t.slice(0, 2))) }}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function TrafficScreen({ tall = false }: { tall?: boolean }) {
  const NUM = tall ? "px-3 py-[7px] text-right tabular-nums" : NUM_SHORT;
  const rows = tall ? [...ROWS, ...MORE] : ROWS;
  return (
    <Screen
      page="Traffic"
      className="am-hero"
      right={
        <>
          <span className="hidden sm:inline-flex">
            <Pill field="Environment" value="production" />
          </span>
          <span className="hidden md:inline">Last 24 hours</span>
          <Live />
        </>
      }
    >
      {/* the strip: requests, errors split by whose fault, response time */}
      <dl className={`${tall ? "" : "am-strip"} grid grid-cols-3 gap-4 border-b border-rule px-4 ${tall ? "py-3" : "py-[clamp(6px,1.2vh,12px)]"}`}>
        <div>
          <dt className="text-[11.5px] text-muted">Requests</dt>
          <dd className="flex flex-wrap items-baseline gap-x-2 text-[clamp(15px,2.2vh,19px)] font-medium tabular-nums text-ink/75">
            1.28M <span className="hidden text-[11.5px] font-normal text-muted lg:inline">903 a minute now</span>
          </dd>
        </div>
        <div>
          <dt className="text-[11.5px] text-muted">Errors</dt>
          <dd className="flex flex-wrap items-baseline gap-x-2 text-[clamp(15px,2.2vh,19px)] font-medium tabular-nums text-ink/75">
            0.9%
            <span className="hidden gap-2 text-[11.5px] font-normal sm:inline-flex">
              <span className="text-amber">8,412 4xx</span>
              <span className="text-red">3,106 5xx</span>
            </span>
          </dd>
        </div>
        <div>
          <dt className="text-[11.5px] text-muted">Response time</dt>
          <dd className="flex flex-wrap items-baseline gap-x-2 text-[clamp(15px,2.2vh,19px)] font-medium tabular-nums text-ink/75">
            186 ms <span className="text-[11.5px] font-normal text-muted">p95</span>
          </dd>
        </div>
      </dl>

      {tall && <Chart />}

      {/* the endpoints table */}
      <table className="w-full table-fixed text-[12.5px]">
        <thead>
          <tr className="border-b border-rule text-[11.5px] text-muted">
            <th scope="col" className="px-4 py-1.5 text-left font-normal">
              Endpoint
            </th>
            <th scope="col" className="hidden w-[16%] px-3 py-1.5 text-right font-normal sm:table-cell">
              Requests <span aria-hidden="true">↓</span>
            </th>
            <th scope="col" className="hidden w-[16%] px-3 py-1.5 text-right font-normal md:table-cell">
              4xx
            </th>
            <th scope="col" className="w-[30%] px-3 py-1.5 text-right font-normal sm:w-[16%]">
              5xx
            </th>
            <th scope="col" className="w-[22%] px-4 py-1.5 text-right font-normal sm:w-[12%]">
              p95
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.path} className={`border-b border-rule/70 last:border-0 ${r.hot ? "am-hot" : "text-ink/60"} ${r.tall && !tall ? "am-tall" : ""}`}>
              <td className={`truncate px-4 ${tall ? "py-[7px]" : "py-[clamp(3px,0.6vh,8px)]"}`}>
                <span className="font-mono text-[11.5px] font-medium">{r.method}</span> <span className="font-mono text-[12px]">{r.path}</span>
              </td>
              <td className={`hidden sm:table-cell ${NUM}`}>{r.requests}</td>
              <td className={`hidden md:table-cell ${NUM}`}>{r.c4}</td>
              <td className={NUM}>{r.hot ? <span className="am-5xx">{r.c5}</span> : r.c5}</td>
              <td className={`${NUM} pr-4`}>{r.p95}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Screen>
  );
}
