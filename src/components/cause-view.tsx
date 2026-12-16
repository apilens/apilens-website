import { Avatar, Eagle, Logo } from "./logos";
import { PlayOnView } from "./play-on-view";

/**
 * C3 · Why it broke, drawn as the screen a developer would really see: GitHub's blame view of
 * the file, the guilty line selected, and apiLens's note on it as an ordinary review comment,
 * in plain words, with the proof linked underneath.
 *
 * Plays once in view (styles under `.cause-view` in globals.css): the line is selected → the
 * comment opens → its proof lines arrive one by one. Resting styles are the finished state.
 */

type Blame = { sha: string; msg: string; who: string; tone: string; age: string; recent?: boolean };
const OLD: Blame = { sha: "a3f9e1c", msg: "Add stock reservation", who: "sam", tone: "#2f6fed", age: "8 months ago" };
const NEW: Blame = { sha: "#412", msg: "Check stock before paying", who: "dana", tone: "#8250df", age: "21 minutes ago", recent: true };

/** inventory/reserve.py, grouped the way blame groups it. */
const CODE: { n: number; code: string; blame?: Blame; hot?: boolean }[] = [
  { n: 84, code: "def reserve(cart):", blame: OLD },
  { n: 85, code: "    with db.transaction():" },
  { n: 86, code: "        rows = select_for_update(cart.skus)", blame: NEW, hot: true },
  { n: 87, code: "        charge = payment.capture(cart)", blame: OLD },
  { n: 88, code: "        decrement(rows)" },
  { n: 89, code: "    return charge" },
];

const PROOF: [string, string][] = [
  ["All 30 failed checkouts were stuck on this line", "see requests"],
  ["It started 10 minutes after the new release", "see release"],
  ["#412 moved it above the payment, 21 minutes ago", "see change"],
  ["Everything else using this data works fine", "see check"],
];

const LINK = "text-[#0969da]";

export function CauseView() {
  return (
    <PlayOnView className="cause-view overflow-hidden rounded-[6px] border border-[#d0d7de] bg-white shadow-[0_18px_40px_-24px_rgba(22,20,15,0.35)]">
      {/* the file, as GitHub shows it */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#d0d7de] bg-[#f6f8fa] px-3 py-2 text-[12.5px]">
        <Logo name="github" size={16} />
        <span className="text-[#59636e]">northwind / shop /</span>
        <span className="font-semibold">inventory/reserve.py</span>
        <span className="ml-auto flex overflow-hidden rounded-[6px] border border-[#d0d7de] text-[12px]">
          <span className="bg-white px-2.5 py-0.5 text-[#59636e]">Code</span>
          <span className="border-l border-[#d0d7de] bg-[#f6f8fa] px-2.5 py-0.5 font-semibold">Blame</span>
        </span>
      </div>

      <div className="overflow-x-auto font-mono text-[12.5px] leading-[1.85]">
        {CODE.map((l) => (
          <div key={l.n}>
            <div className={`flex min-w-max ${l.blame && l.n !== 84 ? "border-t border-[#d0d7de]" : ""} ${l.hot ? "cv-hot" : ""}`}>
              {/* blame column: who last changed this line, and when */}
              <span className={`hidden w-[290px] shrink-0 items-center gap-2 border-r border-[#d0d7de] px-3 font-sans text-[12px] sm:flex ${l.blame?.recent ? "bg-[#fff8c5]/60" : ""}`}>
                {l.blame && (
                  <>
                    <span className={`w-[62px] shrink-0 ${l.blame.recent ? "text-ink" : "text-[#59636e]"}`}>{l.blame.age.replace(" ago", "")}</span>
                    <Avatar name={l.blame.who} tone={l.blame.tone} size={16} />
                    <span className="truncate text-[#1f2328]">{l.blame.msg}</span>
                  </>
                )}
              </span>
              <span className="w-11 shrink-0 select-none pr-3 text-right text-[#59636e]">{l.n}</span>
              <span className="whitespace-pre pr-6">{l.code}</span>
            </div>

            {/* apiLens's note on the guilty line, as a normal review comment */}
            {l.hot && (
              <div className="cv-comment border-y border-[#d0d7de] bg-[#f6f8fa] px-3 py-3 font-sans sm:pl-[302px]">
                <div className="overflow-hidden rounded-[6px] border border-[#d0d7de] bg-white">
                  <p className="flex items-center gap-2 border-b border-[#d0d7de] bg-[#f6f8fa] px-3 py-1.5 text-[12.5px]">
                    <Eagle size={18} className="rounded-full ring-1 ring-[#d0d7de]" />
                    <span className="font-semibold">apilens</span>
                    <span className="rounded-full border border-[#d0d7de] px-1.5 text-[10.5px] leading-[1.6] text-[#59636e]">bot</span>
                    <span className="text-[#59636e]">commented just now</span>
                  </p>
                  <div className="px-3.5 py-2.5 text-[13.5px] leading-[1.5] text-[#1f2328]">
                    <p>
                      <span className="font-semibold">This line broke checkout.</span> It holds the item in the database while the payment runs,
                      so other buyers wait, time out and fail.
                    </p>
                    <ul className="mt-2 flex flex-col gap-1 text-[13px]">
                      {PROOF.map(([what, link], i) => (
                        <li key={what} className="cv-proof flex flex-wrap gap-x-1.5" style={{ "--i": i } as React.CSSProperties}>
                          <span className="text-[#59636e]">–</span>
                          {what}
                          <span className={LINK}>{link} →</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </PlayOnView>
  );
}
