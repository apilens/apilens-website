import { Eagle } from "@/components/logos";
import { CUSTOMERS, type Customer } from "./data";

/** One quieter customer the tall glimpse adds, so the list reads like a real production hour. */
const WINGTIP: Customer = { id: "wingtip", name: "Wingtip Toys", group: "Pro", requests: "1,206", c4: ["9", "0.7%"], c5: ["0", ""], db: "10 ms", http: "44 ms", seen: "2 min ago" };
/** Sorted by requests, as the app sorts it. */
const TALL_ROWS: Customer[] = [...CUSTOMERS.slice(0, 4), WINGTIP, CUSTOMERS[4]];

/**
 * 5xx per minute over the last hour, 02:31 to 03:30, split by consumer: [Northwind, everyone
 * else]. v2.41.1 reaches production at minute 31 (03:02); from there Northwind's checkouts fail.
 * Sums: Northwind 188, the others 24 (Tailspin 19, Fabrikam 5), 212 in all, as in the table.
 */
const NW = [3, 5, 6, 7, 8, 7, 8, 9, 8, 7, 8, 9, 7, 6, 8, 7, 6, 7, 8, 6, 7, 6, 5, 7, 6, 5, 4, 0, 0];
const OT = [0, 1, 1, 1, 2, 1, 1, 0, 2, 1, 1, 1, 0, 1, 2, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 0, 1, 0, 0];
const PER_MIN: [number, number][] = Array.from({ length: 60 }, (_, m) => (m < 31 ? [0, 0] : [NW[m - 31] ?? 0, OT[m - 31] ?? 0]));
const PEAK = 12;

/**
 * The hero's screen: apiLens's Consumers list (apps/ui components/consumers/consumers.tsx on
 * main-sandbox), the same columns in the same order: username with its id, group, requests, 4xx,
 * 5xx, database time, outbound time and last seen. One customer's 5xx is red and its row warms a
 * moment after the hero lands, so the eye goes straight to who is hit. Everything else is quiet.
 */
export function ConsumersScreen({ tall = false }: { tall?: boolean }) {
  const rows = tall ? TALL_ROWS : CUSTOMERS;
  return (
    <div className={`ac-hero ${tall ? "ac-tall" : ""} overflow-hidden rounded-[4px] border border-[#cfcabf] bg-card shadow-[0_30px_60px_-34px_rgba(22,20,15,0.45),0_1px_2px_rgba(22,20,15,0.06)]`}>
      {/* one quiet bar: the page, the window and the environment */}
      <div className="flex items-center gap-2.5 border-b border-rule bg-paper px-4 py-[clamp(6px,1.1vh,10px)]">
        <Eagle size={18} />
        <span className="text-[13px] font-medium">Consumers</span>
        <span className="hidden text-[13px] text-muted sm:inline">{tall ? "checkout-api" : "orders-api"}</span>
        <span className="ml-auto flex shrink-0 items-center gap-4 text-[12px] text-muted">
          <span className="hidden sm:inline">production</span>
          <span>Last hour</span>
        </span>
      </div>

      {tall && <ErrorsByConsumer />}

      <div className="overflow-x-auto">
        <table className="ac-table w-full min-w-0 text-[13px] tabular-nums" aria-label="Consumers, last hour">
          <thead>
            <tr>
              <th scope="col">Username</th>
              <th scope="col" className="max-sm:hidden">
                Group
              </th>
              <th scope="col" className="num">
                Requests
              </th>
              <th scope="col" className="num max-md:hidden">
                4xx
              </th>
              <th scope="col" className="num">
                5xx
              </th>
              <th scope="col" className="num max-lg:hidden">
                DB time
              </th>
              <th scope="col" className="num max-lg:hidden">
                Outbound time
              </th>
              <th scope="col" className="num max-md:hidden">
                Last seen
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((c, i) => (
              <tr key={c.id} className={`${c.hot ? "ac-hot" : ""} ${!tall && i === 4 ? "ac-extra" : ""}`}>
                <td>
                  <span className="flex min-w-0 items-baseline gap-2">
                    <code className="truncate font-mono text-[12.5px] font-medium text-ink">{c.name}</code>
                    <span className="hidden font-mono text-[11.5px] text-muted sm:inline">{c.id}</span>
                  </span>
                </td>
                <td className="text-muted max-sm:hidden">{c.group}</td>
                <td className="num">{c.requests}</td>
                <td className="num max-md:hidden">
                  {c.c4[0]} <span className="text-muted">({c.c4[1]})</span>
                </td>
                <td className="num">
                  {c.c5[0] === "0" ? (
                    <span className="text-muted">0</span>
                  ) : c.hot ? (
                    <span className="ac-red font-medium">
                      {c.c5[0]} <span>({c.c5[1]})</span>
                    </span>
                  ) : (
                    <>
                      {c.c5[0]} <span className="text-muted">({c.c5[1]})</span>
                    </>
                  )}
                </td>
                <td className="num max-lg:hidden">{c.db}</td>
                <td className="num max-lg:hidden">{c.http}</td>
                <td className="num text-muted max-md:hidden">{c.seen}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {tall && (
        <div className="ac-foot flex items-center gap-3 border-t border-rule bg-paper px-4 text-[12px] text-muted">
          <span className="text-ink">Northwind Traders</span>
          <span>top failing endpoint</span>
          <code className="font-mono text-[12px] text-ink">POST /api/checkout</code>
          <span className="ac-red font-mono">503</span>
          <span>payments timeout</span>
          <span className="ml-auto tabular-nums">6 of 6 consumers · sorted by requests</span>
        </div>
      )}
    </div>
  );
}

/** The tall glimpse's chart: who the 5xx land on, minute by minute, with the release marked. */
function ErrorsByConsumer() {
  return (
    <div className="border-b border-rule px-4 pt-3 pb-2">
      <div className="flex items-baseline gap-4 text-[12px] text-muted">
        <span className="text-[13px] font-medium text-ink">5xx by consumer</span>
        <span className="tabular-nums">
          <span className="ac-red font-medium">212</span> errors · 3 consumers affected
        </span>
        <span className="ml-auto flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <i className="ac-key bg-[var(--red)]" /> Northwind Traders
          </span>
          <span className="flex items-center gap-1.5">
            <i className="ac-key ac-key-rest" /> Everyone else
          </span>
        </span>
      </div>
      <div className="ac-chart relative mt-3" aria-hidden>
        <div className="ac-bars">
          {PER_MIN.map(([nw, ot], m) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: fixed minutes
            <span key={m} className="ac-col">
              {ot > 0 && <i className="ac-ot" style={{ height: `${(ot / PEAK) * 100}%` }} />}
              {nw > 0 && <i className="ac-nw" style={{ height: `${(nw / PEAK) * 100}%` }} />}
            </span>
          ))}
        </div>
        <span className="ac-mark" style={{ left: `${(31 / 60) * 100}%` }}>
          <span>
            <b className="font-mono">v2.41.1</b> reached production 03:02
          </span>
        </span>
      </div>
      <div className="mt-1.5 flex justify-between font-mono text-[11px] text-muted tabular-nums">
        <span>02:31</span>
        <span>02:45</span>
        <span>03:00</span>
        <span>03:15</span>
        <span>03:30</span>
      </div>
    </div>
  );
}
