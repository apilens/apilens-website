import { Eagle } from "@/components/logos";
import { PlayOnView } from "@/components/play-on-view";
import { BUG } from "./data";

/**
 * Section 1: the Errors page itself (apps/ui issues/issues.tsx). Exceptions are grouped into
 * issues by their error type and the line they came from, so 512 crashed checkouts read as one
 * row. Columns as the app has them: issue (title, then where and which app), occurrences with a
 * sparkline, environments, first and last seen, consumers.
 *
 * Plays once in view: the rows arrive, then the top issue's count runs up to 512 while its line
 * draws. The count is the one thing in full ink; the other issues sit back.
 */

type Row = { type: string; msg: string; where: string; app: string; count: number; series: number[]; env: string; first: string; last: string; who: number; hot?: boolean };

const ROWS: Row[] = [
  {
    type: BUG.type,
    msg: BUG.message,
    where: BUG.culprit,
    app: BUG.app,
    count: BUG.events,
    series: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 9, 21, 34, 40, 46, 52, 49],
    env: BUG.env,
    first: "38 min ago",
    last: "2 min ago",
    who: BUG.consumers,
    hot: true,
  },
  {
    type: "TimeoutError",
    msg: "payment gateway did not answer in 5 s",
    where: "payments/client.py in capture",
    app: "shop-api",
    count: 14,
    series: [0, 1, 0, 0, 2, 0, 1, 0, 0, 3, 0, 0, 1, 0, 2, 0, 0, 1, 0, 0, 2, 0, 1, 0],
    env: "production",
    first: "3 days ago",
    last: "1 h ago",
    who: 9,
  },
  {
    type: "KeyError",
    msg: "'coupon_code'",
    where: "promotions/apply.py in apply",
    app: "shop-api",
    count: 6,
    series: [0, 0, 1, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0],
    env: "staging",
    first: "6 days ago",
    last: "5 h ago",
    who: 2,
  },
  {
    type: "TypeError",
    msg: "Cannot read properties of undefined (reading 'id')",
    where: "src/orders/refund.ts in refundOrder",
    app: "orders-api",
    count: 3,
    series: [0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    env: "production",
    first: "2 days ago",
    last: "9 h ago",
    who: 3,
  },
];

const SW = 72;
const SH = 20;
function spark(values: number[]) {
  const max = Math.max(1, ...values);
  return values.map((v, i) => `${((i / (values.length - 1)) * SW).toFixed(1)},${(SH - 1 - (v / max) * (SH - 2)).toFixed(1)}`).join(" ");
}

export function IssueList() {
  return (
    <PlayOnView className="er-list er-win marks mx-auto w-full max-w-[1040px]">
      <div className="er-win__in">
        <div className="er-bar">
          <Eagle size={18} />
          <span className="font-medium text-ink/80">Errors</span>
          <span className="hidden text-muted sm:inline">northwind shop</span>
          <span className="er-choices ml-auto">
            <span>All</span>
            <span aria-current="true">Unresolved</span>
            <span>Resolved</span>
            <span>Archived</span>
          </span>
        </div>

        <table className="er-table">
          <caption className="sr-only">Issues in the last 24 hours</caption>
          <thead>
            <tr>
              <th scope="col">Issue</th>
              <th scope="col">Occurrences</th>
              <th scope="col" className="er-wide">
                Environments
              </th>
              <th scope="col" className="er-wide">
                First seen
              </th>
              <th scope="col" className="er-mid">
                Last seen
              </th>
              <th scope="col" className="er-mid">
                Consumers
              </th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((r, i) => (
              <tr key={r.type} className={r.hot ? "is-hot" : undefined} style={{ "--i": i } as React.CSSProperties}>
                <th scope="row">
                  <span className="er-row-title">
                    <span className="er-type">{r.type}</span>: {r.msg}
                  </span>
                  <span className="er-row-where">
                    <span className="font-mono">{r.where}</span>
                    <span>{r.app}</span>
                  </span>
                </th>
                <td>
                  <span className="er-occ">
                    <svg className="er-spark" viewBox={`0 0 ${SW} ${SH}`} preserveAspectRatio="none" aria-hidden="true">
                      <polyline points={spark(r.series)} pathLength={1} />
                    </svg>
                    {r.hot ? (
                      <span className="er-n">
                        <span className="sr-only">{r.count}</span>
                      </span>
                    ) : (
                      <span className="er-n-plain">{r.count}</span>
                    )}
                  </span>
                </td>
                <td className="er-wide">{r.env}</td>
                <td className="er-wide">{r.first}</td>
                <td className="er-mid">{r.last}</td>
                <td className="er-mid">{r.who}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PlayOnView>
  );
}
