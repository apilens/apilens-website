import { Chapter } from "@/components/incident";
import { PlayOnView } from "@/components/play-on-view";

/**
 * Section 2: a rule reads like a sentence. The rule editor's real fields (apps/ui
 * components/alerts/rule-editor.tsx: Metric, App, Environment, When it, Threshold, Over the last,
 * Notify) set as one line you could say out loud, and under it the editor's own preview
 * (rule-preview.tsx): the last 24 hours as bars, the threshold, and how often it would have
 * breached, so you pick a number before it ever wakes you. On view the blanks fill in one by one,
 * then the bars rise and the two breaches turn red.
 */

/** The sentence: plain words between the fields the editor asks for. */
const SENTENCE: (string | [label: string, value: string])[] = [
  "When",
  ["Metric", "Server error rate (5xx)"],
  "of",
  ["App", "shop"],
  "in",
  ["Environment", "production"],
  "is",
  ["When it", "above"],
  ["Threshold", "5%"],
  "over the last",
  ["Over the last", "5 min"],
  "notify",
  ["Channel", "#api-alerts"],
];

/** Server error rate, one bar per 20 minutes over 24 hours: calm, with two short spikes past 5%. */
const BARS = Array.from({ length: 72 }, (_, i) => {
  const n = Math.abs(Math.sin(i * 1.7) * 0.5 + Math.sin(i * 0.43) * 0.4);
  if (i === 21 || i === 22) return [6.4, 7.8][i - 21];
  if (i === 57) return 5.9;
  return 0.6 + n * 1.6;
});
const TOP = 10;
const LIMIT = 5;

export function Rule() {
  let field = 0;
  return (
    <Chapter
      id="rules"
      tone="bg-paper"
      title={
        <>
          Rules in plain words, <em>tested before they ring.</em>
        </>
      }
      lede="Pick what to watch, the number that matters and where to send it. The preview shows how often it would have gone off yesterday."
    >
      <PlayOnView className="alx-rule marks mx-auto w-full max-w-[980px]">
        <p className="alx-rule__line">
          {SENTENCE.map((part, i) =>
            typeof part === "string" ? (
              <span key={i} className="alx-rule__word">
                {part}
              </span>
            ) : (
              <span key={i} className="alx-field" style={{ "--i": field++ } as React.CSSProperties} title={part[0]}>
                <span className="sr-only">{part[0]}: </span>
                {part[1]}
              </span>
            ),
          )}
        </p>

        <figure className="alx-prev">
          <figcaption className="alx-prev__head">
            <span className="font-medium text-ink/80">Preview, last 24 hours</span>
            <span className="alx-prev__count">Would have breached 2 times in the last 24 hours.</span>
          </figcaption>
          <div className="alx-prev__chart" role="img" aria-label="Server error rate over the last 24 hours, mostly under 2%, with two short spikes above the 5% threshold.">
            <span className="alx-prev__limit" style={{ bottom: `${(LIMIT / TOP) * 100}%` }}>
              <span>5%</span>
            </span>
            {BARS.map((v, i) => (
              <span key={i} className={`alx-bar ${v > LIMIT ? "is-over" : ""}`} style={{ height: `${(v / TOP) * 100}%`, "--i": i } as React.CSSProperties} />
            ))}
          </div>
          <p aria-hidden="true" className="alx-prev__axis">
            <span>yesterday 03:00</span>
            <span>now</span>
          </p>
        </figure>

        <p className="alx-rule__more">Or watch response time, traffic, error logs, CPU or memory, for one endpoint or one customer.</p>
      </PlayOnView>
    </Chapter>
  );
}
