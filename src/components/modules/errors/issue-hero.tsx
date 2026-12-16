import { Eagle } from "@/components/logos";
import { BUG, FRAMES, REQUEST } from "./data";

/**
 * The hero screen: one issue on apiLens's Errors page, as the app lays it out
 * (apps/ui issues/issue-detail.tsx and issue-events.tsx): what it is and where it is raised, its
 * event and consumer totals and the release it first showed up in, then the exception with the
 * app's own frames, innermost first, beside the request that raised it. Kept short so the whole
 * hero fits one laptop screen; taller screens get one more frame and fact (errors.css).
 *
 * The one thing to read is the line that failed. It is marked once the hero has settled (a plain
 * load animation in errors.css, since the hero is on screen from the start).
 */
export function IssueHero() {
  return (
    <div className="er-win marks">
      <div className="er-win__in">
        <header className="er-head">
          <div className="min-w-0">
            <p className="er-ref">
              <span className="flex items-center gap-2 font-medium text-ink/80">
                <Eagle size={16} />
                Errors
              </span>
              <span>Exception</span>
              <span className="er-state">
                <i aria-hidden="true" />
                New
              </span>
            </p>
            <h3 className="er-title">
              <span className="er-type">{BUG.type}</span>: {BUG.message}
            </h3>
            <p className="er-culprit">
              <span className="font-mono">{BUG.culprit}</span>
              <span>{BUG.app}</span>
            </p>
          </div>
          <dl className="er-totals">
            <div>
              <dt>Events</dt>
              <dd>{BUG.events}</dd>
            </div>
            <div>
              <dt>Consumers</dt>
              <dd>{BUG.consumers}</dd>
            </div>
            <div>
              <dt>First seen in</dt>
              <dd className="font-mono text-[0.8em]">{BUG.release}</dd>
            </div>
          </dl>
        </header>

        <div className="er-body">
          <section aria-label="Exception" className="er-col">
            <h4 className="er-h">
              Exception <span className="er-h-note">Your code only</span>
            </h4>
            <ol className="er-frames">
              {FRAMES.map((f, i) => (
                <li key={f.loc} className={`${f.hot ? "er-hot" : ""} ${i === 2 ? "er-tall" : ""}`}>
                  <span className="er-loc">{f.loc}</span>
                  <span className="er-inapp">In app</span>
                  <code className="er-code">{f.code}</code>
                </li>
              ))}
            </ol>
          </section>

          <section aria-label="The request that raised it" className="er-col er-col--side">
            <h4 className="er-h">Request</h4>
            <p className="er-line">
              <span className="er-status">{REQUEST.status}</span>
              <span className="font-medium">{REQUEST.method}</span>
              <span className="font-mono">{REQUEST.path}</span>
            </p>
            <dl className="er-facts">
              <div>
                <dt>When</dt>
                <dd>{REQUEST.when}</dd>
              </div>
              <div>
                <dt>Consumer</dt>
                <dd className="font-mono">{REQUEST.consumer}</dd>
              </div>
              <div className="er-tall">
                <dt>Release</dt>
                <dd className="font-mono">{BUG.release}</dd>
              </div>
            </dl>
          </section>
        </div>
      </div>
    </div>
  );
}
