/**
 * The waterfall as the apiLens trace page draws it (apps/ui components/traces/waterfall.tsx): the
 * step list on the left (op, then the statement or URL, then the service), the timeline on the
 * right with one bar per step and its duration after it. Calm like the app: every bar the same
 * light neutral, the one that matters in ink with its finding chip ("Slow query", "N+1 query").
 *
 * Bars replay the request: each grows over its own share of a short clock, so a slow step is
 * visibly the one still drawing. `play="load"` runs on page load (the hero), `play="view"` waits
 * for the parent `PlayOnView`. Resting styles are the finished waterfall (request-steps.css).
 */

export type Step = {
  op: string;
  desc: string;
  /** Service name, shown muted after the description when a trace spans services. */
  svc?: string;
  /** ms from the start of the request */
  start: number;
  end: number;
  depth: number;
  /** How many steps sit under this one (kept for the data; the marketing screen leaves the pill out). */
  count?: number;
  /** The one step this screen is about. */
  hot?: boolean;
  /** Finding chip on the row, as the app marks a performance issue on its span. */
  chip?: string;
  /** Autogrouped row: this many like calls folded into one, drawn as one segment each. */
  group?: number;
  /** The duration shown, when it is not end minus start (a group shows its calls' sum). */
  ms?: number;
};

/** `durationText` from apps/ui lib/waterfall.ts. */
export function dur(ms: number) {
  if (ms < 1000) return `${ms < 10 ? Math.round(ms * 10) / 10 : Math.round(ms)} ms`;
  return `${(ms / 1000).toFixed(2)} s`;
}

export function Waterfall({
  steps,
  total,
  ticks,
  play,
  clock = 1.8,
  delay = 0.2,
  split = "48%",
}: {
  steps: Step[];
  total: number;
  ticks: number[];
  play: "load" | "view";
  /** Seconds the whole request takes to replay. */
  clock?: number;
  /** Seconds before the replay starts. */
  delay?: number;
  /** Width of the step list on wide screens. */
  split?: string;
}) {
  const x = (ms: number) => (ms / total) * 100;
  const at = (ms: number) => `${(delay + (ms / total) * clock).toFixed(3)}s`;
  const len = (ms: number) => `${Math.max(0.12, (ms / total) * clock).toFixed(3)}s`;
  const after = delay + clock;

  return (
    <div className={`rs-wf ${play === "load" ? "rs-load" : ""}`} style={{ "--split": split, "--after": `${after}s` } as React.CSSProperties}>
      <div className="rs-wf-head" aria-hidden="true">
        <span className="rs-wf-list" />
        <span className="rs-wf-time">
          {ticks.map((t) => (
            <span key={t} className="rs-tick" style={{ left: `${x(t)}%` }}>
              {t === 0 ? "0" : dur(t)}
            </span>
          ))}
        </span>
      </div>
      <ol className="rs-wf-body">
        {steps.map((s, i) => {
          const left = x(s.start);
          const width = x(s.end) - left;
          // as the app places it: after the bar, else before it, else inside it
          const place = left + width < 82 ? "after" : left > 18 ? "before" : "inside";
          const pos: React.CSSProperties =
            place === "after"
              ? { left: `calc(${left + width}% + 6px)` }
              : place === "before"
                ? { right: `calc(${100 - left}% + 6px)` }
                : { right: `calc(${100 - left - width}% + 6px)` };
          return (
            <li key={i} className={`rs-row ${s.hot ? "is-hot" : ""} ${i % 2 ? "is-odd" : ""}`}>
              <span className="rs-wf-list rs-label" style={{ paddingLeft: `${8 + s.depth * 16}px` }}>
                <span className="rs-op">{s.group ? `${s.group} ×` : s.op}</span>
                <span className="rs-desc">{s.group ? `${s.op} ${s.desc}` : s.desc}</span>
                {s.svc && <span className="rs-svc">{s.svc}</span>}
                {s.chip && (
                  <span className="rs-chip" style={{ "--at": `${after + 0.1}s` } as React.CSSProperties}>
                    {s.chip}
                  </span>
                )}
              </span>
              <span className="rs-wf-time rs-track" aria-hidden="true">
                {s.group ? (
                  Array.from({ length: s.group }, (_, k) => {
                    const step = (s.end - s.start) / s.group!;
                    const a = s.start + k * step;
                    return <i key={k} className="rs-bar rs-seg" style={{ left: `${x(a)}%`, width: `${x(step * 0.86)}%`, "--dl": at(a), "--du": "0.12s" } as React.CSSProperties} />;
                  })
                ) : (
                  <i className="rs-bar" style={{ left: `${left}%`, width: `max(2px, ${width}%)`, "--dl": at(s.start), "--du": len(s.end - s.start) } as React.CSSProperties} />
                )}
                <span
                  className={`rs-dur is-${place}`}
                  style={{ ...pos, "--dl": at(s.end) } as React.CSSProperties}
                >
                  {dur(s.ms ?? s.end - s.start)}
                </span>
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
