import { Gmail } from "@/components/logos";
import { PlayOnView } from "@/components/play-on-view";

/**
 * Section 4, reach out first: one customer's drawer in Consumers (apps/ui components/consumers/
 * consumers.tsx on main-sandbox: requests, errors split 4xx and 5xx, first and last seen, the
 * requests and errors chart, recent errors) beside the email you write them from it, in Gmail.
 * apiLens does not email your customers; you do, with its facts. Plays once in view: the drawer's
 * errors show, then the draft writes itself in.
 */

/** Two-minute buckets over the hour, with the share that failed: calm, the 14 broken minutes (09:02 to 09:16), then calm again. */
const BARS = Array.from({ length: 30 }, (_, i) => {
  const req = 0.62 + Math.sin(i * 0.9) * 0.12 + Math.sin(i * 2.3) * 0.06;
  const bad = i >= 20 && i < 27 ? 0.08 + Math.abs(Math.sin(i * 1.7)) * 0.05 : 0;
  return { req: Math.round(req * 100), bad: Math.round(bad * 100) };
});

const ERRORS: [string, string, string][] = [
  ["503", "POST /api/orders", "6 min ago"],
  ["503", "POST /api/orders", "6 min ago"],
  ["503", "POST /api/orders", "7 min ago"],
];

export function ReachOut() {
  return (
    <PlayOnView className="ac-reach grid grid-cols-1 items-center gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-10">
      {/* the customer, as their drawer shows them */}
      <div className="marks">
        <div className="rounded-[2px] border border-rule bg-card">
          <div className="border-b border-rule px-5 py-3">
            <p className="font-mono text-[14px] font-semibold text-ink/80">Northwind Traders</p>
            <p className="mt-0.5 text-[12px] text-muted">Enterprise, northwind</p>
          </div>
          <div className="flex flex-col gap-[clamp(10px,2vh,18px)] px-5 py-[clamp(12px,2.2vh,18px)]">
            <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-ink/70">
              <div>
                <dt className="text-[12px] text-muted">Requests</dt>
                <dd className="mt-0.5 text-[16px] font-medium tabular-nums">8,412</dd>
              </div>
              <div>
                <dt className="text-[12px] text-muted">Errors</dt>
                <dd className="mt-0.5 text-[16px] font-medium tabular-nums">
                  2.6% <span className="text-[11.5px] font-normal text-muted">31 4xx, 188 5xx</span>
                </dd>
              </div>
            </dl>
            <div>
              <p className="mb-2 text-[12px] text-muted">Requests and errors, last hour</p>
              <div aria-hidden="true" className="flex h-[clamp(36px,6vh,56px)] items-end gap-[2px]">
                {BARS.map((b, i) => (
                  <span key={i} className="flex flex-1 flex-col overflow-hidden rounded-[1px] bg-ink/20" style={{ height: `${b.req}%` }}>
                    {b.bad ? <span className="ac-bad block bg-red/70" style={{ height: `${b.bad * 2.5}%` }} /> : null}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-2 text-[12px] text-muted">Recent errors</p>
              <ul className="rounded-[2px] border border-rule font-mono text-[12px]">
                {ERRORS.map(([code, call, when], i) => (
                  <li key={i} className={`flex items-center justify-between gap-3 px-3 py-[clamp(3px,0.7vh,6px)] ${i ? "border-t border-rule" : ""}`}>
                    <span className="truncate">
                      <span className="text-red">{code}</span> <span className="text-ink/70">{call}</span>
                    </span>
                    <span className="shrink-0 text-muted">{when}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* the email you send them, before they write to you */}
      <div className="marks">
        <div className="overflow-hidden rounded-[2px] border border-[#dadce0] bg-white text-[#1f1f1f]">
          <div className="flex items-center gap-2 bg-[#f2f6fc] px-4 py-2.5 text-[13.5px] font-medium">
            <Gmail size={16} />
            New message
          </div>
          <div className="px-4 text-[13.5px]">
            <p className="flex gap-2 border-b border-[#e8eaed] py-2">
              <span className="text-[#5f6368]">To</span> ops@northwind.example
            </p>
            <p className="border-b border-[#e8eaed] py-2">Some of your orders failed this morning</p>
          </div>
          <div className="ac-mail flex flex-col gap-3 px-4 py-[clamp(12px,2.2vh,18px)] text-[14.5px] leading-[1.55]">
            <p style={{ "--i": 0 } as React.CSSProperties}>Hi Northwind team,</p>
            <p style={{ "--i": 1 } as React.CSSProperties}>
              Between 09:02 and 09:16 today, <b className="font-semibold">188 of your order requests failed</b> with error 503. It is fixed now. Any order that failed can be
              sent again.
            </p>
            <p style={{ "--i": 2 } as React.CSSProperties}>Sorry for the trouble. We are adding a check so it does not happen again.</p>
          </div>
          <div className="px-4 pb-4">
            <span className="inline-flex items-center rounded-full bg-[#0b57d0] px-6 py-2 text-[13.5px] font-medium text-white">Send</span>
          </div>
        </div>
      </div>
    </PlayOnView>
  );
}
