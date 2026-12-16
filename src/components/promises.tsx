import "./promises.css";
import { Logo } from "./logos";
import { PlayOnView } from "./play-on-view";

/**
 * APPX A · What it will never do. One column, one focus: the five promises, set like a printed
 * policy, read top to bottom. The proof is one quiet line under them: what the GitHub app may and
 * may not touch, and that only you can merge.
 *
 * Plays once in view (promises.css), quick: the promises arrive one after another, then the line.
 * Resting styles are the end state.
 */

const PROMISES: [string, string][] = [
  ["Never changes your code on its own.", "It suggests a change. You decide what goes in."],
  ["Never sees what you hide.", "Passwords and card numbers are removed inside your app."],
  ["Never guesses.", "Every fix shows where it came from: the request, the error, the release."],
  ["Never ties you to one AI model.", "Use your own AI key, or a model you run yourself."],
  ["Never makes big changes alone.", "For big problems it explains what is wrong, and stops."],
];

export function Promises() {
  return (
    <PlayOnView className="promises mx-auto flex w-full max-w-[760px] flex-col gap-[clamp(14px,2.4vh,24px)]">
      <ol className="flex flex-col border-t border-rule">
        {PROMISES.map(([head, line], i) => (
          <li
            key={head}
            className="pm-row grid grid-cols-[32px_minmax(0,1fr)] gap-x-4 border-b border-rule py-[clamp(10px,1.7vh,16px)]"
            style={{ "--i": i } as React.CSSProperties}
          >
            <span className="pt-[6px] font-mono text-[11px] tabular-nums text-muted">0{i + 1}</span>
            <span>
              <span className="serif block text-[clamp(19px,1.6vw,22px)] leading-[1.25]">{head}</span>
              <span className="mt-0.5 block text-[14px] leading-[1.45] text-muted">{line}</span>
            </span>
          </li>
        ))}
      </ol>

      {/* the proof, in one quiet line */}
      <p className="pm-perm flex items-start gap-2.5 text-[14px] leading-[1.5] text-muted" style={{ "--i": 0 } as React.CSSProperties}>
        <Logo name="github" size={16} className="mt-[2px] opacity-70" />
        <span>
          On GitHub it can read your code and open pull requests, nothing more. It can’t touch your settings or secrets, and
          your main branch stays protected, so <span className="text-ink">only you can merge</span>.
        </span>
      </p>
    </PlayOnView>
  );
}
