import { Eagle } from "@/components/logos";
import { OPENED, SlackChannel, SlackMessage } from "./slack";

/**
 * The hero's screen: the Slack message that wakes you, beside the incident it opened in apiLens.
 * The message is the focal point (white, forward); the incident sits behind it, quieter, and
 * answers the next question: what broke, for whom, and that the alert was delivered. The
 * incident follows the real page (apps/ui components/incidents/incidents.tsx): reference, state,
 * title, the one-sentence summary, then its alert and the
 * Activity entry that says Slack was told, on one line.
 */
export function AlertsHero() {
  return (
    <div className="alx-hero">
      <SlackChannel className="alx-hero__slack">
        <SlackMessage post={OPENED} brief />
      </SlackChannel>
      <IncidentPeek />
    </div>
  );
}

/** INC-42 in apiLens, as the "View incident" button opens it. */
function IncidentPeek() {
  return (
    <figure className="alx-inc" aria-label="The incident in apiLens">
      <figcaption className="alx-inc__bar">
        <Eagle size={16} />
        <span className="font-mono text-[11.5px] text-ink/70">INC-42</span>
        <span className="alx-state alx-state--open">Open</span>
        <span className="text-muted">started 1 minute ago</span>
        <span className="ml-auto text-muted max-sm:hidden">northwind</span>
      </figcaption>
      <div className="alx-inc__body">
        <p className="alx-inc__title mt-0">Checkout failing on shop</p>
        <p className="alx-inc__sum">
          <b>312 failed requests</b> on <b>2 endpoints</b> of shop in production, for 1 minute so far. Mostly <b>503 Service Unavailable</b> (96%). <b>12 consumers</b> hit.
        </p>

        <p className="alx-inc__foot">
          <span className="min-w-0 truncate">
            <span className="text-ink/80">Server error rate over 5%</span> <span className="alx-firing">Firing</span>
          </span>
          <span className="shrink-0">
            <span className="text-ink/80">Notified #api-alerts</span> <time className="font-mono text-[11px]">03:12</time>
          </span>
        </p>
      </div>
    </figure>
  );
}
