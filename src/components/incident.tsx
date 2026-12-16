import { DOCS_URL, EARLY_ACCESS_URL } from "@/lib/links";
import { CauseView } from "./cause-view";
import { DecryptText } from "./decrypt-text";
import { FrameMarks } from "./frame-marks";
import { Diff } from "./evidence";
import { HeroAura } from "./hero-aura";
import { IncidentView } from "./incident-view";
import { MergeFlow } from "./merge-flow";
import { RequestHub } from "./request-hub";
import { PullRequest } from "./product";

/** The page grid from the Figma frame: 1440 wide, 120 px sides, a 200 px spine and a 1000 px column.
 * Sections are one screen tall on laptops (`fit`), spaced by screen height. */
export const PAGE = "mx-auto w-full max-w-[1440px] px-5 sm:px-10 xl:px-[clamp(40px,calc((100vw-1200px)/2),120px)]";

/** IF/Chapter marker on the spine, with the story beside it behind a 1 px rule. */
export function Chapter({
  id,
  time,
  step,
  dot = "bg-ink",
  tone = "bg-paper",
  title,
  lede,
  wide = false,
  early = false,
  children,
}: {
  id: string;
  time: string;
  step: string;
  dot?: string;
  tone?: string;
  title: React.ReactNode;
  lede?: string;
  /** Lede beside the title on wide screens, for chapters whose evidence needs the height. */
  wide?: boolean;
  /** Marks a chapter about the pull-request agent, which is in early access. */
  early?: boolean;
  children?: React.ReactNode;
}) {
  const marker = (
    <div className="lg:absolute lg:-left-[264px] lg:top-2 lg:w-[200px]">
      <p className="flex items-center gap-2.5 font-mono text-[20px] font-medium tabular-nums">
        <i className={`block h-3 w-3 shrink-0 rounded-full ${dot}`} />
        {time}
      </p>
      <p className="mt-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-muted">{step}</p>
      {early && (
        <p className="mt-2.5 inline-flex rounded-full border border-amber px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-amber">
          Early access
        </p>
      )}
    </div>
  );
  return (
    <section id={id} aria-labelledby={`${id}-h`} className={tone}>
      <div className={`${PAGE} fit grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[200px_minmax(0,1000px)]`}>
        <div aria-hidden="true" className="hidden lg:block" />
        <div className="rail-marks flex flex-col justify-center gap-[clamp(16px,3.2vh,32px)] py-12 lg:border-l lg:border-rule lg:py-[clamp(28px,6vh,80px)] lg:pl-16">
          <div data-reveal className={`relative flex flex-col gap-[clamp(12px,2.4vh,24px)] ${wide ? "xl:flex-row xl:items-start xl:justify-between xl:gap-10" : ""}`}>
            {marker}
            <h2 id={`${id}-h`} className="serif chapter-title max-w-[860px] shrink-0 text-[clamp(40px,min(5vw,7.4vh),72px)] leading-[1.02]">
              {title}
            </h2>
            {lede && <p className={`${wide ? "xl:max-w-[340px] xl:pt-2" : ""} max-w-[720px] text-[clamp(16px,min(1.4vw,2.2vh),20px)] leading-[1.5] text-muted`}>{lede}</p>}
          </div>
          <div data-reveal className="reveal-late flex flex-col gap-[clamp(16px,3.2vh,32px)]">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

/** The SDKs a visitor can start with today, named in the hero's last line. */
const STACK = ["Python", "Node.js", "Java", "OpenTelemetry"];

/** H0 · Hero, centred (after openscale.so). In reading order it answers what this is (the label),
 * what it does for you (the headline and the diff), and what stands in the way of trying it (the
 * last line: cost, fit with your stack, risk). On load the label settles out of noise, the headline
 * rises line by line, the old night is struck out, the new one written in, the actions follow. */
export function Hero() {
  return (
    <section id="page" aria-labelledby="hero-h" className="hero relative isolate overflow-hidden bg-paper">
      <HeroAura />
      <div className={`${PAGE} relative flex flex-col items-center justify-center gap-[clamp(20px,4vh,40px)] pb-[clamp(40px,7vh,96px)] text-center pt-[calc(var(--nav)+clamp(32px,6vh,80px))] lg:min-h-[100svh]`}>
        <FrameMarks />
        <p className="hero-in font-mono text-[10px] font-medium uppercase leading-none tracking-[0.08em] sm:text-[12px]" style={{ "--d": "0ms" } as React.CSSProperties}>
          <span aria-hidden="true" className="hidden sm:inline">
            <span className="text-muted">/</span>/{" "}
          </span>
          <DecryptText text="MONITORING AND OBSERVABILITY THAT FIXES THINGS" delay={150} />
          <span aria-hidden="true" className="hidden sm:inline">
            {" "}/<span className="text-muted">/</span>
          </span>
        </p>
        <h1 id="hero-h" className="serif max-w-[1000px] text-[clamp(44px,min(6.6vw,10.5vh),96px)] leading-[1.04]">
          <span className="hero-line">
            <span style={{ "--d": "0ms" } as React.CSSProperties}>Your app breaks.</span>
          </span>
          <span className="hero-line">
            <em style={{ "--d": "120ms" } as React.CSSProperties}>
              <span className="sheen">You get the fix.</span>
            </em>
          </span>
        </h1>
        <div className="hero-in hero-card marks w-full max-w-[820px] rounded-[2px] border border-rule bg-card py-2 text-left" style={{ "--d": "380ms" } as React.CSSProperties}>
          <Diff
            wrap
            lines={[
              { kind: "-", code: "3 a.m. Something is broken. You open six tools and dig through logs for an hour." },
              { kind: "+", code: "APILens tells you what broke and why, and hands you a fix to approve." },
            ]}
          />
        </div>
        <div className="hero-in flex flex-wrap items-center justify-center gap-6" style={{ "--d": "900ms" } as React.CSSProperties}>
          <a href={EARLY_ACCESS_URL} className="btn btn-ink btn-press">
            Get early access <span aria-hidden="true" className="btn-arrow">→</span>
          </a>
          <a href={DOCS_URL} className="btn btn-line btn-press">
            Read the docs
          </a>
        </div>
        <p className="hero-in flex flex-col items-center gap-1 text-[14px] leading-[1.6] text-muted md:flex-row md:flex-wrap md:justify-center md:gap-x-0" style={{ "--d": "1000ms" } as React.CSSProperties}>
          <span className="whitespace-nowrap">
            <span className="text-ink">Free</span> up to 1M requests a month
          </span>
          <span aria-hidden="true" className="hidden px-3 text-rule md:inline">·</span>
          <span className="whitespace-nowrap text-ink">No credit card</span>
          <span aria-hidden="true" className="hidden px-3 text-rule md:inline">·</span>
          <span className="whitespace-nowrap">
            Works with <span className="text-ink">{STACK.join(", ").replace(/, ([^,]*)$/, " or $1")}</span>
          </span>
        </p>
      </div>
    </section>
  );
}

/** O0 · The whole idea in one animation, right after the hero. */
export function Overview() {
  return (
    <Chapter
      id="how"
      time="How it works"
      step="The big picture"
      wide
      title={
        <>
          All the clues,
          <br />
          <em>in one place.</em>
        </>
      }
      lede="Your app sends APILens every click, call and error. When something breaks, it connects the clues and brings you the cause and the fix."
    >
      <RequestHub />
    </Chapter>
  );
}

export function Incident() {
  return (
    <>
      <Chapter
        id="detect"
        time="03:12:07"
        step="Spotted"
        dot="bg-red"
        wide
        title={
          <>
            It saw it <em>before</em>
            <br />
            the customer did.
          </>
        }
        lede="APILens watches every request your app gets. When a new release breaks something, you hear it from us in minutes, not from an angry customer."
      >
        <IncidentView />
      </Chapter>

      <Chapter
        id="cause"
        time="03:15:22"
        step="Why it broke"
        wide
        title={
          <>
            It finds the line
            <br />
            <em>that broke it.</em>
          </>
        }
        lede="It follows the clues into your code and shows you the one line that caused the problem, and why."
      >
        <CauseView />
      </Chapter>

      <Chapter
        id="pr"
        time="03:19:48"
        step="The fix"
        dot="bg-green"
        wide
        title={
          <>
            The fix shows up,
            <br />
            <em>ready to review.</em>
          </>
        }
        lede="A small, tested change, sent to GitHub as a pull request, so you check it like a teammate’s work."
      >
        <PullRequest />
      </Chapter>

      <Chapter
        id="merge"
        time="03:23:11"
        step="Fixed"
        dot="bg-green"
        wide
        title={
          <>
            You review.
            <br />
            <em>You merge.</em>
          </>
        }
        lede="It never changes your code by itself. It asks you in Slack, and closes the problem once you merge."
      >
        <MergeFlow />
        <div className="flex flex-wrap items-center gap-4">
          <a href={EARLY_ACCESS_URL} className="btn btn-ink">
            Join early access
          </a>
          <p className="font-mono text-[13px] text-muted">We’re adding a few teams at a time.</p>
        </div>
      </Chapter>

      <div className="bg-ink px-5 py-6 text-center sm:py-7">
        <p className="font-mono text-[11px] font-medium tracking-[0.08em] text-paper sm:text-[13px] sm:tracking-[0.1em]">— THAT’S THE WHOLE STORY · THE DETAILS ARE BELOW —</p>
      </div>
    </>
  );
}
