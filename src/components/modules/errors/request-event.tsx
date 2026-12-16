import { PlayOnView } from "@/components/play-on-view";
import { BUG, REQUEST } from "./data";

/**
 * Section 2: one event of the issue, as the issue page shows it (apps/ui issues/issue-events.tsx):
 * the event stepper, the failed call and its facts, then the request and the response side by side
 * with the headers and body your app captured. Sensitive headers arrive already hidden.
 *
 * The one thing to read is what the guest sent: no address. Plays once in view: the two halves
 * arrive, then that line is marked.
 */

const REQ_HEADERS: [string, string][] = [
  ["content-type", "application/json"],
  ["authorization", "[redacted]"],
  ["user-agent", "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1)"],
];
const REQ_BODY: { k: string; v: string; hot?: boolean }[] = [
  { k: "cart_id", v: '"c_8812"' },
  { k: "guest", v: "true" },
  { k: "items", v: "3" },
  { k: "address", v: "null", hot: true },
];

const RES_HEADERS: [string, string][] = [
  ["content-type", "application/json"],
  ["x-request-id", "req_7Hc2kQ"],
];
const RES_BODY: { k: string; v: string }[] = [{ k: "error", v: '"internal_error"' }];

/** The stepper's arrows. */
function Chevron({ flip = false }: { flip?: boolean }) {
  return (
    <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={flip ? { transform: "scaleX(-1)" } : undefined}>
      <path d="m6 3.5 4.5 4.5L6 12.5" />
    </svg>
  );
}

function Headers({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="er-hdrs">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function Body({ rows }: { rows: { k: string; v: string; hot?: boolean }[] }) {
  return (
    <pre className="er-json">
      <span>{"{"}</span>
      {rows.map((r, i) => (
        <span key={r.k} className={r.hot ? "er-json-hot" : undefined}>
          {`  "${r.k}": ${r.v}${i < rows.length - 1 ? "," : ""}`}
        </span>
      ))}
      <span>{"}"}</span>
    </pre>
  );
}

export function RequestEvent() {
  return (
    <PlayOnView className="er-event er-win marks mx-auto w-full max-w-[1040px]">
      <div className="er-win__in">
        <div className="er-bar">
          <span className="font-medium text-ink/80">Event 1 of {BUG.events}</span>
          <span className="er-choices ml-auto">
            <span aria-current="true">Latest</span>
            <span>Oldest</span>
            <span aria-hidden="true">
              <Chevron flip />
            </span>
            <span aria-hidden="true">
              <Chevron />
            </span>
          </span>
        </div>

        <div className="er-ev-top">
          <p className="er-line">
            <span className="er-status">{REQUEST.status}</span>
            <span className="font-medium">{REQUEST.method}</span>
            <span className="font-mono">{REQUEST.path}</span>
          </p>
          <dl className="er-facts er-facts--row">
            <div>
              <dt>When</dt>
              <dd>{REQUEST.when}</dd>
            </div>
            <div>
              <dt>Environment</dt>
              <dd>{BUG.env}</dd>
            </div>
            <div>
              <dt>Release</dt>
              <dd className="font-mono">{BUG.release}</dd>
            </div>
            <div>
              <dt>Consumer</dt>
              <dd className="font-mono">{REQUEST.consumer}</dd>
            </div>
            <div className="er-wide">
              <dt>Trace</dt>
              <dd className="font-mono">{REQUEST.trace}</dd>
            </div>
          </dl>
        </div>

        <div className="er-halves">
          <section aria-label="Request" className="er-half" style={{ "--i": 0 } as React.CSSProperties}>
            <h4 className="er-h">Request</h4>
            <Headers rows={REQ_HEADERS} />
            <Body rows={REQ_BODY} />
          </section>
          <section aria-label="Response" className="er-half" style={{ "--i": 1 } as React.CSSProperties}>
            <h4 className="er-h">
              Response <span className="font-normal text-muted">after 142 ms</span>
            </h4>
            <Headers rows={RES_HEADERS} />
            <Body rows={RES_BODY} />
          </section>
        </div>
      </div>
    </PlayOnView>
  );
}
