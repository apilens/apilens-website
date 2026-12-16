import { PlayOnView } from "@/components/play-on-view";
import { Screen } from "./screen";

/**
 * Section 1: every endpoint at a glance. Left, requests as they came in (Explore's list: time,
 * status, method, the exact URL, latency); right, the same seconds in the endpoints table, where
 * /api/products/123, /324 and /9917 are one row, /api/products/{id}, because the SDK groups each
 * request under the route template your framework declared (sdk-python README, endpoint grouping).
 *
 * Plays once in view (api-monitoring.css, `.am-group`): the ids in the URLs light up one by one,
 * then the grouped rows arrive. Resting styles are the finished state.
 */

type Req = { t: string; status: number; method: string; base: string; id?: string; ms: string };

const REQS: Req[] = [
  { t: "03:12:07", status: 200, method: "GET", base: "/api/products/", id: "123", ms: "41 ms" },
  { t: "03:12:07", status: 200, method: "GET", base: "/api/cart", ms: "22 ms" },
  { t: "03:12:07", status: 200, method: "GET", base: "/api/products/", id: "324", ms: "38 ms" },
  { t: "03:12:08", status: 200, method: "POST", base: "/api/checkout", ms: "142 ms" },
  { t: "03:12:08", status: 404, method: "GET", base: "/api/products/", id: "99999", ms: "12 ms" },
  { t: "03:12:08", status: 200, method: "GET", base: "/api/products/", id: "9917", ms: "47 ms" },
  { t: "03:12:09", status: 503, method: "POST", base: "/api/checkout", ms: "3.02 s" },
];

type Ep = { method: string; path: React.ReactNode; requests: number; c4: number; c5: number; main?: boolean };

const EPS: Ep[] = [
  {
    method: "GET",
    path: (
      <>
        /api/products/<b className="font-semibold">{"{id}"}</b>
      </>
    ),
    requests: 4,
    c4: 1,
    c5: 0,
    main: true,
  },
  { method: "POST", path: "/api/checkout", requests: 2, c4: 0, c5: 1 },
  { method: "GET", path: "/api/cart", requests: 1, c4: 0, c5: 0 },
];

/** The status as Explore colours it: 5xx red, 4xx amber, the rest plain. */
const tone = (s: number) => (s >= 500 ? "text-red" : s >= 400 ? "text-amber" : "text-ink/45");

/** Each id's turn to light up, in list order. */
const TURN = REQS.map((r, i) => REQS.slice(0, i).filter((x) => x.id).length);

export function GroupingView() {
  return (
    <PlayOnView className="am-group grid gap-6 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:gap-8">
      <Screen page="Explore" right={<span>7 requests</span>}>
        <p className="border-b border-rule px-4 py-2 text-[12.5px] text-muted">What your app got, URL by URL</p>
        <ul className="font-mono text-[12px] leading-none">
          {REQS.map((r, i) => (
            <li
              key={i}
              className={`flex items-center gap-3 border-b border-rule/60 px-4 py-[clamp(7px,1.25vh,11px)] last:border-0 ${r.status >= 500 ? "bg-red/[0.04]" : r.status >= 400 ? "bg-amber/[0.04]" : ""}`}
            >
              <span className="hidden text-ink/40 sm:inline">{r.t}</span>
              <span className={`w-7 ${tone(r.status)}`}>{r.status}</span>
              <span className="w-9 text-ink/45">{r.method}</span>
              <span className="min-w-0 flex-1 truncate text-ink/55">
                {r.base}
                {r.id && (
                  <span className="am-id rounded-[2px] px-[2px] text-ink" style={{ "--i": TURN[i] } as React.CSSProperties}>
                    {r.id}
                  </span>
                )}
              </span>
              <span className="text-right text-ink/40">{r.ms}</span>
            </li>
          ))}
        </ul>
      </Screen>

      <Screen page="Traffic" className="self-center">
        <p className="border-b border-rule px-4 py-2 text-[12.5px] text-muted">What you see, route by route</p>
        <table className="w-full text-[12.5px]">
          <thead>
            <tr className="border-b border-rule text-[11.5px] text-muted">
              <th scope="col" className="px-4 py-1.5 text-left font-normal">
                Endpoint
              </th>
              <th scope="col" className="px-2 py-1.5 text-right font-normal">
                Requests
              </th>
              <th scope="col" className="px-2 py-1.5 text-right font-normal">
                4xx
              </th>
              <th scope="col" className="px-4 py-1.5 text-right font-normal">
                5xx
              </th>
            </tr>
          </thead>
          <tbody>
            {EPS.map((e, i) => (
              <tr key={i} className={`am-ep border-b border-rule/60 last:border-0 ${e.main ? "text-ink" : "text-ink/55"}`} style={{ "--i": i } as React.CSSProperties}>
                <td className="px-4 py-[clamp(9px,1.6vh,14px)] font-mono text-[12px]">
                  <span className="text-[11.5px] font-medium">{e.method}</span> {e.path}
                </td>
                <td className={`px-2 text-right tabular-nums ${e.main ? "text-[15px] font-medium" : ""}`}>{e.requests}</td>
                <td className="px-2 text-right tabular-nums">{e.c4 ? e.c4 : <span className="text-ink/35">0</span>}</td>
                <td className="px-4 text-right tabular-nums">{e.c5 ? <span className="text-red">{e.c5}</span> : <span className="text-ink/35">0</span>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Screen>
    </PlayOnView>
  );
}
