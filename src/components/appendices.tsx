import { CONTACT_URL, DOCS_URL, EARLY_ACCESS_URL } from "@/lib/links";
import { EarlyAccess } from "./early-access";
import { ComparePlans, Pricing } from "./pricing";
import { Chapter, PAGE } from "./incident";
import { Lockup, Logo, type LogoName } from "./logos";

const RULES = [
  ["Never changes your code on its own.", "It only suggests changes, in the projects you allow. You decide what goes in."],
  ["Never sees what you hide.", "Passwords, card numbers and anything you mark are removed inside your app, before anything is sent to us."],
  ["Never guesses.", "Every fix shows its proof: the request, error or release it came from."],
  ["Never locks you to one AI model.", "Bring your own AI key, or use a model you run yourself."],
  ["Never makes big changes alone.", "For big problems, it explains what is wrong and stops. You decide."],
];

const FAQ = [
  ["Will it slow my API down?", "No. It sends data quietly in the background, a little at a time, so your users never wait on it."],
  ["What data leaves my servers?", "Only what you allow. You pick how much to send, and private data is hidden inside your app before anything leaves it."],
  ["Do I need to replace my current tools?", "No. Start with one app next to what you use today. If you already use OpenTelemetry, APILens takes that data too."],
  ["Which frameworks are supported?", "Python (FastAPI, Django, Flask, Starlette, Litestar), Node (Express, Fastify, NestJS, Koa, Hono), Java (Spring Boot) and the browser."],
  ["Can it write fixes today?", "Not yet. Writing fixes is coming soon. Watching your app, finding problems and alerting your team all work today."],
  ["Does my code or data train any model?", "No. Your code and data are only used to find and fix your problems. Nothing else."],
];

/** Three steps to running, each told by the logos it touches. No code: it depends on your stack. */
const STEPS: { n: string; title: string; line: string; logos: LogoName[]; early?: boolean }[] = [
  { n: "01", title: "Add our package", line: "Install one package and add one line of code. That’s it.", logos: ["python", "node", "java", "js", "otel"] },
  { n: "02", title: "Connect your repo", line: "So fixes show up in GitHub, where your code already lives.", logos: ["github"], early: true },
  { n: "03", title: "Pick where alerts go", line: "Problems show up in the chat your team already uses.", logos: ["slack", "pagerduty"] },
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
        time="Promises"
        step="For the fixing part"
        dot="bg-muted"
        early
        title={
          <>
            What it will <em>never</em> do.
          </>
        }
        lede="The part that writes fixes is coming soon. These are the rules it will always follow."
      >
        <ol className="max-w-[936px] border-t border-rule">
          {RULES.map(([h, b], i) => (
            <li key={h} className="grid gap-3 border-b border-rule py-5 md:grid-cols-[auto_380px_minmax(0,1fr)] md:gap-8">
              <span className="font-mono text-[16px] text-red">§{i + 1}</span>
              <p className="serif text-[30px] leading-[1.1]">{h}</p>
              <p className="text-[16px] leading-[1.55] text-muted">{b}</p>
            </li>
          ))}
        </ol>
      </Chapter>

      <Chapter
        id="plugs"
        time="Setup"
        step="Three steps"
        dot="bg-muted"
        tone="bg-paper-2"
        title={
          <>
            Up and running
            <br />
            <em>in three steps.</em>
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
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-muted">Works with your framework</p>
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
        time="Pricing"
        step="Pay for what you use"
        dot="bg-muted"
        title={
          <>
            Simple pricing. <em>No fee per person.</em>
          </>
        }
      >
        <Pricing />
      </Chapter>

      <Chapter
        id="compare"
        time="Compare"
        step="Side by side"
        dot="bg-muted"
        tone="bg-paper-2"
        title={
          <>
            Every plan, <em>side by side.</em>
          </>
        }
      >
        <ComparePlans />
      </Chapter>

      <Chapter
        id="faq"
        time="Questions"
        step="Straight answers"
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
        time="Early access"
        step="Join the list"
        dot="bg-amber"
        title={
          <>
            Get <em>early access.</em>
          </>
        }
        lede="Leave your email. A real person from our team will write back."
      >
        <EarlyAccess />
      </Chapter>

      <footer className="bg-ink text-paper">
        <div className={`${PAGE} fit flex flex-col justify-center gap-[clamp(20px,4.4vh,56px)] py-[clamp(40px,8vh,120px)]`}>
          <p className="serif text-[clamp(44px,min(6.7vw,10vh),96px)] leading-none">
            Set it up before
            <br />
            <em>something breaks.</em>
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
