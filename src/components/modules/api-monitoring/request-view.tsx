import { PlayOnView } from "@/components/play-on-view";
import { Pill, Screen } from "./screen";

/**
 * Section 3: the one failing request, opened up. Explore (apps/ui components/explore) narrowed by
 * the filter bar to production, 5xx and POST /api/checkout, its list on the left (time, status,
 * latency, 5xx rows washed red) and the request drawer open on the right (request-panel.tsx): the
 * header naming status, method and path, the tabs (Request, Response, Timeline, Services, Raw),
 * opened on Response because it failed, the key facts column (some left out for room), then the
 * failure first, with the
 * exception your code raised and the line it came from. That line is the focal point.
 *
 * Plays once in view (api-monitoring.css, `.am-req`): the row is picked, the drawer slides in,
 * the error card and then the exception arrive. Resting styles are the finished state.
 */

const LIST = [
  { t: "03:12:21", ms: "3.01 s" },
  { t: "03:12:14", ms: "3.02 s" },
  { t: "03:12:09", ms: "3.02 s", open: true },
  { t: "03:12:02", ms: "3.00 s" },
  { t: "03:11:58", ms: "3.01 s" },
  { t: "03:11:51", ms: "3.03 s" },
  { t: "03:11:47", ms: "3.02 s" },
];

const FACTS: [string, React.ReactNode][] = [
  ["Status", <span key="s" className="text-red">503 Service Unavailable</span>],
  ["Time", "Dec 16, 03:12:09"],
  ["Latency", "3.02 s"],
  ["Environment", "production"],
  ["Consumer", "maya@example.com"],
];

const TABS = ["Request", "Response", "Timeline", "Services", "Raw"];

export function RequestView() {
  return (
    <PlayOnView className="am-req">
      <Screen page="Explore" right={<span className="hidden sm:inline">Last 1 hour</span>}>
        {/* the filter bar: only what failed, on checkout, in production */}
        <div className="flex items-center gap-2 overflow-hidden border-b border-rule px-4 py-1.5">
          <Pill field="Environment" value="production" />
          <Pill field="Status" value="5xx" mono />
          <span className="hidden sm:inline-flex">
            <Pill field="Endpoint" value="POST /api/checkout" mono />
          </span>
        </div>

        <div className="grid md:grid-cols-[minmax(0,0.62fr)_minmax(0,1.38fr)]">
          {/* the list behind the drawer */}
          <ul aria-hidden="true" className="hidden border-r border-rule font-mono text-[11.5px] leading-none md:block">
            {LIST.map((r) => (
              <li key={r.t} className={`flex items-center gap-3 border-b border-rule/60 px-4 py-[clamp(7px,1.3vh,11px)] ${r.open ? "am-pick" : "bg-red/[0.04] text-ink/45"}`}>
                <span>{r.t}</span>
                <span className="text-red">503</span>
                <span className="ml-auto">{r.ms}</span>
              </li>
            ))}
          </ul>

          {/* the request drawer */}
          <div className="am-drawer min-w-0 bg-card">
            <div className="flex items-center gap-2.5 border-b border-rule px-4 py-2 text-[13px]">
              <span className="font-mono font-medium text-red">503</span>
              <span className="truncate font-mono text-[12.5px] font-medium">POST /api/checkout</span>
              <span className="ml-auto hidden gap-2 text-[11.5px] text-muted sm:flex">
                <span className="rounded-[3px] border border-rule px-1.5 py-[1px]">Copy link</span>
                <span className="rounded-[3px] border border-rule px-1.5 py-[1px]">cURL</span>
              </span>
            </div>
            <div className="flex gap-5 overflow-hidden border-b border-rule px-4 text-[12.5px]">
              {TABS.map((t) => (
                <span key={t} className={`-mb-px shrink-0 border-b-2 py-1.5 ${t === "Response" ? "border-ink text-ink" : "border-transparent text-muted"}`}>
                  {t}
                </span>
              ))}
            </div>

            <div className="grid sm:grid-cols-[172px_minmax(0,1fr)]">
              {/* the key facts */}
              <dl className="grid grid-cols-2 gap-x-4 gap-y-[clamp(5px,1vh,10px)] border-b border-rule px-4 py-3 sm:grid-cols-1 sm:border-b-0 sm:border-r">
                {FACTS.map(([k, v]) => (
                  <div key={k} className="min-w-0">
                    <dt className="text-[11px] text-muted">{k}</dt>
                    <dd className="truncate text-[12.5px] text-ink/70">{v}</dd>
                  </div>
                ))}
              </dl>

              {/* the failure first, then what raised it */}
              <div className="flex min-w-0 flex-col gap-[clamp(8px,1.6vh,14px)] p-3 sm:p-4">
                <div className="am-err rounded-[3px] border border-red/30 bg-red-bg/60 px-3 py-2">
                  <p className="text-[13px] font-medium text-red">Service Unavailable</p>
                  <p className="mt-0.5 font-mono text-[11.5px] leading-snug text-ink/70">LockNotAvailable: canceling statement due to lock timeout</p>
                </div>

                <div className="am-exc">
                  <p className="mb-1.5 text-[12px] font-medium text-ink/70">Exception</p>
                  <div className="overflow-hidden rounded-[3px] border border-rule font-mono text-[11.5px] leading-[1.7]">
                    <p className="truncate border-b border-rule/70 px-3 py-1 text-ink/45">
                      shop/api/checkout.py, line 41, in <span className="text-ink/60">create_order</span>
                    </p>
                    <div className="am-line border-l-2 border-red bg-red/[0.05] px-3 py-1">
                      <p className="truncate text-ink/60">
                        inventory/reserve.py, line 86, in <span className="text-ink/80">reserve</span>
                      </p>
                      <p className="truncate text-ink">rows = select_for_update(cart.skus)</p>
                    </div>
                  </div>
                </div>

                <dl className="grid grid-cols-[72px_minmax(0,1fr)] gap-y-1 text-[12px]">
                  <dt className="text-muted">Body</dt>
                  <dd className="truncate font-mono text-[11.5px] text-ink/60">{'{"error": "checkout_unavailable"}'}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </Screen>
    </PlayOnView>
  );
}
