import "./promises.css";
import { Eagle, Logo } from "./logos";
import { PlayOnView } from "./play-on-view";

/**
 * APPX A · What it will never do. Left: the promises, set like a printed policy. Right: the proof,
 * drawn as GitHub's own install screen for the app, in GitHub's words with a plain line under each,
 * and the branch rule that means only you can merge.
 *
 * Plays once in view (styles under `.promises` in globals.css), quick: the promises arrive one
 * after another, then the permissions. Resting styles are the end state.
 */

const PROMISES: [string, string][] = [
  ["Never changes your code on its own.", "It suggests a change. You decide what goes in."],
  ["Never sees what you hide.", "Passwords and card numbers are removed inside your app."],
  ["Never guesses.", "Every fix shows where it came from: the request, the error, the release."],
  ["Never ties you to one AI model.", "Use your own AI key, or a model you run yourself."],
  ["Never makes big changes alone.", "For big problems it explains what is wrong, and stops."],
];

/** GitHub's octicons (MIT): check, x, lock. */
const Octicon = ({ d, className }: { d: string; className: string }) => (
  <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true" className={`mt-px shrink-0 ${className}`}>
    <path d={d} />
  </svg>
);
const CHECK = "M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z";
const X = "M3.72 3.72a.75.75 0 0 1 1.06 0L8 6.94l3.22-3.22a.749.749 0 0 1 1.275.326.749.749 0 0 1-.215.734L9.06 8l3.22 3.22a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215L8 9.06l-3.22 3.22a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042L6.94 8 3.72 4.78a.75.75 0 0 1 0-1.06Z";
const LOCK =
  "M4 4a4 4 0 0 1 8 0v2h.25c.966 0 1.75.784 1.75 1.75v5.5A1.75 1.75 0 0 1 12.25 15h-8.5A1.75 1.75 0 0 1 2 13.25v-5.5C2 6.784 2.784 6 3.75 6H4Zm8.25 3.5h-8.5a.25.25 0 0 0-.25.25v5.5c0 .138.112.25.25.25h8.5a.25.25 0 0 0 .25-.25v-5.5a.25.25 0 0 0-.25-.25ZM10.5 6V4a2.5 2.5 0 1 0-5 0v2Z";

/** GitHub's words, then what they mean. */
const PERMS: [boolean, string, string][] = [
  [true, "Read access to code", "So it can find the line that broke."],
  [true, "Read and write access to pull requests", "So it can suggest a fix for you to review."],
  [false, "No access to administration or secrets", "It can't change your settings or see your keys."],
];

export function Promises() {
  return (
    <PlayOnView className="promises grid grid-cols-[minmax(0,1fr)] items-start gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-12">
      <ol className="flex flex-col border-t border-rule">
        {PROMISES.map(([head, line], i) => (
          <li
            key={head}
            className="pm-row grid grid-cols-[28px_minmax(0,1fr)] gap-x-3 border-b border-rule py-[clamp(10px,1.7vh,15px)]"
            style={{ "--i": i } as React.CSSProperties}
          >
            <span className="pt-[5px] font-mono text-[11px] tabular-nums text-muted">0{i + 1}</span>
            <span>
              <span className="serif block text-[clamp(19px,1.6vw,22px)] leading-[1.25]">{head}</span>
              <span className="mt-0.5 block text-[14px] leading-[1.45] text-muted">{line}</span>
            </span>
          </li>
        ))}
      </ol>

      {/* the proof: GitHub's install screen for the app */}
      <div className="pm-card overflow-hidden rounded-[6px] border border-[#d0d7de] bg-white text-[#1f2328] shadow-[0_18px_40px_-24px_rgba(22,20,15,0.35)]">
        <div className="flex items-center gap-2 border-b border-[#d0d7de] bg-[#f6f8fa] px-4 py-2.5 text-[12.5px] text-[#59636e]">
          <Logo name="github" size={16} />
          Install &amp; authorize
        </div>
        <div className="flex flex-col gap-3.5 px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-[6px] ring-1 ring-[#d0d7de]">
              <Eagle size={28} />
            </span>
            <p className="text-[14px] leading-snug">
              <span className="font-semibold">APILens</span> would like permission to:
            </p>
          </div>

          <ul className="flex flex-col gap-2.5 text-[13.5px]">
            {PERMS.map(([ok, what, plain], i) => (
              <li key={what} className="pm-perm flex gap-2.5" style={{ "--i": i } as React.CSSProperties}>
                <Octicon d={ok ? CHECK : X} className={ok ? "text-[#1a7f37]" : "text-[#59636e]"} />
                <span>
                  {what}
                  <span className="block text-[12.5px] text-[#59636e]">{plain}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="pm-perm border-t border-[#d0d7de] pt-3 text-[13px]" style={{ "--i": 3 } as React.CSSProperties}>
            <p className="text-[#59636e]">Repository access</p>
            <p className="mt-0.5">Only select repositories · northwind/shop</p>
          </div>

          <div className="pm-perm flex gap-2.5 rounded-[6px] border border-[#d0d7de] bg-[#f6f8fa] px-3 py-2.5 text-[13px]" style={{ "--i": 4 } as React.CSSProperties}>
            <Octicon d={LOCK} className="text-[#59636e]" />
            <span>
              <span className="font-mono text-[12px]">main</span> is protected: a person must approve before anything is merged.
              <span className="block text-[12.5px] text-[#59636e]">So the only one who can merge a fix is you.</span>
            </span>
          </div>
        </div>
      </div>
    </PlayOnView>
  );
}
