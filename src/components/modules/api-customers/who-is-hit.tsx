import { Eagle } from "@/components/logos";
import { PlayOnView } from "@/components/play-on-view";

/**
 * Section 2, see who is hit: the top of an incident in apiLens (apps/ui components/incidents/
 * incidents.tsx on main-sandbox): the one-sentence summary, which ends with how many consumers
 * were hit, and its "Consumers hit" table (consumer, last hit, failures of their requests).
 * Plays once in view: the sentence lands, then the customers one by one.
 */

const HIT: { name: string; last: string; failed: string; of: string }[] = [
  { name: "Northwind Traders", last: "1 min ago", failed: "188", of: "1,920" },
  { name: "Tailspin Toys", last: "4 min ago", failed: "19", of: "604" },
  { name: "Fabrikam", last: "9 min ago", failed: "5", of: "1,388" },
];

export function WhoIsHit() {
  return (
    <PlayOnView className="ac-hit marks mx-auto w-full max-w-[860px]">
      <div className="overflow-hidden rounded-[2px] border border-rule bg-card">
        <div className="flex items-center gap-2.5 border-b border-rule bg-paper px-5 py-2.5">
          <Eagle size={18} />
          <span className="text-[13px] font-medium">Incident</span>
          <span className="truncate text-[13px] text-muted">orders-api in production</span>
          <span className="ml-auto flex shrink-0 items-center gap-2 text-[12.5px] text-red">
            <i className="block h-2 w-2 rounded-full bg-red" />
            Open
          </span>
        </div>

        <div className="px-5 py-[clamp(14px,2.6vh,26px)] sm:px-7">
          <p className="ac-sum max-w-[680px] text-[clamp(16px,min(1.5vw,2.4vh),19px)] leading-[1.55] text-ink/60">
            212 failed requests on 1 endpoint of orders-api in production, for 14 minutes so far. All answered 503.{" "}
            <b className="font-semibold text-ink">3 consumers hit.</b>
          </p>

          <table className="ac-hit-table mt-[clamp(14px,2.6vh,26px)] w-full text-[14px] tabular-nums" aria-label="Consumers hit">
            <thead>
              <tr>
                <th scope="col">Consumer</th>
                <th scope="col" className="max-sm:hidden">
                  Last hit
                </th>
                <th scope="col" className="num">
                  Failures
                </th>
              </tr>
            </thead>
            <tbody>
              {HIT.map((c, i) => (
                <tr key={c.name} style={{ "--i": i } as React.CSSProperties}>
                  <th scope="row" className={i === 0 ? "text-ink" : "text-ink/70"}>
                    {c.name}
                  </th>
                  <td className="text-muted max-sm:hidden">{c.last}</td>
                  <td className="num">
                    <span className={i === 0 ? "font-medium text-red" : "text-ink/70"}>{c.failed}</span>
                    <span className="text-muted"> of {c.of}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </PlayOnView>
  );
}
