import { Eagle } from "@/components/logos";
import { CUSTOMERS } from "./data";

/**
 * The hero's screen: apiLens's Consumers list (apps/ui components/consumers/consumers.tsx on
 * main-sandbox), the same columns in the same order: username with its id, group, requests, 4xx,
 * 5xx, database time, outbound time and last seen. One customer's 5xx is red and its row warms a
 * moment after the hero lands, so the eye goes straight to who is hit. Everything else is quiet.
 */
export function ConsumersScreen() {
  return (
    <div className="ac-hero overflow-hidden rounded-[4px] border border-[#cfcabf] bg-card shadow-[0_30px_60px_-34px_rgba(22,20,15,0.45),0_1px_2px_rgba(22,20,15,0.06)]">
      {/* one quiet bar: the page, the window and the environment */}
      <div className="flex items-center gap-2.5 border-b border-rule bg-paper px-4 py-[clamp(6px,1.1vh,10px)]">
        <Eagle size={18} />
        <span className="text-[13px] font-medium">Consumers</span>
        <span className="hidden text-[13px] text-muted sm:inline">orders-api</span>
        <span className="ml-auto flex shrink-0 items-center gap-4 text-[12px] text-muted">
          <span className="hidden sm:inline">production</span>
          <span>Last hour</span>
        </span>
      </div>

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
            {CUSTOMERS.map((c, i) => (
              <tr key={c.id} className={`${c.hot ? "ac-hot" : ""} ${i === 4 ? "ac-extra" : ""}`}>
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
    </div>
  );
}
