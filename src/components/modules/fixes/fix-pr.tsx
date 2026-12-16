import { Avatar, Eagle, Logo } from "@/components/logos";
import { Bot, Branch, Diff, Octicon } from "./github";

/**
 * Hero · The fix as it lands in GitHub: a pull request from the apilens bot, one plain sentence on
 * why, the two-line change, and the merge box: checks passed, waiting for your review.
 *
 * It sits in the hero, so it is on screen at load and plays on mount (styles under `.fx-hero` in
 * fixes.css), after the hero text: the new lines arrive, each check turns green, then the box
 * says it is your turn. About 2.5 s. Resting styles are the finished state.
 */

const CHECKS: [React.ReactNode, string, string][] = [
  [<Logo key="a" name="actions" size={14} />, "Your tests", "142 passed"],
  [<Eagle key="r" size={14} />, "Replay the failed checkout", "works now"],
  [<Eagle key="p" size={14} />, "Privacy check", "no personal data"],
];

export function FixPr() {
  return (
    <div className="fx-hero overflow-hidden rounded-[6px] border border-[#d0d7de] bg-white text-[#1f2328] shadow-[0_18px_40px_-24px_rgba(22,20,15,0.35)]">
      {/* the pull request's header, as GitHub shows it */}
      <div className="flex flex-col gap-1 border-b border-[#d0d7de] px-4 py-2 sm:px-5">
        <p className="flex items-center gap-2.5 text-[clamp(15px,1.3vw,18px)] leading-snug">
          <Logo name="github" size={18} />
          <span className="min-w-0 sm:truncate">
            Fix checkout for buyers with no coupon <span className="text-[#59636e]">#432</span>
          </span>
        </p>
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12.5px] text-[#59636e]">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#1f883d] px-2 py-px text-[12px] font-medium text-white">
            <Octicon name="pr" size={12} /> Open
          </span>
          <span className="font-semibold text-[#1f2328]">apilens</span>
          <Bot />
          <span className="hidden sm:inline">
            wants to merge 1 commit into <Branch>main</Branch> from <Branch>apilens/fix-empty-coupon</Branch>
          </span>
          <span className="ml-auto hidden md:inline">northwind / shop</span>
        </p>
      </div>

      <div className="grid gap-4 px-4 py-2.5 sm:px-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        {/* the bot's note and the change */}
        <div className="flex min-w-0 flex-col gap-3">
          <div className="flex items-start gap-2.5 [@media(max-height:940px)_and_(min-width:1024px)]:hidden">
            <Eagle size={22} className="mt-0.5 rounded-full ring-1 ring-[#d0d7de]" />
            <p className="text-[13.5px] leading-[1.5]">
              Checkout fails when the coupon box is left empty. Since #431 it can be empty, but the price still reads the coupon’s discount. Now no
              coupon means full price.
            </p>
          </div>
          <Diff file="orders/coupons.py" />
        </div>

        {/* the merge box: checks, then your turn */}
        <div className="flex flex-col overflow-hidden rounded-[6px] border border-[#d0d7de] text-[12.5px]">
          <div className="grid border-b border-[#d0d7de]">
            <div aria-hidden="true" className="fx-run col-start-1 row-start-1 flex items-center gap-2.5 bg-white px-3 py-1.5">
              <span className="flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#bf8700]">
                <i className="block h-1.5 w-1.5 rounded-full bg-[#bf8700]" />
              </span>
              <span className="font-semibold">Some checks haven’t finished</span>
            </div>
            <div className="fx-ok col-start-1 row-start-1 flex items-center gap-2.5 bg-white px-3 py-1.5">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#1f883d] text-white">
                <Octicon name="check" size={11} />
              </span>
              <span className="font-semibold">All checks have passed</span>
              <span className="ml-auto text-[#59636e]">3 successful</span>
            </div>
          </div>
          {CHECKS.map(([logo, name, note], i) => (
            <div key={name} className="flex items-center gap-2 border-b border-[#d0d7de] px-3 py-[3px]" style={{ "--i": i } as React.CSSProperties}>
              <span className="grid h-[14px] w-[14px] shrink-0 place-items-center">
                <i aria-hidden="true" className="fx-pending col-start-1 row-start-1 block h-2 w-2 rounded-full bg-[#bf8700]" />
                <span className="fx-pass col-start-1 row-start-1 text-[#1a7f37]">
                  <Octicon name="check" size={14} />
                </span>
              </span>
              {logo}
              <span className="truncate font-medium">{name}</span>
              <span className="ml-auto shrink-0 text-[#59636e]">{note}</span>
            </div>
          ))}
          <div className="fx-turn mt-auto flex items-center gap-2 px-3 py-1.5">
            <Avatar name="you" tone="#2f6fed" size={18} />
            <span className="min-w-0 truncate">
              <span className="font-semibold">Review required</span> <span className="text-[#59636e]">from you</span>
            </span>
            <span className="ml-auto flex h-[26px] shrink-0 items-center rounded-[6px] border border-[#d0d7de] bg-[#f6f8fa] px-3 text-[12.5px] font-medium text-[#8c959f]">
              Merge<span className="hidden sm:inline">&nbsp;pull request</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
