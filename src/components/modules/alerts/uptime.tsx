import { Chapter } from "@/components/incident";
import { PlayOnView } from "@/components/play-on-view";
import { RESOLVED, SlackChannel, SlackMessage } from "./slack";

/**
 * Section 4: checked every minute, and told when it is over. Left, one health check as the
 * Health checks settings page shows it (apps/ui components/project-settings/health-checks.tsx:
 * status, GET and the URL, app, environment, what it expects, the last probe, and the recent
 * failure with Result, Latency and Attempts). apiLens calls the URL every minute from its own
 * server with one retry (internal/alerts/healthcheck.go). Right, the all clear: once every alert
 * has been quiet for 10 minutes the incident resolves itself (AutoResolveAfter) and Slack gets
 * the resolved message. On view the check turns from Failing to Passing, then the message lands.
 */
export function Uptime() {
  return (
    <Chapter
      id="clear"
      tone="bg-paper"
      title={
        <>
          Checked every minute, <em>all clear when it’s back.</em>
        </>
      }
      lede="apiLens calls your health URL every minute, and your app checks in every minute too. When everything stays fine for ten minutes, the incident closes itself and Slack hears it."
    >
      <PlayOnView className="alx-up mx-auto grid w-full max-w-[980px] grid-cols-1 items-center gap-[clamp(16px,3vh,32px)] md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-10">
        <figure className="alx-hc marks" aria-label="The health check in apiLens">
          <div className="alx-hc__head">
            <span className="alx-hc__status" aria-label="Passing">
              <span className="alx-hc__down" aria-hidden="true">
                Failing
              </span>
              <span className="alx-hc__up" aria-hidden="true">
                Passing
              </span>
            </span>
            <p className="alx-hc__url">
              <span className="font-mono text-[11px] font-semibold text-ink/55">GET</span>
              <code>https://shop.northwind.dev/health</code>
            </p>
          </div>
          <p className="alx-hc__meta">shop, production, expects 200. Last probe 03:24: passing in 84 ms</p>
          <div className="alx-hc__fail">
            <p className="alx-hc__h">Recent failures</p>
            <p className="alx-hc__when">
              03:14 to 03:24
            </p>
            <dl className="alx-hc__facts">
              <div>
                <dt>Result</dt>
                <dd>HTTP 503, expected 200</dd>
              </div>
              <div>
                <dt>Latency</dt>
                <dd>212 ms</dd>
              </div>
              <div>
                <dt>Attempts</dt>
                <dd>2 (retried once)</dd>
              </div>
            </dl>
          </div>
        </figure>

        <SlackChannel className="alx-up__slack">
          <SlackMessage post={RESOLVED} />
        </SlackChannel>
      </PlayOnView>
    </Chapter>
  );
}
