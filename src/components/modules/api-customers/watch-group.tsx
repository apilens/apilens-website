import { Eagle, Logo } from "@/components/logos";
import { PlayOnView } from "@/components/play-on-view";

/**
 * Section 3, watch a group: the alert rule editor's "What to watch" and "Condition" (apps/ui
 * components/alerts/rule-editor.tsx on main-sandbox), narrowed to the Enterprise consumer group,
 * and the Slack message it sends, worded as the notifier words it (internal/alerts/notification.go:
 * "Triggered: <rule>", then "<metric> on <app> (<env>) is <value>, <threshold> over the last
 * <window>."). Plays once in view: the group fills in, then the message lands.
 */

const SCOPE: [string, string, "set" | "empty" | "hot"][] = [
  ["App", "orders-api", "set"],
  ["Environment", "production", "set"],
  ["Endpoint", "GET /orders/{id}", "empty"],
  ["Consumer", "acme-corp", "empty"],
  ["Consumer group", "Enterprise", "hot"],
];


export function WatchGroup() {
  return (
    <PlayOnView className="ac-watch grid grid-cols-1 items-center gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-10">
      {/* the rule, as the editor shows it */}
      <div className="marks">
        <div className="rounded-[2px] border border-rule bg-card">
          <div className="border-b border-rule px-5 py-3">
            <p className="text-[14px] font-medium text-ink/80">What to watch</p>
            <p className="mt-0.5 text-[12.5px] text-muted">Narrow any request metric to one consumer, a consumer group or an endpoint.</p>
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-[clamp(8px,1.6vh,14px)] px-5 py-[clamp(12px,2.2vh,18px)] sm:grid-cols-3">
            {SCOPE.map(([label, value, kind]) => (
              <Field key={label} label={label} value={value} kind={kind} />
            ))}
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-3 border-t border-rule px-5 py-[clamp(12px,2.2vh,18px)] sm:grid-cols-[minmax(0,1.6fr)_minmax(0,0.7fr)_minmax(0,0.8fr)]">
            <div className="col-span-2 sm:col-span-1">
              <Field label="Metric" value="Server error rate (5xx)" />
            </div>
            <Field label="Above" value="2%" />
            <Field label="Over" value="5 minutes" />
          </div>
        </div>
      </div>

      {/* what lands in the team's channel */}
      <div className="ac-slack marks">
        <div className="rounded-[2px] border border-[#dddddd] bg-white">
          <div className="flex items-center gap-2 border-b border-[#eeeeee] px-4 py-2.5 text-[13px] text-[#1d1c1d]">
            <Logo name="slack" size={14} />
            <span className="font-semibold"># customer-success</span>
          </div>
          <div className="flex gap-3 px-4 py-4">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] border border-[#eeeeee] bg-white">
              <Eagle size={24} />
            </span>
            <div className="min-w-0 text-[14.5px] leading-[1.5] text-[#1d1c1d]">
              <p className="flex items-baseline gap-2">
                <span className="font-bold">apiLens</span>
                <span className="rounded-[3px] bg-[#e8e8e8] px-1 text-[10.5px] font-semibold text-[#616061]">APP</span>
                <span className="text-[12px] text-[#616061]">09:07</span>
              </p>
              <p className="mt-1 font-bold">Triggered: Enterprise customers failing</p>
              <p className="mt-0.5 text-[#1d1c1d]/70">Server error rate (5xx) on orders-api (production) is 6.14%, &gt; 2% over the last 5 minutes.</p>
            </div>
          </div>
        </div>
      </div>
    </PlayOnView>
  );
}

/** One field of the editor: a small label over a filled, empty (placeholder) or just-set value. */
function Field({ label, value, kind = "set" }: { label: string; value: string; kind?: "set" | "empty" | "hot" }) {
  return (
    <div className="min-w-0">
      <p className="mb-1 text-[12px] text-muted">{label}</p>
      <p
        className={`truncate rounded-[4px] border px-2.5 py-[clamp(4px,0.8vh,6px)] text-[13.5px] ${
          kind === "hot" ? "ac-group border-ink bg-card font-medium text-ink" : kind === "empty" ? "border-rule bg-paper text-muted/60" : "border-rule bg-card text-ink/70"
        }`}
      >
        {value}
      </p>
    </div>
  );
}
