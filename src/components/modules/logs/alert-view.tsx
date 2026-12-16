import { Eagle, Logo } from "@/components/logos";
import { PlayOnView } from "@/components/play-on-view";
import { AppFrame } from "./data";

/**
 * Get told: an alert rule on error logs for one endpoint (apps/ui components/alerts/rule-editor.tsx,
 * metric "Error logs", lib/alerts.ts), and the Slack message it posts when it trips, worded as the
 * server words it (internal/alerts/notification.go SlackPayload). The message is the focal point.
 *
 * Plays once in view (logs.css, `.lg-alert`): the rule sits there, then the Slack message lands
 * and its details follow. Resting styles are the end.
 */

/** A labelled value of the rule form, read-only. */
function Field({ label, value, wide }: { label: string; value: string; wide?: boolean }) {
  return (
    <span className={`flex min-w-0 flex-col gap-1 text-[11.5px] text-muted ${wide ? "col-span-2" : ""}`}>
      {label}
      <span className="truncate rounded-[4px] border border-rule bg-card px-2.5 py-[5px] text-[12.5px] text-ink/75">{value}</span>
    </span>
  );
}

const FACTS: [string, string][] = [
  ["App", "checkout"],
  ["Environment", "production"],
  ["Metric", "Error logs"],
  ["Value", "14"],
  ["Threshold", "> 0"],
  ["Window", "5 minutes"],
];

export function AlertView() {
  return (
    <PlayOnView className="lg-alert grid items-center gap-[clamp(16px,2.4vw,32px)] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      {/* the rule, in apiLens */}
      <AppFrame title={<span className="font-semibold">Checkout error logs</span>} className="lg-rule">
        <div className="flex flex-col gap-[clamp(10px,1.8vh,16px)] px-4 py-[clamp(12px,2vh,18px)]">
          <div>
            <p className="mb-2 text-[12.5px] font-medium text-ink/80">What to watch</p>
            <div className="grid grid-cols-2 gap-2.5">
              <Field label="App" value="checkout" />
              <Field label="Environment" value="production" />
              <Field label="Endpoint" value="POST /api/checkout" wide />
            </div>
          </div>
          <div>
            <p className="mb-2 text-[12.5px] font-medium text-ink/80">Condition</p>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              <Field label="Metric" value="Error logs" />
              <Field label="When it" value="is above" />
              <Field label="Threshold" value="0" />
              <Field label="Over the last" value="5 min" />
            </div>
          </div>
          <div>
            <p className="mb-2 text-[12.5px] font-medium text-ink/80">Notify</p>
            <p className="flex flex-wrap gap-x-5 gap-y-1.5 text-[12.5px] text-ink/75">
              <span className="flex items-center gap-2">
                <i aria-hidden="true" className="grid h-[14px] w-[14px] place-items-center rounded-[3px] bg-ink">
                  <svg viewBox="0 0 16 16" width="10" height="10" fill="none" stroke="var(--paper)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3.5 8.5l3 3 6-7" />
                  </svg>
                </i>
                checkout-alerts <span className="text-muted">Slack</span>
              </span>
              <span className="flex items-center gap-2">
                <i aria-hidden="true" className="h-[14px] w-[14px] rounded-[3px] border border-rule bg-card" />
                On call <span className="text-muted">Email</span>
              </span>
            </p>
          </div>
        </div>
      </AppFrame>

      {/* the message it posts, in Slack */}
      <div className="lg-slack order-first overflow-hidden lg:order-none rounded-[6px] border border-[#dddddd] bg-white shadow-[0_24px_50px_-30px_rgba(22,20,15,0.45)]">
        <div className="flex items-center gap-2 border-b border-[#e8e8e8] px-4 py-2.5 text-[13px] text-[#1d1c1d]">
          <Logo name="slack" size={15} />
          <span className="font-semibold"># checkout-alerts</span>
        </div>
        <div className="flex gap-3 px-4 py-[clamp(12px,2vh,18px)]">
          <Eagle size={34} className="shrink-0 rounded-[6px] ring-1 ring-[#e8e8e8]" />
          <div className="min-w-0 flex-1 text-[#1d1c1d]">
            <p className="flex items-baseline gap-2 text-[13.5px]">
              <span className="font-bold">apiLens</span>
              <span className="text-[11.5px] text-[#616061]">3:12 AM</span>
            </p>
            <p className="mt-1.5 text-[clamp(15px,1.3vw,17px)] font-bold">Triggered: Checkout error logs</p>
            <p className="mt-1 text-[13.5px] leading-[1.5]">
              Error logs on checkout (production) is <strong className="font-bold">14</strong>, &gt; 0 over the last 5 minutes.
            </p>
            <dl className="lg-facts mt-3 grid grid-cols-2 gap-x-6 gap-y-2 text-[12.5px] sm:grid-cols-3">
              {FACTS.map(([k, v]) => (
                <div key={k}>
                  <dt className="font-bold">{k}</dt>
                  <dd className="text-[#1d1c1d]/80">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-[11.5px] text-[#616061]">Started today at 3:12 AM</p>
            <span className="mt-3 inline-flex rounded-[4px] border border-[#c8c8c8] px-3 py-1 text-[12.5px] font-bold">View incident</span>
          </div>
        </div>
      </div>
    </PlayOnView>
  );
}
