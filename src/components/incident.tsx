import { DOCS_URL, EARLY_ACCESS_URL } from "@/lib/links";
import { Diff, Receipt } from "./evidence";
import { HeroAura } from "./hero-aura";
import { IncidentView } from "./incident-view";
import { MergeFlow } from "./merge-flow";
import { Logo, type LogoName } from "./logos";
import { RequestHub } from "./request-hub";
import {
  BlameView,
  PullRequest,
} from "./product";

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
        <div className="flex flex-col justify-center gap-[clamp(16px,3.2vh,32px)] py-12 lg:border-l lg:border-rule lg:py-[clamp(28px,6vh,80px)] lg:pl-16">
          <div data-reveal className={`relative flex flex-col gap-[clamp(12px,2.4vh,24px)] ${wide ? "xl:flex-row xl:items-start xl:justify-between xl:gap-10" : ""}`}>
            {marker}
            <h2 id={`${id}-h`} className="serif max-w-[860px] shrink-0 text-[clamp(40px,min(5vw,7.4vh),72px)] leading-[1.02]">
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

/** What it plugs into, by name. */
const WORKS_WITH: [LogoName, string][] = [
  ["python", "Python"],
  ["node", "Node.js"],
  ["java", "Java"],
  ["otel", "OpenTelemetry"],
  ["github", "GitHub"],
  ["slack", "Slack"],
  ["pagerduty", "PagerDuty"],
];

/** H0 · Hero: the page opens on a page. On load the headline rises line by line, the old night is
 * struck out, the new one is written in, and the actions follow. CSS only, once (see `.hero-*`). */
export function Hero() {
  return (
    <section id="page" aria-labelledby="hero-h" className="hero relative isolate overflow-hidden bg-paper">
      <HeroAura />
      <div className={`${PAGE} relative flex flex-col justify-center gap-[clamp(20px,4vh,40px)] pb-[clamp(40px,7vh,96px)] pt-[calc(var(--nav)+clamp(32px,6vh,80px))] lg:min-h-[100svh]`}>
        <h1 id="hero-h" className="serif text-[clamp(52px,min(8.9vw,13.5vh),128px)] leading-[1.02]">
          <span className="hero-line">
            <span style={{ "--d": "0ms" } as React.CSSProperties}>Your incident,</span>
          </span>
          <span className="hero-line">
            <em style={{ "--d": "120ms" } as React.CSSProperties}>already a pull request.</em>
          </span>
        </h1>
        <div className="hero-in hero-card w-full max-w-[820px] rounded-[2px] border border-rule bg-card py-2" style={{ "--d": "380ms" } as React.CSSProperties}>
          <Diff
            wrap
            lines={[
              { kind: "-", code: "You wake up at 3 a.m., open six tools, and search logs for an hour." },
              { kind: "+", code: "APILens finds the broken request and the line of code, and opens the fix." },
            ]}
          />
        </div>
        <div className="hero-in flex flex-wrap items-center gap-3" style={{ "--d": "900ms" } as React.CSSProperties}>
          <a href={EARLY_ACCESS_URL} className="btn btn-ink btn-press">
            Get early access <span aria-hidden="true" className="btn-arrow">→</span>
          </a>
          <a href={DOCS_URL} className="btn btn-line btn-press">
            Read the docs
          </a>
        </div>
        <ul aria-label="Works with" className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[14px] text-muted">
          <li className="hero-in font-mono text-[11px] font-medium uppercase tracking-[0.08em]" style={{ "--d": "1000ms" } as React.CSSProperties}>
            Works with
          </li>
          {WORKS_WITH.map(([logo, name], i) => (
            <li key={name} className="hero-in hero-logo flex items-center gap-2" style={{ "--d": `${1040 + i * 40}ms` } as React.CSSProperties}>
              <Logo name={logo} size={18} />
              {name}
            </li>
          ))}
        </ul>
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
      step="In one look"
      wide
      title={
        <>
          One request,
          <br />
          <em>everything about it.</em>
        </>
      }
      lede="Everything your app does flows into APILens. When something breaks, it finds out why and sends the fix to GitHub and Slack."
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
        step="Page → detect"
        dot="bg-red"
        wide
        title={
          <>
            It saw it <em>before</em>
            <br />
            the customer did.
          </>
        }
        lede="APILens watches every API call. When errors jump after a release, it opens an incident and tells your team."
      >
        <IncidentView />
      </Chapter>

      <Chapter
        id="cause"
        time="03:15:22"
        step="Root cause"
        early
        title={
          <>
            Next: it reads
            <br />
            <em>your code too.</em>
          </>
        }
        lede="In early access. It looks at your code and points to the exact line and change that caused the problem."
      >
        <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-6 xl:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
          <BlameView />
          <ol className="flex flex-col gap-3.5 rounded-[6px] border border-rule bg-card p-5">
            <li className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-muted">How it got there</li>
            {[
              ["30 of 30 failures waited > 5 s on one row lock", "span 9c1e"],
              ["They started 10 min after v2.41.1", "deploy"],
              ["#412 moved the lock before payment.capture()", "diff #412"],
              ["Other endpoints on the table are healthy", "query"],
            ].map(([s, r], i) => (
              <li key={s} className="flex flex-col items-start gap-1.5">
                <p className="text-[15px] leading-[1.45]">
                  {i + 1}. {s}
                </p>
                <Receipt>{r}</Receipt>
              </li>
            ))}
          </ol>
        </div>
      </Chapter>

      <Chapter
        id="pr"
        time="03:19:48"
        step="Pull request"
        dot="bg-green"
        wide
        early
        title={
          <>
            The fix arrives
            <br />
            <em>as a pull request.</em>
          </>
        }
        lede="In early access. A small fix, tested against the same request that failed."
      >
        <PullRequest />
      </Chapter>

      <Chapter
        id="merge"
        time="03:23:11"
        step="Merged · resolved"
        dot="bg-green"
        early
        wide
        title={
          <>
            You review.
            <br />
            <em>You merge.</em>
          </>
        }
        lede="In early access. It never changes your code on its own. It asks you in Slack, and closes the incident when you merge."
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
        <p className="font-mono text-[11px] font-medium tracking-[0.08em] text-paper sm:text-[13px] sm:tracking-[0.1em]">— END OF INCIDENT inc-2291 · APPENDICES FOLLOW —</p>
      </div>
    </>
  );
}
