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

const NUM = "px-3 py-[clamp(3px,0.6vh,8px)] text-right tabular-nums";

export function TrafficScreen() {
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
      <dl className="am-strip grid grid-cols-3 gap-4 border-b border-rule px-4 py-[clamp(6px,1.2vh,12px)]">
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
          {ROWS.map((r) => (
            <tr key={r.path} className={`border-b border-rule/70 last:border-0 ${r.hot ? "am-hot" : "text-ink/60"} ${r.tall ? "am-tall" : ""}`}>
              <td className="truncate px-4 py-[clamp(3px,0.6vh,8px)]">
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
