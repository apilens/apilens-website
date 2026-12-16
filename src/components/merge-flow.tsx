import { Avatar, Eagle, Logo } from "./logos";
import { PlayOnView } from "./play-on-view";

/**
 * C5 · You review, you merge. One story across three cards, told in order so the eye follows it
 * (styles under `.merge-flow` in globals.css):
 * a camera-style zoom moves card to card so there is one place to look at a time: GitHub (you
 * approve, your named cursor clicks Merge) → Slack (the thread catches up: merged, 11 minutes
 * after the alert) → the timeline (failed checkouts fall to 0.1%). Each step also lights on the
 * timeline. When it ends, every card settles to normal size. Resting styles are the end state.
 */

/** Error rate 03:18–03:26: high until the merge at 03:23, then back to normal. */
const RECOVERY = Array.from({ length: 49 }, (_, i) => {
  const n = ((i * 29) % 7) / 10;
  if (i < 30) return 13.6 + n;
  if (i < 36) return 13.6 - (i - 30) * 2.25 + n * 0.4;
  return 0.1 + n * 0.12;
});
const RW = 300;
const RH = 54;
const recovery = RECOVERY.map((v, i) => `${i ? "L" : "M"}${((i / 48) * RW).toFixed(1)},${(RH - (v / 15) * RH).toFixed(1)}`).join("");

const STEPS = [
  ["03:19", "Fix opened", "bg-ink"],
  ["03:22", "You approve", "bg-ink"],
  ["03:23", "Merged", "bg-[#8250df]"],
  ["03:24", "Fixed", "bg-green"],
] as const;

