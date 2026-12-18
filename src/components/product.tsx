import { Eagle, Logo } from "./logos";
import { PlayOnView } from "./play-on-view";

/**
 * The incident's evidence drawn as the screens it lives on: the apiLens incident and request views,
 * a trace waterfall, a stack trace, GitHub and Slack. One demo incident (inc-2291) throughout.
 */

/** An apiLens window: the eagle, a breadcrumb and something on the right. */
export function Window({ path, right, children, className }: { path: string; right?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-[6px] border border-[#cfcabf] bg-card shadow-[0_18px_40px_-24px_rgba(22,20,15,0.35)] ${className ?? ""}`}>
      <div className="flex items-center gap-2 border-b border-rule bg-paper-2 px-3 py-2">
        <Eagle size={16} />
        <span className="text-[12px] font-semibold">apiLens</span>
        <span className="truncate font-mono text-[11px] text-muted">{path}</span>
        {right && <span className="ml-auto shrink-0 font-mono text-[11px]">{right}</span>}
      </div>
      {children}
    </div>
  );
}

const Dot = ({ className }: { className: string }) => <i className={`inline-block h-2 w-2 shrink-0 rounded-full ${className}`} />;

/* ─── C4 · Pull request ───────────────────────────────────────────────────── */

const PrIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M1.5 3.25a2.25 2.25 0 1 1 3 2.122v5.256a2.251 2.251 0 1 1-1.5 0V5.372A2.25 2.25 0 0 1 1.5 3.25Zm5.677-.177L9.573.677A.25.25 0 0 1 10 .854V2.5h1A2.5 2.5 0 0 1 13.5 5v5.628a2.251 2.251 0 1 1-1.5 0V5a1 1 0 0 0-1-1h-1v1.646a.25.25 0 0 1-.427.177L7.177 3.427a.25.25 0 0 1 0-.354ZM3.75 2.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm0 9.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm8.25.75a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0Z" />
  </svg>
);

const Check = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" fill="#1a7f37" aria-hidden="true" className="shrink-0">
    <path d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z" />
  </svg>
);

const PR_DIFF: ["-" | "+" | " ", string][] = [
  [" ", "with db.transaction():"],
  ["-", "    rows = select_for_update(cart.skus)"],
  [" ", "    charge = payment.capture(cart)"],
  ["+", "    rows = select_for_update(cart.skus)"],
  ["+", "    if not in_stock(rows, cart): return refund(charge)"],
  [" ", "    decrement(rows)"],
];

/**
 * The pull request as GitHub shows it. Plays once in view (`.pr-view` in globals.css): the old line
 * is marked → the new lines arrive → the three checks go from running to passed, one by one →
 * the Merge button turns on, waiting for you. Resting styles are the finished state.
 */
const MergeIcon = ({ size = 14 }: { size?: number }) => (
  <svg viewBox="0 0 16 16" width={size} height={size} fill="currentColor" aria-hidden="true">
    <path d="M5.45 5.154A4.25 4.25 0 0 0 9.25 7.5h1.378a2.251 2.251 0 1 1 0 1.5H9.25A5.734 5.734 0 0 1 5 7.123v3.505a2.25 2.25 0 1 1-1.5 0V5.372a2.25 2.25 0 1 1 1.95-.218ZM4.25 13.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm8.5-4.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM5 3.25a.75.75 0 1 0 0 .005V3.25Z" />
  </svg>
);

/**
 * `merge`: the same page a few minutes later, for "You review, you merge". Everything has passed
 * and you approved; only the merge plays (merge-flow.css): your cursor clicks Merge pull request,
 * and the button, the header badge and the line under the title turn to Merged.
 */
