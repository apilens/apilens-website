import "./two-nights.css";
import { siDatadog, siGithub, siGrafana, siKibana, siNewrelic, type SimpleIcon } from "simple-icons";
import { Chapter } from "./incident";
import { Eagle, Logo } from "./logos";
import { PlayOnView } from "./play-on-view";

/**
 * P0 · The proof under the hero: one bad update at 03:02, lived twice. Left, nobody is watching and
 * a customer's email is the alarm. Right, apiLens is, and you hear first. Each side reads like the
 * notifications you'd really get: the real app icons in their own colours, the app and the time,
 * then the message. Both feeds arrive together, quickly, once in view (two-nights.css). Times
 * match the incident story below (alert 03:12, complaint 03:31, fixed 03:24).
 */

type Icon = SimpleIcon | "slack" | "gmail" | "apilens" | "tools" | "check" | "wait";

type Item = { at: string; icon: Icon; app?: string; text: string; tone?: "bad" | "alert" | "good" | "quiet" };

const WITHOUT: Item[] = [
  { at: "03:02", icon: siGithub, app: "New version", text: "Update v2.4.1 is live." },
  { at: "", icon: "wait", text: "29 minutes go by. Nobody knows.", tone: "quiet" },
  { at: "03:31", icon: "gmail", app: "Customer issue", text: "A customer: “I can’t pay. Checkout keeps failing.”", tone: "bad" },
  { at: "03:40", icon: "tools", app: "Six tools open", text: "You dig through logs and dashboards." },
  { at: "05:12", icon: "check", app: "Fixed", text: "2 hours 10 minutes after it broke." },
];

const WITH: Item[] = [
  { at: "03:02", icon: siGithub, app: "New version", text: "Update v2.4.1 is live." },
  { at: "03:12", icon: "slack", app: "Alert", text: "Checkout is failing for 14% of users since v2.4.1.", tone: "alert" },
  { at: "03:15", icon: "apilens", app: "Cause found", text: "The cause: cart.py, line 88. A fix is ready to review." },
  { at: "03:24", icon: "check", app: "Fixed", text: "22 minutes after it broke. No customer noticed.", tone: "good" },
];

const TOOLS: SimpleIcon[] = [siGrafana, siKibana, siDatadog, siNewrelic];

function Brand({ icon, size = 14 }: { icon: SimpleIcon; size?: number }) {
  return (
    <svg role="img" aria-label={icon.title} viewBox="0 0 24 24" width={size} height={size} fill={`#${icon.hex}`}>
      <path d={icon.path} />
    </svg>
  );
}

/** The app's icon as a small app tile, in its real colours. */
function Tile({ icon }: { icon: Icon }) {
  if (icon === "wait")
    return (
      <span className="tn-tile tn-tile--wait" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 22h14M5 2h14M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2" />
        </svg>
      </span>
    );
  if (icon === "tools")
    return (
      <span className="tn-tools" aria-label="Grafana, Kibana, Datadog, New Relic and two more">
        {TOOLS.map((t) => (
          <span key={t.slug} className="tn-tile">
            <Brand icon={t} size={13} />
          </span>
        ))}
        <span className="tn-tile tn-tile--more">+2</span>
      </span>
    );
  return (
    <span className={`tn-tile ${icon === "check" ? "tn-tile--check" : ""}`} aria-hidden="true">
      {icon === "apilens" ? (
        <Eagle size={18} />
      ) : icon === "gmail" ? (
        <Logo name="gmail" size={14} />
      ) : icon === "slack" ? (
        <Logo name="slack" size={14} />
      ) : icon === "check" ? (
        <svg viewBox="0 0 16 16" width={12} height={12} fill="currentColor">
          <path d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z" />
        </svg>
      ) : (
        <Brand icon={icon} />
      )}
    </span>
  );
}

function Row({ item, i }: { item: Item; i: number }) {
  if (item.tone === "quiet")
    return (
      <li className="tn-row is-quiet" style={{ "--i": i } as React.CSSProperties}>
        <Tile icon={item.icon} />
        <p className="tn-text">{item.text}</p>
      </li>
    );
  return (
    <li className={`tn-row ${item.tone ? `is-${item.tone}` : ""}`} style={{ "--i": i } as React.CSSProperties}>
      <Tile icon={item.icon} />
      <div className="min-w-0">
        <p className="tn-app">
          <span className="tn-name">{item.app}</span>
          <time className="tn-at">{item.at}</time>
        </p>
        <p className="tn-text">{item.text}</p>
      </div>
    </li>
  );
}

function Side({ good, items, found, broken }: { good: boolean; items: Item[]; found: string; broken: string }) {
  return (
    <figure className={`tn-card marks ${good ? "is-good" : "is-bad"}`}>
      <figcaption className="tn-head">
        <span className="flex items-center gap-2">
          <i className={`block h-2 w-2 rounded-full ${good ? "bg-green" : "bg-red"}`} />
          {good ? "With apiLens" : "Without apiLens"}
        </span>
      </figcaption>
      <ol className="tn-log">
        {items.map((it, i) => (
          <Row key={i} item={it} i={i} />
        ))}
      </ol>
      <dl className="tn-stats">
        <div>
          <dt>Who found it</dt>
          <dd>{found}</dd>
        </div>
        <div>
          <dt>Broken for</dt>
          <dd>{broken}</dd>
        </div>
      </dl>
    </figure>
  );
}

export function TwoNights() {
  return (
    <Chapter
      id="proof"
      more={{ href: "/product/alerts", label: "Know more about alerts and uptime" }}
      tone="bg-paper"
      title={
        <>
          Who finds the bug first?
          <br />
          <em>You, or your customer.</em>
        </>
      }
      lede="Same bug, same night. Once with nobody watching, once with apiLens watching."
    >
      <PlayOnView className="two-nights grid gap-5 md:grid-cols-2">
        <Side good={false} items={WITHOUT} found={"A customer"} broken="2 h 10 min" />
        <Side good items={WITH} found="You" broken="22 min" />
      </PlayOnView>
      <p className="font-mono text-[11.5px] text-muted/70">An example night.</p>
    </Chapter>
  );
}
