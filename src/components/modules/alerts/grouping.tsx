import { Chapter } from "@/components/incident";
import { Logo } from "@/components/logos";
import { PlayOnView } from "@/components/play-on-view";

/**
 * Section 3: one problem, one incident, one message. Left, the four alerts the same outage sets
 * off within a few minutes: a rule, two Detectors and a health check (the alert sources in
 * internal/incidents/incidents.go). Right, the one incident they all join, drawn as a row of the
 * Incidents list (apps/ui components/incidents/incident-list.tsx: severity, title, reference, app,
 * environment, duration, impact), and the one Slack message it sent. Alerts of one app and
 * environment join the open incident for 10 minutes (JoinWindow); notifications go per incident.
 * On view the alerts arrive one by one and the incident's count climbs; the message stays at one.
 */

const ALERTS: [at: string, name: string, kind: string][] = [
  ["03:11", "Server error rate over 5%", "Alert rule"],
  ["03:12", "Error burn on POST /api/checkout", "Detector"],
  ["03:13", "Latency regression on POST /api/checkout", "Detector"],
  ["03:14", "GET shop.northwind.dev/health", "Health check"],
];

export function Grouping() {
  return (
    <Chapter
      id="one"
      tone="bg-paper-2"
      title={
        <>
          One alert per problem, <em>not a flood.</em>
        </>
      }
      lede="When one bug sets off four checks, they join one incident and Slack gets one message. If it breaks again soon after, the same incident reopens."
    >
      <PlayOnView className="alx-one marks mx-auto grid w-full max-w-[980px] grid-cols-1 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div className="alx-one__fired">
          <p className="alx-one__h">What fired</p>
          <ol className="alx-one__list">
            {ALERTS.map(([at, name, kind], i) => (
              <li key={at} style={{ "--i": i } as React.CSSProperties}>
                <time>{at}</time>
                <span className="min-w-0">
                  <span className="block truncate text-ink/80">{name}</span>
                  <span className="block text-[12px] text-muted">{kind}, joined INC-42</span>
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className="alx-one__out">
          <p className="alx-one__h">What you get</p>
          <div className="alx-one__inc">
            <span className="alx-sev" aria-hidden="true" />
            <span className="min-w-0">
              <span className="block truncate font-medium text-ink/85">Checkout failing on shop</span>
              <span className="alx-one__meta">
                <span className="font-mono">INC-42</span>
                <span>shop</span>
                <span>production</span>
              </span>
            </span>
            <span className="alx-one__count" aria-label="4 alerts">
              {[1, 2, 3, 4].map((n) => (
                <span key={n} aria-hidden="true" style={{ "--i": n - 1 } as React.CSSProperties}>
                  {n} {n === 1 ? "alert" : "alerts"}
                </span>
              ))}
            </span>
          </div>

          <p className="alx-one__msg">
            <span className="alx-one__big">1</span>
            <span className="flex flex-col gap-1">
              <span className="text-[15px] text-ink">message in Slack</span>
              <span className="flex items-center gap-1.5 text-[13px] text-muted">
                <Logo name="slack" size={12} /> #api-alerts, not four
              </span>
            </span>
          </p>
        </div>
      </PlayOnView>
    </Chapter>
  );
}
