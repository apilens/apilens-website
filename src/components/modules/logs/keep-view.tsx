import { Logo, type LogoName } from "@/components/logos";
import { PlayOnView } from "@/components/play-on-view";

/**
 * Keep what you need: three plain facts side by side in one ruled frame, each with the real thing
 * behind it. The SDK sends errors only until one setting asks for more (packages/sdk-*
 * READMEs, capture_logs), logs are kept 90 days and never sampled (ADR 0025, lib/retention.ts),
 * and any view exports as a file (logs-view.tsx export links). "90 days" is the focal point.
 *
 * Plays once in view (logs.css, `.lg-keep`): the three columns settle in, one after another.
 */

const SETTING: [LogoName, string, string][] = [
  ["python", "capture_logs=", '"info"'],
  ["node", "captureLogs: ", '"info"'],
  ["java", "apilens.capture-logs=", "info"],
];

export function KeepView() {
  return (
    <PlayOnView className="lg-keep marks grid border border-rule bg-card md:grid-cols-3">
      <div className="lg-col flex flex-col gap-4 p-[clamp(20px,3vh,32px)]" style={{ "--i": 0 } as React.CSSProperties}>
        <p className="text-[16px] font-medium text-ink/80">Errors only, until you ask for more</p>
        <div className="flex flex-col gap-1.5 rounded-[3px] border border-rule bg-paper px-3 py-2.5 font-mono text-[12px] text-ink/70">
          {SETTING.map(([logo, k, v]) => (
            <span key={logo} className="flex items-center gap-2.5 whitespace-nowrap">
              <Logo name={logo} size={14} />
              <span className="truncate">
                {k}
                <span className="text-[#0a3069]">{v}</span>
              </span>
            </span>
          ))}
        </div>
        <p className="text-[14.5px] leading-[1.55] text-muted">Out of the box the SDK sends error lines only, so nothing floods in. One setting adds warnings, info or debug.</p>
      </div>

      <div className="lg-col flex flex-col gap-4 border-t border-rule p-[clamp(20px,3vh,32px)] md:border-l md:border-t-0" style={{ "--i": 1 } as React.CSSProperties}>
        <p className="text-[16px] font-medium text-ink/80">Every line, kept</p>
        <p className="serif text-[clamp(56px,min(6vw,9vh),88px)] leading-[0.95] text-ink">90 days</p>
        <p className="text-[14.5px] leading-[1.55] text-muted">Logs are never sampled, so the one line you need on day 60 is still there. Emails and API keys in a line are scrubbed before it is stored.</p>
      </div>

      <div className="lg-col flex flex-col gap-4 border-t border-rule p-[clamp(20px,3vh,32px)] md:border-l md:border-t-0" style={{ "--i": 2 } as React.CSSProperties}>
        <p className="text-[16px] font-medium text-ink/80">Take them with you</p>
        <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1 rounded-[3px] border border-rule bg-paper px-3 py-2.5 text-[12.5px] text-muted">
          Export the first 10,000 logs of this view:
          <span className="text-[#0969da] underline decoration-[#0969da]/30 underline-offset-2">CSV</span>
          <span className="text-[#0969da] underline decoration-[#0969da]/30 underline-offset-2">JSONL</span>
        </p>
        <p className="text-[14.5px] leading-[1.55] text-muted">Any search, saved as a file, for a teammate or a spreadsheet. Save it as a view and the whole team can open it again.</p>
      </div>
    </PlayOnView>
  );
}
