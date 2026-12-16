import { EarlyAccess } from "./early-access";
import { ComparePlans, Pricing } from "./pricing";
import { Chapter } from "./incident";
import { Promises } from "./promises";
import { SetupView } from "./setup-view";
import { SiteFooter } from "./site-footer";

const FAQ = [
  ["Will it slow my API down?", "No. It sends data quietly in the background, a little at a time, so your users never wait on it."],
  ["What data leaves my servers?", "Only what you allow. You pick how much to send, and private data is hidden inside your app before anything leaves it."],
  ["Do I need to replace my current tools?", "No. Start with one app next to what you use today. If you already use OpenTelemetry, apiLens takes that data too."],
  ["Which frameworks are supported?", "Python (FastAPI, Django, Flask, Starlette, Litestar), Node (Express, Fastify, NestJS, Koa, Hono), Java (Spring Boot) and the browser."],
  ["Does my code or data train any model?", "No. Your code and data are only used to find and fix your problems. Nothing else."],
];

/** Three steps to running, each told by the logos it touches. No code: it depends on your stack. */
export function Appendices() {
  return (
    <>
      <Chapter
        id="plugs"
        tone="bg-paper"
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
        id="rules"
        tone="bg-paper-2"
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
        id="bill"
        tone="bg-paper"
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
        tone="bg-paper"
        title={
          <>
            Common
            <br />
            <em>questions.</em>
          </>
        }
      >
        <div className="mx-auto w-full max-w-[936px] border-t border-rule">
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
        tone="bg-paper-2"
        title={
          <>
            Get <em>early access.</em>
          </>
        }
        lede="Leave your email. A real person from our team will write back."
      >
        <EarlyAccess />
      </Chapter>

      <SiteFooter />
    </>
  );
}
