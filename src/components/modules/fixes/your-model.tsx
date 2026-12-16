import { PlayOnView } from "@/components/play-on-view";

/**
 * Section 4 · Bring your own AI model. Left: the two ways to run the fixes, as a ruled list, your
 * own key picked. Right: what the model is shown about the failed checkout, with the buyer's email
 * and card already replaced inside the app (the SDK's redaction writes "[redacted]"). The focal
 * point is the chosen model; the request stays lighter.
 *
 * Plays once in view (`.fx-model` in fixes.css): the choices arrive, then the request, and the
 * hidden values settle last. About 1.3 s.
 */

const CHOICES: { name: string; how: string; on?: boolean; key?: boolean }[] = [
  { name: "Your own AI key", how: "From the AI company you already use.", on: true, key: true },
  { name: "A model you run yourself", how: "On your own servers, if your code must stay in house." },
];

const BODY: [string, string, boolean?][] = [
  ["email", "[redacted]", true],
  ["card_number", "[redacted]", true],
  ["coupon", "null"],
  ["items", "2"],
  ["total", "84.00"],
];

export function YourModel() {
  return (
    <PlayOnView className="fx-model grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-8">
      {/* the choice */}
      <div className="marks flex flex-col border border-rule bg-card">
        <p className="border-b border-rule px-5 py-3 text-[13px] text-muted">Which AI writes your fixes</p>
        <ul className="flex flex-1 flex-col">
          {CHOICES.map((c, i) => (
            <li
              key={c.name}
              className={`fx-choice flex flex-1 items-center gap-3.5 border-b border-rule px-5 py-[clamp(12px,2vh,18px)] last:border-b-0 ${c.on ? "" : "text-ink/60"}`}
              style={{ "--i": i } as React.CSSProperties}
            >
              <span className={`grid h-4 w-4 shrink-0 place-items-center rounded-full border ${c.on ? "border-ink" : "border-rule"}`}>
                {c.on && <i className="block h-2 w-2 rounded-full bg-ink" />}
              </span>
              <span className="grid h-5 w-5 shrink-0 place-items-center">
                {c.key ? <KeyGlyph /> : <ServerGlyph />}
              </span>
              <span className="flex min-w-0 flex-col">
                <span className={`text-[15px] ${c.on ? "font-medium" : ""}`}>{c.name}</span>
                <span className="text-[13px] text-muted">{c.how}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* what the model sees */}
      <div className="fx-seen overflow-hidden rounded-[4px] border border-rule bg-paper">
        <p className="flex items-center justify-between gap-3 border-b border-rule px-4 py-2.5 text-[13px]">
          <span className="min-w-0 truncate text-muted">What the model is shown</span>
          <span className="shrink-0 whitespace-nowrap font-mono text-[12px]">
            POST /api/checkout <span className="text-red">500</span>
          </span>
        </p>
        <pre className="overflow-x-auto px-4 py-3 font-mono text-[12.5px] leading-[1.75] text-ink/80">
          {"{\n"}
          {BODY.map(([k, v, hidden], i) => (
            <span key={k} className={hidden ? "fx-hidden" : ""}>
              {"  "}
              <span className="text-muted">&quot;{k}&quot;</span>: <span className={hidden ? "text-ink" : ""}>{v.startsWith("[") ? `"${v}"` : v}</span>
              {i < BODY.length - 1 ? ",\n" : "\n"}
            </span>
          ))}
          {"}"}
        </pre>
        <p className="border-t border-rule px-4 py-2.5 text-[13px] text-muted">Passwords and card numbers are removed inside your app, before anything is sent.</p>
      </div>
    </PlayOnView>
  );
}

/** A plain key outline for "your own AI key". */
function KeyGlyph() {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true" className="text-ink/70">
      <circle cx="6.5" cy="10" r="3.5" />
      <path d="M10 10h7.5M15 10v3M17.5 10v2" strokeLinecap="round" />
    </svg>
  );
}

/** A plain server outline for "a model you run yourself". */
function ServerGlyph() {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true" className="text-ink/70">
      <rect x="3" y="3.5" width="14" height="5.5" rx="1" />
      <rect x="3" y="11" width="14" height="5.5" rx="1" />
      <circle cx="6" cy="6.25" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="6" cy="13.75" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}