export function PullRequest({ merge = false }: { merge?: boolean }) {
  return (
    <PlayOnView className={`${merge ? "merge-flow" : "pr-view"} overflow-hidden rounded-[6px] border border-[#d0d7de] bg-white shadow-[0_18px_40px_-24px_rgba(22,20,15,0.35)]`}>
      <div className="flex flex-col gap-2 border-b border-[#d0d7de] px-5 pb-0 pt-[clamp(12px,1.8vh,16px)]">
        <p className="flex items-center gap-2 text-[12px] text-[#59636e]">
          <Logo name="github" size={16} /> northwind / shop
        </p>
        <p className="text-[clamp(17px,1.5vw,21px)] leading-snug">
          Fix checkout: take the payment before holding the item <span className="text-[#59636e]">#418</span>
        </p>
        <p className="flex flex-wrap items-center gap-2 text-[13px] text-[#59636e]">
          {merge ? (
            <>
              <span className="grid">
                <span className="mg-was col-start-1 row-start-1 inline-flex items-center gap-1 rounded-full bg-[#1f883d] px-2.5 py-1 text-[12px] font-medium text-white">
                  <PrIcon /> Open
                </span>
                <span className="mg-now col-start-1 row-start-1 inline-flex items-center gap-1 rounded-full bg-[#8250df] px-2.5 py-1 text-[12px] font-medium text-white">
                  <MergeIcon /> Merged
                </span>
              </span>
              {/* each sentence whole, so neither leaves a gap when they swap */}
              <span className="grid">
                <span className="mg-was col-start-1 row-start-1 flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-ink">apilens</span>
                  <span className="rounded-full border border-[#d0d7de] px-1.5 text-[10px]">bot</span>
                  wants to merge 1 commit into <code className="rounded-[6px] bg-[#ddf4ff] px-1.5 font-mono text-[11px] text-[#0969da]">main</code> from{" "}
                  <code className="rounded-[6px] bg-[#ddf4ff] px-1.5 font-mono text-[11px] text-[#0969da]">fix/checkout-timeout</code>
                </span>
                <span className="mg-now col-start-1 row-start-1 flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-ink">you</span> merged 1 commit into <code className="rounded-[6px] bg-[#ddf4ff] px-1.5 font-mono text-[11px] text-[#0969da]">main</code> from{" "}
                  <code className="rounded-[6px] bg-[#ddf4ff] px-1.5 font-mono text-[11px] text-[#0969da]">fix/checkout-timeout</code>
                </span>
              </span>
            </>
          ) : (
            <>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#1f883d] px-2.5 py-1 text-[12px] font-medium text-white">
                <PrIcon /> Open
              </span>
              <span className="font-semibold text-ink">apilens</span>
              <span className="rounded-full border border-[#d0d7de] px-1.5 text-[10px]">bot</span>
              wants to merge 1 commit into <code className="rounded-[6px] bg-[#ddf4ff] px-1.5 font-mono text-[11px] text-[#0969da]">main</code> from{" "}
              <code className="rounded-[6px] bg-[#ddf4ff] px-1.5 font-mono text-[11px] text-[#0969da]">fix/checkout-timeout</code>
            </>
          )}
        </p>
        <div className="mt-1 flex gap-5 text-[12px]">
          {[
            ["Conversation", "1", true],
            ["Commits", "1"],
            ["Checks", "3"],
            ["Files changed", "1"],
          ].map(([t, n, on]) => (
            <span
              key={t as string}
              className={`items-center gap-1.5 whitespace-nowrap pb-2 ${t === "Checks" || t === "Files changed" ? "hidden sm:flex" : "flex"} ${on ? "border-b-2 border-[#fd8c73] font-semibold" : "text-[#59636e]"}`}
            >
              {t}
              <span className="rounded-full bg-[#eff2f5] px-1.5 text-[11px] font-medium">{n}</span>
            </span>
          ))}
          <span className="ml-auto hidden pb-2 font-mono text-[12px] sm:block">
            <span className="text-green">+2</span> <span className="text-red">−1</span>
          </span>
        </div>
      </div>

      <div className="grid gap-4 p-[clamp(12px,2vh,20px)] xl:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <div className="flex min-w-0 flex-col gap-3">
          <div className="flex items-start gap-2.5">
            <Eagle size={22} className="mt-0.5 rounded-full ring-1 ring-[#d0d7de]" />
            <p className="text-[14px] leading-[1.55]">
              <span className="font-semibold">Why.</span> Since #412, checkout holds the item while the payment runs, up to 5 seconds. When two people buy the
              same item, one gets stuck and fails. This takes the payment first, then holds the item.
            </p>
          </div>
          <p className="flex flex-wrap gap-1.5 pl-8 [@media(min-width:1024px)_and_(max-height:780px)]:hidden">
            <span className="py-0.5 text-[12px] text-[#59636e]">Proof:</span>
            {["the failed request", "the slow step", "the release", "what the user saw"].map((r) => (
              <span key={r} className="rounded-full bg-[#ddf4ff] px-2 py-0.5 text-[11.5px] text-[#0969da]">
                {r}
              </span>
            ))}
          </p>
          <div className="overflow-hidden rounded-[6px] border border-[#d0d7de]">
            <p className="flex justify-between border-b border-[#d0d7de] bg-[#f6f8fa] px-3 py-1.5 font-mono text-[11px]">
              inventory/reserve.py
              <span>
                <span className="text-green">+2</span> <span className="text-red">−1</span>
              </span>
            </p>
            <div className="overflow-x-auto font-mono text-[12px] leading-[1.75]">
              {PR_DIFF.map(([k, c], i) => (
                <div
                  key={i}
                  className={`flex min-w-max gap-3 px-3 ${k === "-" ? "pr-del bg-[#ffebe9]" : k === "+" ? "pr-add bg-[#dafbe1]" : ""}`}
                  style={k === "+" ? ({ "--i": i } as React.CSSProperties) : undefined}
                >
                  <span className={k === "-" ? "text-red" : k === "+" ? "text-green" : "text-[#8c959f]"}>{k === "-" ? "−" : k}</span>
                  <span className="whitespace-pre">{c}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col overflow-hidden rounded-[6px] border border-[#d0d7de] text-[12.5px]">
          <div className="grid border-b border-[#d0d7de]">
            {/* while the checks run */}
            <div aria-hidden="true" className="pr-run col-start-1 row-start-1 flex items-center gap-2 px-3 py-2.5">
              <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#bf8700]">
                <i className="block h-2 w-2 rounded-full bg-[#bf8700]" />
              </span>
              <div>
                <p className="font-semibold">Checks are running</p>
                <p className="text-[11px] text-[#59636e]">Testing the fix</p>
              </div>
            </div>
            <div className="pr-ok col-start-1 row-start-1 flex items-center gap-2 bg-white px-3 py-2.5">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1f883d]">
                <svg viewBox="0 0 16 16" width="12" height="12" fill="white" aria-hidden="true">
                  <path d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z" />
                </svg>
              </span>
              <div>
                <p className="font-semibold">All checks have passed</p>
                <p className="text-[11px] text-[#59636e]">3 successful checks</p>
              </div>
            </div>
          </div>
          {[
            ["actions", "Your tests", "142 passed"],
            ["apilens", "Replay the failed checkout", "works now"],
            ["apilens", "Privacy check", "no personal data"],
          ].map(([icon, name, note], i) => (
            <div key={name} className="flex items-center gap-2 border-b border-[#d0d7de] px-3 py-2" style={{ "--i": i } as React.CSSProperties}>
              <span className="grid h-[14px] w-[14px] shrink-0 place-items-center">
                <i aria-hidden="true" className="pr-pending col-start-1 row-start-1 block h-2 w-2 rounded-full bg-[#bf8700]" />
                <span className="pr-pass col-start-1 row-start-1">
                  <Check />
                </span>
              </span>
              {icon === "actions" ? <Logo name="actions" size={14} /> : <Eagle size={14} />}
              <span className="truncate">
                <span className="font-medium">{name}</span> <span className="text-[#59636e]">— {note}</span>
              </span>
            </div>
          ))}
          {merge ? (
            <>
              <div className="flex items-center gap-2 px-3 py-2.5 text-[#59636e]">
                <Check /> <span className="font-semibold text-ink">you</span> approved these changes
              </div>
              {/* the merge: your cursor clicks the button, and it turns Merged */}
              <div className="relative mt-auto grid px-3 pb-3">
                <span className="mg-was col-start-1 row-start-1 flex h-8 items-center justify-center rounded-[6px] bg-[#1f883d] text-[13px] font-medium text-white">Merge pull request</span>
                <span className="mg-now col-start-1 row-start-1 flex h-8 items-center justify-center gap-1.5 rounded-[6px] bg-[#8250df] text-[13px] font-medium text-white">
                  <MergeIcon /> Merged into main at 03:23
                </span>
                <span aria-hidden="true" className="mg-cursor pointer-events-none absolute left-0 top-0 flex items-start">
                  <svg className="h-5 w-5 drop-shadow-[0_2px_3px_rgba(0,0,0,0.25)]" viewBox="0 0 24 24">
                    <path d="M5 3l14 8-6 1.5L10 19z" fill="#2f6fed" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
                  </svg>
                  <span className="-ml-1 mt-4 rounded-[4px] bg-[#2f6fed] px-1.5 py-px text-[11px] font-medium text-white shadow-[0_2px_6px_-2px_rgba(47,111,237,0.6)]">you</span>
                </span>
              </div>
            </>
          ) : (
            <>
              <div className="pr-wait flex items-center gap-2 px-3 py-2.5 text-[#59636e]">
                <Dot className="bg-[#bf8700]" /> Waiting for your review
              </div>
              <div className="mt-auto px-3 pb-3">
                <span className="pr-merge flex h-8 items-center justify-center rounded-[6px] bg-[#1f883d] text-[13px] font-medium text-white">Merge pull request</span>
              </div>
            </>
          )}
        </div>
      </div>
    </PlayOnView>
  );
}
