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
  ["Will it slow my API down?", "No. The SDK sends data in the background, in small batches every few seconds. Bodies are capped at 64 KB."],
  ["What data leaves my servers?", "Only what you allow. You choose metadata only, redacted, or full capture, and redaction runs in the SDK before anything is sent."],
  ["Do I need to replace my current tools?", "No. Start with one service next to what you use today. If you already send OpenTelemetry traces or logs, APILens accepts them."],
  ["Which frameworks are supported?", "Python (FastAPI, Django, Flask, Starlette, Litestar), Node (Express, Fastify, NestJS, Koa, Hono), Java (Spring Boot) and the browser."],
  ["Is the pull-request agent available?", "Not yet. It’s in early access. Everything else on this page, from request capture to incidents and alerts, works today."],
  ["Does my code or data train any model?", "No. Your code and your requests are used for your incidents and nothing else."],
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
    what: "early access",
    title: "GitHub app",
    logos: ["github"],
    body: <p className="text-[14px] leading-[1.5] text-muted">For the pull-request agent: install on the repos it may open PRs in.</p>,
  },
  {
    n: "Plug 3",
    what: "your team",
    title: "Slack, Teams or email",
    logos: ["slack"],
    body: <p className="text-[14px] leading-[1.5] text-muted">Where alerts and incidents reach your team. Webhooks work too.</p>,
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
        early
        title={
          <>
            What it will <em>never</em> do.
          </>
        }
        lede="Rules for the pull-request agent, now in early access."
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
            Set up in
            <br />
            <em>three steps.</em>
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
          Python, Node, Java, browser and OpenTelemetry. Two lines of code to start.{" "}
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
            Simple pricing.
            <br />
            <em>No per-seat fees.</em>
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
            Common
            <br />
            <em>questions.</em>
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
            Set it up before
            <br />
            <em>your next incident.</em>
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
