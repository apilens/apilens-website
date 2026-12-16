import { Avatar, Eagle, Logo } from "@/components/logos";
import { PlayOnView } from "@/components/play-on-view";
import { Window } from "@/components/product";
import { Bot, Octicon } from "./github";

/**
 * Section 1 · The cause comes first. Left: the apiLens error page as the product draws it (the
 * error, its totals, "First seen in" the release, and the Suspect commit card with the line it
 * changed, from apps/ui issues/issue-detail.tsx and issues/suspect-card.tsx). Right: the fix's
 * description in GitHub, which points back to that same request, error and change.
 *
 * Plays once in view (`.fx-cause` in fixes.css): the suspect line lights up, then the fix's
 * description arrives and its three links follow one by one. About 1.8 s.
 */

const TOTALS: [string, string][] = [
  ["Events", "212"],
  ["Consumers", "64"],
  ["First seen in", "v2.41.1"],
];

const PROOF: [string, string][] = [
  ["The request that failed", "POST /api/checkout returned 500"],
  ["The error", "no coupon, so no discount to read"],
  ["The change that started it", "#431 by dana, in v2.41.1"],
];

export function CauseFirst() {
  return (
    <PlayOnView className="fx-cause grid grid-cols-[minmax(0,1fr)] items-start gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-8">
      {/* apiLens: the error and its suspect commit */}
      <Window path="Errors" right={<span className="text-red">Unresolved</span>}>
        <div className="flex flex-col gap-3 px-4 py-3.5">
          <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
            <div className="min-w-0">
              <p className="font-mono text-[13.5px] font-medium">AttributeError</p>
              <p className="mt-0.5 text-[13px] text-ink/70">’NoneType’ object has no attribute ’percent’</p>
              <p className="mt-1 font-mono text-[11.5px] text-muted">POST /api/checkout</p>
            </div>
            <dl className="flex gap-5 text-[12px]">
              {TOTALS.map(([k, v]) => (
                <div key={k}>
                  <dt className="text-muted">{k}</dt>
                  <dd className="mt-0.5 font-medium tabular-nums">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* the Suspect commit card, as the error page shows it */}
          <section className="flex flex-col gap-2 rounded-[4px] border border-rule bg-card px-3.5 py-3">
            <p className="flex items-baseline justify-between gap-3">
              <span className="text-[13.5px] font-medium">Suspect commit</span>
              <span className="text-[12px] text-muted">in v2.41.1</span>
            </p>
            <p className="flex items-baseline gap-2 text-[13.5px]">
              <span className="font-mono text-[12px] text-muted">e41b9c2</span>
              Let buyers leave the coupon empty (#431)
            </p>
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-muted">
              <span className="flex items-center gap-1.5">
                <Avatar name="dana" tone="#8250df" size={15} />
                dana
              </span>
              <span>18 minutes before the errors</span>
              <span>1 file changed</span>
            </p>
            <pre className="overflow-x-auto rounded-[3px] bg-paper-2 px-3 py-2 font-mono text-[12px] leading-[1.6]">
              <span className="text-muted">orders/coupons.py:44 in apply_coupon()</span>
              {"\n"}
              <span className="fx-hot">    return cart.total * (1 - coupon.percent / 100)</span>
            </pre>
            <p className="text-[12px] text-muted">GitHub blame: this commit last changed line 44 of orders/coupons.py in v2.41.1.</p>
          </section>
        </div>
      </Window>

      {/* GitHub: the fix, pointing back at the cause */}
      <div className="fx-note overflow-hidden rounded-[6px] border border-[#d0d7de] bg-white text-[#1f2328] shadow-[0_18px_40px_-24px_rgba(22,20,15,0.35)]">
        <p className="flex items-center gap-2 border-b border-[#d0d7de] bg-[#f6f8fa] px-4 py-2.5 text-[12.5px]">
          <Logo name="github" size={15} />
          <span className="text-[#59636e]">northwind / shop</span>
          <span className="font-medium">#432</span>
        </p>
        <div className="flex flex-col gap-3 px-4 py-3.5">
          <p className="flex items-center gap-2 text-[12.5px]">
            <Eagle size={20} className="rounded-full ring-1 ring-[#d0d7de]" />
            <span className="font-semibold">apilens</span>
            <Bot />
            <span className="text-[#59636e]">opened this pull request</span>
          </p>
          <p className="text-[14px] leading-[1.55]">
            <span className="font-semibold">Why this fix.</span> 64 buyers could not pay since v2.41.1. Each of them left the coupon box empty.
          </p>
          <ul className="flex flex-col border-t border-[#d0d7de]">
            {PROOF.map(([what, detail], i) => (
              <li key={what} className="fx-proof flex flex-col gap-0.5 border-b border-[#d0d7de] py-2 text-[13px]" style={{ "--i": i } as React.CSSProperties}>
                <span className="flex items-center justify-between gap-3">
                  <span className="font-medium">{what}</span>
                  <span className="shrink-0 text-[12.5px] text-[#0969da]">Open in apiLens</span>
                </span>
                <span className="text-[#59636e]">{detail}</span>
              </li>
            ))}
          </ul>
          <p className="flex items-center gap-2 text-[12.5px] text-[#59636e]">
            <Octicon name="eye" size={14} />
            Not sure? Every link opens the real request, error and change.
          </p>
        </div>
      </div>
    </PlayOnView>
  );
}
