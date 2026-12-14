import { CONTACT_URL, DOCS_URL, SIGNUP_URL } from "@/lib/links";
import { Bill } from "./bill";
import { Chapter, PAGE } from "./incident";
import { Lockup, Logo, type LogoName } from "./logos";

const RULES = [
  ["Never pushes to main.", "Opens pull requests only, in repos you allow, from a branch you can delete."],
  ["Never sees what you masked.", "Bodies are redacted in the SDK before anything leaves your server, and before any model reads them."],
  ["Never guesses without receipts.", "Every sentence in a PR links to the request, span, log or deploy it came from. No link, no claim."],
  ["Never locks you to one model.", "Bring your own model key, or point it at a model you run."],
  ["Never acts alone on big changes.", "Above a size or risk you set, it writes the diagnosis and stops. You decide."],
];

const FAQ = [
  ["What if the fix is wrong? (You review it; it can’t merge itself.)", "Every change arrives as a pull request for you to review. If it isn’t confident, you get the diagnosis with its evidence and no pull request."],
  ["Which model reads my code? Can I bring my own or run local?", "The one you choose: bring your own model key, or point it at a model you run."],
  ["Does my code or data train anything?", "No. Your code and your requests are used to answer your incident, and nothing else."],
  ["What if my repo isn’t on GitHub?", "GitHub comes first. Tell us what you use and we’ll tell you honestly when it’s coming."],
  ["How big a change will it attempt?", "Small, reviewable ones. You set the limit; above it, you get the diagnosis instead of a diff."],
  ["Does it work without the AI part? (Yes: the observability is the base product.)", "Every request with its body, traces, logs, errors and session replay is the base product, on every plan."],
];

/** The three things you connect, with what each one is for. */
const PLUGS: { n: string; what: string; title: string; logos: LogoName[]; body: React.ReactNode }[] = [
  {
    n: "Plug 1",
    what: "runtime evidence",
    title: "SDK",
    logos: ["python", "node", "java", "otel"],
    body: (
      <pre className="overflow-x-auto rounded-[3px] bg-[#16140f] px-3 py-2.5 font-mono text-[12px] leading-[1.6] text-[#d8d3c7]">
        <span className="text-[#8f8a7e]">$</span> pip install apilenss{"\n"}app.add_middleware({"\n  "}
        <span className="text-[#e3b341]">ApiLensMiddleware</span>)
      </pre>
    ),
  },
  {
    n: "Plug 2",
    what: "your code",
    title: "GitHub app",
    logos: ["github"],
    body: <p className="text-[14px] leading-[1.5] text-muted">Install on the repos it may open PRs in. Read code, open PRs, nothing else.</p>,
  },
  {
    n: "Plug 3",
    what: "your humans",
    title: "Slack and PagerDuty",
    logos: ["slack", "pagerduty"],
    body: <p className="text-[14px] leading-[1.5] text-muted">Where it pages you, and asks for your review.</p>,
  },
];

export function Appendices() {
  return (
    <>
      <Chapter
        id="rules"
        time="APPX A"
        step="Guardrails"
        dot="bg-muted"
        title={
          <>
            What it will <em>never</em> do.
          </>
        }
      >
        <ol className="max-w-[936px] border-t border-rule">
          {RULES.map(([h, b], i) => (
            <li key={h} className="grid gap-3 border-b border-rule py-6 md:grid-cols-[auto_380px_minmax(0,1fr)] md:gap-8">
              <span className="font-mono text-[16px] text-red">§{i + 1}</span>
              <p className="serif text-[30px] leading-[1.1]">{h}</p>
              <p className="text-[16px] leading-[1.55] text-muted">{b}</p>
            </li>
          ))}
        </ol>
      </Chapter>

      <Chapter
        id="plugs"
        time="APPX B"
        step="Setup"
        dot="bg-muted"
        tone="bg-paper-2"
        title={
          <>
            Three plugs.
            <br />
            <em>Before your next page.</em>
          </>
        }
      >
        <div className="flex flex-col items-stretch gap-4 lg:flex-row lg:items-center lg:gap-0">
          {PLUGS.map((p, i) => (
            <div key={p.n} className="contents">
              {i > 0 && (
                <span aria-hidden="true" className="hidden px-2 font-mono text-[16px] text-green lg:block">
                  ──●──
                </span>
              )}
              <div className="flex flex-col gap-3 rounded-[6px] border border-ink bg-card p-4 lg:w-[268px] lg:self-stretch">
                <p className="flex justify-between font-mono text-[11px] uppercase tracking-[0.06em] text-muted">
                  <span className="font-medium text-ink">{p.n}</span>
                  {p.what}
                </p>
                <p className="flex items-center gap-2">
                  {p.logos.map((l) => (
                    <Logo key={l} name={l} size={22} />
                  ))}
                </p>
                <p className="text-[17px] font-semibold">{p.title}</p>
                {p.body}
              </div>
            </div>
          ))}
        </div>
        <p className="font-mono text-[14px] text-muted">
          Python · Node · Java · Browser · OpenTelemetry. Two lines of code; the rest is clicks.{" "}
          <a href={DOCS_URL} className="link text-ink">
            Docs →
          </a>
        </p>
      </Chapter>

      <Chapter
        id="bill"
        time="APPX C"
        step="Pricing"
        dot="bg-muted"
        title={
          <>
            A bill you can read
            <br />
            <em>like a receipt.</em>
          </>
        }
      >
        <Bill />
      </Chapter>

      <Chapter
        id="faq"
        time="APPX D"
        step="Questions"
        dot="bg-muted"
        tone="bg-paper-2"
        title={
          <>
            Questions from
            <br />
            <em>the postmortem.</em>
          </>
        }
      >
        <div className="max-w-[936px] border-t border-rule">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group border-b border-rule py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[18px] [&::-webkit-details-marker]:hidden">
                {q}
                <span aria-hidden="true" className="font-mono text-[20px] text-muted transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-[760px] text-[16px] leading-[1.6] text-muted">{a}</p>
            </details>
          ))}
        </div>
      </Chapter>

      <footer className="bg-ink text-paper">
        <div className={`${PAGE} fit flex flex-col justify-center gap-[clamp(20px,4.4vh,56px)] py-[clamp(40px,8vh,120px)]`}>
          <p className="serif text-[clamp(44px,min(6.7vw,10vh),96px)] leading-none">
            The next page is already
            <br className="hidden lg:block" /> queued.
            <br />
            <em>Sleep through it.</em>
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={SIGNUP_URL} className="inline-flex min-h-[48px] items-center rounded-[2px] bg-paper px-[22px] text-[16px] font-medium text-ink hover:bg-paper-2">
              Start free
            </a>
            <a
              href={DOCS_URL}
              className="inline-flex min-h-[48px] items-center rounded-[2px] border border-paper px-[22px] text-[16px] font-medium text-paper hover:bg-paper hover:text-ink"
            >
              Read the docs
            </a>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-6 border-t border-[#3a362e] pt-8">
            <Lockup onDark height={30} />
            <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-2 font-mono text-[13px] text-night-muted">
              {[
                ["Docs", DOCS_URL],
                ["Pricing", "#bill"],
                ["Contact", CONTACT_URL],
                ["Privacy", "/privacy"],
                ["Terms", "/terms"],
              ].map(([l, h]) => (
                <a key={l} href={h} className="hover:text-paper">
                  {l}
                </a>
              ))}
              <span>© {new Date().getFullYear()} APILens</span>
            </nav>
          </div>
        </div>
      </footer>
    </>
  );
}
