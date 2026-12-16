import { Logo } from "@/components/logos";
import { PlayOnView } from "@/components/play-on-view";
import { BUG } from "./data";

/**
 * Section 4: local variables (Python SDK `capture_locals`, off by default; docs
 * sdk-reference/exceptions.mdx). The failing frame as the SDK sends it: the line, then a `Locals:`
 * block with each value's repr. Names that look sensitive, and `key=value` pairs inside a repr,
 * are masked in your process before anything leaves it.
 *
 * Plays once in view: the frame's lines arrive one by one, then the hidden values are marked.
 * "[redacted]" is the one thing in full ink.
 */

type Line = { text: React.ReactNode; tone?: "quiet" | "code" | "err" };

const R = <mark className="er-red">[redacted]</mark>;

const LINES: Line[] = [
  { text: '  File "/app/checkout/tax.py", line 42, in tax_for', tone: "quiet" },
  { text: "    rate = RATES[cart.address.country]", tone: "code" },
  { text: "    Locals:", tone: "quiet" },
  { text: "      cart = Cart(id='c_8812', guest=True, address=None)" },
  { text: "      region = 'EU'" },
  {
    text: (
      <>
        {"      session = Session(user_id=4821, auth_token="}
        {R})
      </>
    ),
  },
  {
    text: (
      <>
        {"      tax_api_key = "}
        {R}
      </>
    ),
  },
  { text: `${BUG.type}: ${BUG.message}`, tone: "err" },
];

export function LocalValues() {
  return (
    <PlayOnView className="er-locals er-win marks mx-auto w-full max-w-[880px]">
      <div className="er-win__in">
        <div className="er-bar">
          <Logo name="python" size={15} />
          <span className="font-medium text-ink/80">{BUG.app}</span>
          <code className="ml-auto font-mono text-[12px] text-muted">capture_locals=True</code>
        </div>
        <pre className="er-tb">
          {LINES.map((l, i) => (
            <span key={i} className={l.tone ? `er-tb--${l.tone}` : undefined} style={{ "--i": i } as React.CSSProperties}>
              {l.text}
            </span>
          ))}
        </pre>
      </div>
    </PlayOnView>
  );
}
