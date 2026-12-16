import { CONTACT_URL, DOCS_URL, EARLY_ACCESS_URL } from "@/lib/links";
import { EarlyAccess } from "./early-access";
import { ComparePlans, Pricing } from "./pricing";
import { Chapter, PAGE } from "./incident";
import { Lockup } from "./logos";
import { Promises } from "./promises";
import { SetupView } from "./setup-view";
import { GlowBand } from "./glow-band";
import { AsciiField } from "./ascii-field";
import { FrameMarks } from "./frame-marks";

const FAQ = [
  ["Will it slow my API down?", "No. It sends data quietly in the background, a little at a time, so your users never wait on it."],
  ["What data leaves my servers?", "Only what you allow. You pick how much to send, and private data is hidden inside your app before anything leaves it."],
  ["Do I need to replace my current tools?", "No. Start with one app next to what you use today. If you already use OpenTelemetry, APILens takes that data too."],
  ["Which frameworks are supported?", "Python (FastAPI, Django, Flask, Starlette, Litestar), Node (Express, Fastify, NestJS, Koa, Hono), Java (Spring Boot) and the browser."],
  ["Does my code or data train any model?", "No. Your code and data are only used to find and fix your problems. Nothing else."],
];

/** Three steps to running, each told by the logos it touches. No code: it depends on your stack. */
export function Appendices() {
  return (
    <>
      <Chapter
        id="rules"
        time="Promises"
        step="For the fixing part"
        dot="bg-muted"
        wide
        title={
          <>
            What it will <em>never</em> do.
          </>
        }
        lede="You stay in charge: it can suggest a fix, but only you can change your code."
      >
        <Promises />
      </Chapter>

      <Chapter
        id="plugs"
        time="Setup"
        step="A few lines"
        dot="bg-muted"
        tone="bg-paper-2"
        wide
        title={
          <>
            A few lines of code.
            <br />
            <em>That’s the setup.</em>
          </>
        }
        lede="Add our package, paste the lines (two for most frameworks) and run your app. Your first request shows up in seconds."
      >
        <SetupView />
      </Chapter>

      <Chapter
        id="bill"
        time="Pricing"
        step="Pay for what you use"
        dot="bg-muted"
        wide
        title={
          <>
            Start free.
            <br />
            <em>Pay as you grow.</em>
          </>
        }
        lede="You pay only for the requests we keep for you. Never per person, and never more than the budget you set."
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

      <footer className="relative isolate overflow-hidden bg-ink text-paper">
        <GlowBand />
        {/* The hero's character field, in paper on ink: it leans away from the pointer here too. */}
        <div aria-hidden="true" className="ascii-veil ascii-veil-right ascii-veil-footer">
          <AsciiField side="right" tone="paper" />
        </div>
        <div className={`${PAGE} fit relative flex flex-col justify-center gap-[clamp(20px,4.4vh,56px)] py-[clamp(40px,8vh,120px)]`}>
          <p className="serif text-[clamp(44px,min(6.7vw,10vh),96px)] leading-none">
            Set it up before
            <br />
            <em>something breaks.</em>
          </p>
          <FrameMarks tone="paper" />
          <div className="flex flex-wrap gap-6">
            <a href={EARLY_ACCESS_URL} className="btn btn-paper btn-press">
              Get early access <span aria-hidden="true" className="btn-arrow">→</span>
            </a>
            <a href={DOCS_URL} className="btn btn-line-paper btn-press">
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
