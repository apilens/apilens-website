import { Eagle, Logo } from "@/components/logos";
import { PlayOnView } from "@/components/play-on-view";
import { Octicon } from "./github";

/**
 * Section 2 · Small and tested. The fix's Checks tab in GitHub: how small it is (1 file, 2 lines),
 * the three checks it ran, and the one that matters opened: the checkout that failed, sent again
 * with the fix, before and after. The focal point is that one status code turning from 500 to 200.
 *
 * Plays once in view (`.fx-tested` in fixes.css): each check passes in turn, then the replay row
 * "with the fix" arrives. About 1.6 s. Resting styles are the end state.
 */

const CHECKS: [React.ReactNode, string, string][] = [
  [<Logo key="a" name="actions" size={14} />, "Your tests", "142 passed"],
  [<Eagle key="r" size={14} />, "Replay the failed checkout", "works now"],
  [<Eagle key="p" size={14} />, "Privacy check", "no personal data"],
];

export function SmallTested() {
  return (
    <PlayOnView className="fx-tested overflow-hidden rounded-[6px] border border-[#d0d7de] bg-white text-[#1f2328] shadow-[0_18px_40px_-24px_rgba(22,20,15,0.35)]">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1 border-b border-[#d0d7de] bg-[#f6f8fa] px-4 py-2.5 text-[12.5px]">
        <span className="flex items-center gap-2">
          <Logo name="github" size={15} />
          <span className="text-[#59636e]">northwind / shop</span>
          <span className="font-medium">#432</span>
        </span>
        <span className="text-[#59636e]">Checks</span>
        <span className="ml-auto flex items-center gap-3 font-mono text-[12px]">
          <span className="text-[#59636e]">1 file changed</span>
          <span>
            <span className="text-green">+2</span> <span className="text-red">−0</span>
          </span>
        </span>
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)] md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)]">
        {/* the checks, as the Checks tab lists them */}
        <ul className="flex flex-col border-b border-[#d0d7de] py-1.5 text-[13px] md:border-b-0 md:border-r">
          {CHECKS.map(([logo, name, note], i) => (
            <li
              key={name}
              className={`flex items-center gap-2.5 px-4 py-2.5 ${i === 1 ? "bg-[#f6f8fa] shadow-[inset_2px_0_0_#fd8c73]" : ""}`}
              style={{ "--i": i } as React.CSSProperties}
            >
              <span className="grid h-4 w-4 shrink-0 place-items-center">
                <i aria-hidden="true" className="fx-pending col-start-1 row-start-1 block h-2 w-2 rounded-full bg-[#bf8700]" />
                <span className="fx-pass col-start-1 row-start-1 text-[#1a7f37]">
                  <Octicon name="check" size={16} />
                </span>
              </span>
              {logo}
              <span className="flex min-w-0 flex-col">
                <span className={`truncate ${i === 1 ? "font-semibold" : "font-medium"}`}>{name}</span>
                <span className="text-[12px] text-[#59636e]">{note}</span>
              </span>
            </li>
          ))}
        </ul>

        {/* the replay: the same request, before and after */}
        <div className="flex flex-col gap-3 px-4 py-4 sm:px-5">
          <p className="text-[14px] leading-[1.5]">
            <span className="font-semibold">Replay the failed checkout.</span>{" "}
            <span className="text-[#59636e]">The request that broke, sent again with the fix.</span>
          </p>
          <div className="overflow-hidden rounded-[6px] border border-[#d0d7de] text-[13px]">
            <div className="grid grid-cols-[minmax(0,1fr)_auto_auto] gap-x-4 border-b border-[#d0d7de] bg-[#f6f8fa] px-3 py-1.5 text-[12px] text-[#59636e]">
              <span>Request</span>
              <span className="w-12 text-right">Status</span>
              <span className="w-16 text-right">Time</span>
            </div>
            {[
              ["Before the fix", "500", "142 ms", "text-red", ""],
              ["With the fix", "200", "138 ms", "text-green", "fx-after"],
            ].map(([label, code, ms, tone, cls]) => (
              <div key={label} className={`grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-x-4 border-b border-[#d0d7de] px-3 py-2.5 last:border-b-0 ${cls}`}>
                <span className="flex min-w-0 flex-col">
                  <span className="truncate font-mono text-[12.5px]">POST /api/checkout</span>
                  <span className="text-[12px] text-[#59636e]">{label}</span>
                </span>
                <span className={`w-12 text-right font-mono text-[15px] font-semibold tabular-nums ${tone}`}>{code}</span>
                <span className="w-16 text-right font-mono text-[12px] tabular-nums text-[#59636e]">{ms}</span>
              </div>
            ))}
          </div>
          <p className="text-[12.5px] leading-[1.5] text-[#59636e]">Same cart, same empty coupon box. This time the buyer gets through.</p>
        </div>
      </div>
    </PlayOnView>
  );
}
