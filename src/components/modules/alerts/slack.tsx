import { Eagle, Logo } from "@/components/logos";

/**
 * A Slack channel holding apiLens's incident message, laid out the way apiLens really posts it
 * (internal/alerts/notification.go `SlackPayload`): a header line, one summary sentence, the
 * facts in two columns, when it started, and a "View incident" button (set
 * beside the context line here, to keep the hero short). Slack's own light theme
 * and colours, so it reads as the message on your phone at 3 a.m., not as a mockup.
 */

export type SlackFact = [title: string, value: string];

export type SlackPost = {
  /** "3:12 AM", as Slack prints it beside the sender. */
  at: string;
  /** The header block: `INC-42 opened: …`. */
  title: string;
  summary: string;
  facts: SlackFact[];
  /** The context line under the facts. */
  context: string;
  resolved?: boolean;
};

/** The channel frame: Slack's header bar with the channel name, then the posts. */
export function SlackChannel({ channel = "api-alerts", className = "", children }: { channel?: string; className?: string; children: React.ReactNode }) {
  return (
    <figure className={`alx-slack ${className}`}>
      <figcaption className="alx-slack__bar">
        <Logo name="slack" size={14} />
        <span className="alx-slack__chan">
          <span className="text-[#616061]"># </span>
          {channel}
        </span>
        <span className="alx-slack__ws">northwind</span>
      </figcaption>
      <div className="alx-slack__body">{children}</div>
    </figure>
  );
}

/** One apiLens message in the channel. `brief` leaves the facts out, for the short hero. */
export function SlackMessage({ post, brief = false, className = "" }: { post: SlackPost; brief?: boolean; className?: string }) {
  return (
    <article className={`alx-msg ${post.resolved ? "is-resolved" : ""} ${className}`}>
      <span className="alx-msg__avatar" aria-hidden="true">
        <Eagle size={22} />
      </span>
      <div className="min-w-0">
        <p className="alx-msg__who">
          <span className="font-bold text-[#1d1c1d]">apiLens</span>
          <time className="alx-msg__at">{post.at}</time>
        </p>
        <p className="alx-msg__title">{post.title}</p>
        <p className="alx-msg__summary">{post.summary}</p>
        {!brief && post.facts.length > 0 && (
          <dl className="alx-msg__facts">
            {post.facts.map(([t, v]) => (
              <div key={t}>
                <dt>{t}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        )}
        <p className="alx-msg__foot">
          <span className="alx-msg__btn">View incident</span>
          <span className="alx-msg__ctx">{post.context}</span>
        </p>
      </div>
    </article>
  );
}

/** INC-42 as apiLens posts it when it opens: the hero's alert. */
export const OPENED: SlackPost = {
  at: "3:12 AM",
  title: "INC-42 opened: Checkout failing on shop",
  summary: "High severity in production on shop. It has been open for 1 minute.",
  facts: [
    ["Severity", "High"],
    ["Environment", "production"],
    ["Impact", "12 consumers, 2 endpoints, 14% failing"],
  ],
  context: "Started Dec 16 at 3:11 AM",
};

/** The same incident when it closes itself: the all clear. */
export const RESOLVED: SlackPost = {
  at: "3:34 AM",
  title: "INC-42 resolved: Checkout failing on shop",
  summary: "High severity in production on shop. It lasted 23 minutes.",
  facts: [
    ["State", "Resolved"],
    ["Duration", "23 minutes"],
  ],
  context: "Started Dec 16 at 3:11 AM, resolved at 3:34 AM",
  resolved: true,
};
