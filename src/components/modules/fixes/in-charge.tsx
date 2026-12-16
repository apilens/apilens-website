import { Avatar, Eagle, Logo } from "@/components/logos";
import { PlayOnView } from "@/components/play-on-view";
import { Bot, Octicon } from "./github";

/**
 * Section 3 · You stay in charge. Left: GitHub's own branch protection rule for `main`, the setting
 * that makes a person approve every change. Right: what that does to the fix: GitHub blocks the
 * merge until you approve. The focal point is "Merging is blocked".
 *
 * Plays once in view (`.fx-charge` in fixes.css): the rule's boxes tick one by one, then the merge
 * box arrives, blocked. About 1.4 s. Resting styles are the end state.
 */

const RULES: [string, string][] = [
  ["Require a pull request before merging", "Nothing reaches main without a pull request."],
  ["Require approvals: 1", "A person on your team has to approve it."],
  ["Require status checks to pass", "Your tests must pass first."],
  ["Do not allow bypassing the above settings", "No one gets around it, the bot included."],
];

export function InCharge() {
  return (
    <PlayOnView className="fx-charge grid grid-cols-[minmax(0,1fr)] items-start gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-8">
      {/* GitHub: Settings, Branches, the rule for main */}
      <div className="overflow-hidden rounded-[6px] border border-[#d0d7de] bg-white text-[#1f2328] shadow-[0_18px_40px_-24px_rgba(22,20,15,0.35)]">
        <p className="flex items-center gap-2 border-b border-[#d0d7de] bg-[#f6f8fa] px-4 py-2.5 text-[12.5px]">
          <Logo name="github" size={15} />
          <span className="text-[#59636e]">northwind / shop</span>
          <span className="text-[#59636e]">Settings</span>
          <span className="font-medium">Branch protection rule</span>
        </p>
        <div className="flex flex-col gap-3 px-4 py-3.5">
          <p className="text-[13px]">
            <span className="text-[#59636e]">Branch name pattern</span>
            <code className="ml-2 rounded-[6px] border border-[#d0d7de] px-2 py-0.5 font-mono text-[12px]">main</code>
          </p>
          <ul className="flex flex-col gap-2.5">
            {RULES.map(([rule, plain], i) => (
              <li key={rule} className="flex gap-2.5 text-[13.5px]" style={{ "--i": i } as React.CSSProperties}>
                <span className="fx-box mt-[2px] grid h-4 w-4 shrink-0 place-items-center rounded-[3px] bg-[#0969da] text-white">
                  <Octicon name="check" size={12} className="fx-tick" />
                </span>
                <span>
                  {rule}
                  <span className="block text-[12.5px] text-[#59636e]">{plain}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* GitHub: the fix's merge box, blocked until you approve */}
      <div className="fx-blocked flex flex-col overflow-hidden rounded-[6px] border border-[#d0d7de] bg-white text-[13px] text-[#1f2328] shadow-[0_18px_40px_-24px_rgba(22,20,15,0.35)]">
        <p className="flex items-center gap-2 border-b border-[#d0d7de] bg-[#f6f8fa] px-4 py-2.5 text-[12.5px]">
          <Eagle size={16} className="rounded-full ring-1 ring-[#d0d7de]" />
          <span className="font-semibold">apilens</span>
          <Bot />
          <span className="truncate text-[#59636e]">Fix checkout for buyers with no coupon #432</span>
        </p>
        <div className="flex items-start gap-2.5 border-b border-[#d0d7de] px-4 py-3">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1f883d] text-white">
            <Octicon name="check" size={12} />
          </span>
          <span>
            <span className="block font-semibold">All checks have passed</span>
            <span className="block text-[12px] text-[#59636e]">3 successful checks</span>
          </span>
        </div>
        <div className="flex items-start gap-2.5 border-b border-[#d0d7de] px-4 py-3">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#cf222e] text-white">
            <Octicon name="x" size={12} />
          </span>
          <span>
            <span className="block font-semibold">Review required</span>
            <span className="block text-[12px] text-[#59636e]">At least 1 approving review is required by reviewers with write access.</span>
          </span>
        </div>
        <div className="flex items-start gap-2.5 px-4 py-3">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#cf222e] text-white">
            <Octicon name="lock" size={12} />
          </span>
          <span>
            <span className="block text-[15px] font-semibold">Merging is blocked</span>
            <span className="block text-[12px] text-[#59636e]">The bot can’t merge its own fix.</span>
          </span>
        </div>
        <div className="flex items-center gap-3 border-t border-[#d0d7de] bg-[#f6f8fa] px-4 py-3">
          <Avatar name="you" tone="#2f6fed" size={20} />
          <span className="text-[12.5px] text-[#59636e]">Waiting for you</span>
          <span className="ml-auto flex h-8 items-center rounded-[6px] border border-[#d0d7de] bg-white px-3 text-[12.5px] font-medium">Review changes</span>
        </div>
      </div>
    </PlayOnView>
  );
}