export function MergeFlow() {
  return (
    <PlayOnView className="merge-flow flex flex-col gap-3">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
        {/* GitHub: the merge box */}
        <div className="mf-gh flex flex-col overflow-hidden rounded-[10px] border border-[#d0d7de] bg-white shadow-[0_24px_48px_-32px_rgba(22,20,15,0.4)]">
          <div className="flex items-center gap-2 border-b border-[#d0d7de] bg-[#f6f8fa] px-4 py-2.5 text-[12px] text-[#59636e]">
            <Logo name="github" size={15} />
            northwind / shop <span className="text-[#8c959f]">·</span> <span className="font-medium text-ink">#418</span>
          </div>
          <div className="flex flex-col gap-2.5 px-4 py-3.5">
            <p className="text-[15px] font-semibold leading-snug">Fix checkout: take the payment before holding the item</p>
            <div className="mf-approve flex items-center gap-2 text-[12.5px]">
              <Avatar name="you" tone="#2f6fed" size={20} />
              <span>
                <span className="font-semibold">you</span> <span className="text-[#59636e]">approved these changes</span>
              </span>
              <span className="ml-auto rounded-full bg-[#dafbe1] px-2 py-0.5 text-[11px] font-medium text-green">Approved</span>
            </div>
            <ul className="flex flex-col rounded-[8px] border border-[#d0d7de] text-[12.5px]">
              {[
                ["actions", "Your tests", "142 passed"],
                ["eagle", "Replay the failed checkout", "works now"],
                ["eagle", "Privacy check", "no personal data"],
              ].map(([icon, name, note], i) => (
                <li key={name} className={`flex items-center gap-2 px-3 py-2 ${i ? "border-t border-[#d0d7de]" : ""}`}>
                  <svg viewBox="0 0 16 16" width="13" height="13" className="shrink-0 fill-green" aria-hidden="true">
                    <path d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z" />
                  </svg>
                  {icon === "actions" ? <Logo name="actions" size={13} /> : <Eagle size={13} />}
                  <span className="truncate">
                    <span className="font-medium">{name}</span> <span className="text-[#59636e]">· {note}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="relative mt-1 flex items-center gap-3">
              <span className="mf-button relative grid h-9 min-w-[176px] items-center justify-items-start rounded-[6px] text-[13px] font-medium text-white">
                <span className="mf-merge col-start-1 row-start-1 flex items-center gap-1.5 rounded-[6px] bg-[#1f883d] px-4 py-2">Merge pull request</span>
                <span className="mf-merged col-start-1 row-start-1 flex items-center gap-1.5 rounded-[6px] bg-[#8250df] px-4 py-2">
                  <svg viewBox="0 0 16 16" width="13" height="13" fill="currentColor" aria-hidden="true">
                    <path d="M5.45 5.154A4.25 4.25 0 0 0 9.25 7.5h1.378a2.251 2.251 0 1 1 0 1.5H9.25A5.734 5.734 0 0 1 5 7.123v3.505a2.25 2.25 0 1 1-1.5 0V5.372a2.25 2.25 0 1 1 1.95-.218ZM4.25 13.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm8.5-4.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM5 3.25a.75.75 0 1 0 0 .005V3.25Z" />
                  </svg>
                  Merged
                </span>
              </span>
              <span className="mf-note text-[12px] text-[#59636e]">Merged into main at 03:23</span>
              {/* your cursor, named: it is you who merges, never the bot */}
              <span aria-hidden="true" className="mf-cursor pointer-events-none absolute left-[120px] top-[16px] flex items-start">
                <svg className="h-5 w-5 drop-shadow-[0_2px_3px_rgba(0,0,0,0.25)]" viewBox="0 0 24 24">
                  <path d="M5 3l14 8-6 1.5L10 19z" fill="#2f6fed" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
                </svg>
                <span className="-ml-1 mt-4 rounded-[4px] bg-[#2f6fed] px-1.5 py-px text-[11px] font-medium text-white shadow-[0_2px_6px_-2px_rgba(47,111,237,0.6)]">you</span>
              </span>
            </div>
          </div>
        </div>

        {/* Slack: the thread */}
        <div className="mf-slack flex flex-col overflow-hidden rounded-[10px] border border-[#dddddd] bg-white shadow-[0_24px_48px_-32px_rgba(22,20,15,0.4)]">
          <div className="flex items-center gap-2 border-b border-[#dddddd] px-4 py-2.5">
            <Logo name="slack" size={15} />
            <span className="text-[13.5px] font-bold"># incidents</span>
            <span className="text-[12px] text-[#616061]">northwind</span>
          </div>
          <div className="flex flex-col gap-3 px-4 py-3.5 text-[13.5px] leading-[1.45] text-[#1d1c1d]">
            {[
              ["apiLens", "3:19 AM", "The checkout fix is ready: PR #418. It works now.", true, ""],
              ["you", "3:22 AM", "looks right, merging", false, "mf-reply"],
              ["apiLens", "3:23 AM", "Merged. Checkout works again, 11 minutes after the alert.", true, "mf-last"],
            ].map(([who, time, msg, app, cls]) => (
              <div key={time as string} className={`flex gap-2.5 ${cls}`}>
                {app ? (
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] bg-paper-2 ring-1 ring-rule">
                    <Eagle size={22} />
                  </span>
                ) : (
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] bg-[#2f6fed] text-[13px] font-semibold text-white">Y</span>
                )}
                <div className="flex min-w-0 flex-col gap-0.5">
                  <p className="flex items-center gap-1.5 text-[12.5px]">
                    <span className="font-bold">{who}</span>
                    {app && <span className="rounded-[3px] bg-[#e8e8e8] px-1 text-[9px] font-semibold text-[#616061]">APP</span>}
                    <span className="text-[11px] text-[#616061]">{time}</span>
                  </p>
                  <p>
                    {cls === "mf-last" && <span className="text-green">✓ </span>}
                    {msg}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* what happened, and the error rate coming back down */}
      <div className="mf-tl flex flex-col gap-4 rounded-[10px] border border-rule bg-card px-5 py-3 md:flex-row md:items-center">
        <ol className="flex flex-1 flex-wrap items-center gap-x-2 gap-y-2 text-[13px]">
          {STEPS.map(([t, label, dot], i) => (
            <li key={t} className={`flex items-center gap-2 ${i ? "mf-step" : ""}`} style={{ "--d": ["0s", "0.2s", "1.1s", "3.35s"][i] } as React.CSSProperties}>
              {i > 0 && <span aria-hidden="true" className="hidden h-px w-6 bg-rule sm:block" />}
              <i className={`block h-2 w-2 rounded-full ${dot}`} />
              <span className="font-mono text-[11.5px] tabular-nums text-muted">{t}</span>
              <span className={i === 3 ? "font-medium text-green" : ""}>{label}</span>
            </li>
          ))}
        </ol>
        <div className="flex items-center gap-3">
          <svg viewBox={`0 0 ${RW} ${RH}`} className="h-[44px] w-[150px]" preserveAspectRatio="none" aria-label="Error rate falling from 14% to 0.1% after the merge">
            <line x1={(30 / 48) * RW} x2={(30 / 48) * RW} y1="0" y2={RH} stroke="#8250df" strokeDasharray="3 3" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <path className="mf-line" d={recovery} pathLength={1} fill="none" stroke="var(--green)" strokeWidth="1.75" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          </svg>
          <p className="flex flex-col font-mono text-[11px] leading-[1.4]">
            <span className="text-muted">failed checkouts</span>
            <span className="tabular-nums">
              <span className="text-red">14.2%</span> → <span className="mf-num font-medium text-green">0.1%</span>
            </span>
          </p>
        </div>
      </div>
    </PlayOnView>
  );
}
