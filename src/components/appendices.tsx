import { CONTACT_URL, DOCS_URL, EARLY_ACCESS_URL } from "@/lib/links";
import { EarlyAccess } from "./early-access";
import { ComparePlans, Pricing } from "./pricing";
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

/** Three steps to running, each told by the logos it touches. No code: it depends on your stack. */
const STEPS: { n: string; title: string; line: string; logos: LogoName[]; early?: boolean }[] = [
  { n: "01", title: "Add the SDK", line: "One package and one line in your app, in the language you already use.", logos: ["python", "node", "java", "js", "otel"] },
  { n: "02", title: "Connect your repo", line: "So the fix lands as a pull request where your code lives.", logos: ["github"], early: true },
  { n: "03", title: "Route the alerts", line: "Incidents reach the channel your team already watches.", logos: ["slack", "pagerduty"] },
];

/** The frameworks the SDKs plug into today. */
const FRAMEWORKS: [LogoName, string][] = [
  ["fastapi", "FastAPI"],
  ["django", "Django"],
  ["flask", "Flask"],
  ["express", "Express"],
  ["nestjs", "NestJS"],
  ["fastify", "Fastify"],
  ["koa", "Koa"],
  ["hono", "Hono"],
  ["springboot", "Spring Boot"],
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
        <ol className="grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-3">
          {STEPS.map((st) => (
            <li key={st.n} className="relative flex flex-col gap-5 rounded-[10px] border border-rule bg-card p-6 shadow-[0_18px_40px_-28px_rgba(22,20,15,0.35)]">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[12px] font-medium text-muted">{st.n}</span>
                {st.early && (
                  <span className="rounded-full border border-amber px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-amber">
                    Early access
                  </span>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                {st.logos.map((l) => (
                  <span key={l} className="flex h-12 w-12 items-center justify-center rounded-[10px] border border-rule bg-paper">
                    <Logo name={l} size={24} />
                  </span>
                ))}
              </div>
              <div className="flex flex-col gap-1.5">
                <p className="text-[19px] font-semibold tracking-[-0.01em]">{st.title}</p>
                <p className="text-[15px] leading-[1.5] text-muted">{st.line}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="flex flex-col gap-3">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-muted">Plugs into your framework</p>
          <ul className="flex flex-wrap items-center gap-x-7 gap-y-3 text-[14px] text-muted">
            {FRAMEWORKS.map(([l, name]) => (
              <li key={name} className="flex items-center gap-2">
                <Logo name={l} size={18} />
                {name}
              </li>
            ))}
            <li>
              <a href={DOCS_URL} className="link text-ink">
                All guides →
              </a>
            </li>
          </ul>
        </div>
      </Chapter>

      <Chapter
        id="bill"
        time="APPX C"
        step="Pricing"
        dot="bg-muted"
        title={
          <>
            Simple pricing. <em>No per-seat fees.</em>
          </>
        }
      >
        <Pricing />
      </Chapter>

      <Chapter
        id="compare"
        time="APPX C"
        step="Compare plans"
        dot="bg-muted"
        tone="bg-paper-2"
        title={
          <>
            Every plan, <em>line by line.</em>
          </>
        }
      >
        <ComparePlans />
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

      <Chapter
        id="early-access"
        time="APPX E"
        step="Early access"
        dot="bg-amber"
        title={
          <>
            Get <em>early access.</em>
          </>
        }
        lede="Leave your work email and a person from the team writes back."
      >
        <EarlyAccess />
      </Chapter>

      <footer className="bg-ink text-paper">
        <div className={`${PAGE} fit flex flex-col justify-center gap-[clamp(20px,4.4vh,56px)] py-[clamp(40px,8vh,120px)]`}>
          <p className="serif text-[clamp(44px,min(6.7vw,10vh),96px)] leading-none">
            Set it up before
            <br />
            <em>your next incident.</em>
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={EARLY_ACCESS_URL} className="inline-flex min-h-[48px] items-center rounded-[2px] bg-paper px-[22px] text-[16px] font-medium text-ink hover:bg-paper-2">
              Get early access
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
