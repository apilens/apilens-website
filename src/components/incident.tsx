import { CONTACT_URL, DOCS_URL, SIGNUP_URL } from "@/lib/links";
import { Diff, Receipt } from "./evidence";
import { Logo, type LogoName } from "./logos";
import {
  AlertPanel,
  BlameView,
  DeployEvidence,
  LogEvidence,
  Pin,
  PullRequest,
  ReplayEvidence,
  RequestEvidence,
  RequestsTable,
  SlackThread,
  TraceEvidence,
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
        <div className="flex flex-col justify-center gap-[clamp(16px,3.2vh,32px)] py-16 lg:border-l lg:border-rule lg:py-[clamp(28px,6vh,80px)] lg:pl-16">
          <div className={`relative flex flex-col gap-[clamp(12px,2.4vh,24px)] ${wide ? "xl:flex-row xl:items-start xl:justify-between xl:gap-10" : ""}`}>
            {marker}
            <h2 id={`${id}-h`} className="serif max-w-[860px] shrink-0 text-[clamp(40px,min(5vw,7.4vh),72px)] leading-[1.02]">
              {title}
            </h2>
            {lede && <p className={`${wide ? "xl:max-w-[340px] xl:pt-2" : ""} max-w-[720px] text-[clamp(16px,min(1.4vw,2.2vh),20px)] leading-[1.5] text-muted`}>{lede}</p>}
          </div>
          {children}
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

/** H0 · Hero: the page opens on a page. */
export function Hero() {
  return (
    <section id="page" aria-labelledby="hero-h" className="bg-paper">
      <div className={`${PAGE} flex flex-col justify-center gap-[clamp(20px,4vh,40px)] pb-[clamp(40px,7vh,96px)] pt-[calc(var(--nav)+clamp(32px,6vh,80px))] lg:min-h-[100svh]`}>
        <p className="flex w-fit flex-wrap items-center gap-x-[14px] gap-y-1 rounded-[6px] border-[1.5px] border-red bg-card px-4 py-3 shadow-[0_12px_28px_-20px_rgba(207,34,46,0.6)]">
          <Logo name="pagerduty" size={16} />
          <span className="font-mono text-[14px] font-medium">03:12:07 · checkout-api · POST /v1/checkout 5xx 14% · p95 5.0 s</span>
          <span className="font-mono text-[13px] text-green">✓ acknowledged by APILens</span>
        </p>
        <h1 id="hero-h" className="serif text-[clamp(52px,min(8.9vw,13.5vh),128px)] leading-[1.02]">
          Your incident,
          <br />
          <em>already a pull request.</em>
        </h1>
        <div className="w-full max-w-[820px] rounded-[2px] border border-rule bg-card py-2">
          <Diff
            lines={[
              { kind: "-", code: "You wake up, open six tabs, and grep logs until 4 a.m." },
              { kind: "+", code: "APILens followed the failing request to the line, and opened the fix. You review it." },
            ]}
          />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <a href={SIGNUP_URL} className="btn btn-ink">
            Start free
          </a>
          <a href={DOCS_URL} className="btn btn-line">
            Read the docs
          </a>
        </div>
        <ul aria-label="Works with" className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[14px] text-muted">
          <li className="font-mono text-[11px] font-medium uppercase tracking-[0.08em]">Works with</li>
          {WORKS_WITH.map(([logo, name]) => (
            <li key={name} className="flex items-center gap-2">
              <Logo name={logo} size={18} />
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** C2's evidence wall: pin positions and tilt from the Figma frame, rows pulled up to fit a laptop screen. */
const W = 936;
const H = 452;
const PINS: { x: number; y: number; w: number; r: number; type: string; logo?: LogoName; ref: string; body: React.ReactNode }[] = [
  { x: 16, y: 18, w: 292, r: -0.9, type: "Session replay", logo: "safari", ref: "user 41f…", body: <ReplayEvidence /> },
  { x: 324, y: 44, w: 286, r: 0.7, type: "Request", ref: "req_8f2a…", body: <RequestEvidence /> },
  { x: 622, y: 14, w: 302, r: 1.1, type: "Trace", ref: "span 9c1e…", body: <TraceEvidence /> },
  { x: 356, y: 252, w: 350, r: -0.6, type: "Log · error", logo: "python", ref: "03:12:02", body: <LogEvidence /> },
  { x: 30, y: 262, w: 296, r: 0.5, type: "Deploy", logo: "github", ref: "v2.41.1", body: <DeployEvidence /> },
];
const STRING = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [1, 3],
];

function EvidenceWall() {
  const c = (i: number) => [PINS[i].x + PINS[i].w / 2, PINS[i].y + 80];
  return (
    <div className="rounded-[4px] bg-paper-2 p-4 lg:p-0">
      <div className="relative hidden lg:block" style={{ aspectRatio: `${W} / ${H}` }}>
        <svg className="absolute inset-0 h-full w-full" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
          {STRING.map(([a, b]) => {
            const [x1, y1] = c(a);
            const [x2, y2] = c(b);
            return <line key={`${a}${b}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--red)" strokeWidth="1.5" />;
          })}
        </svg>
        {PINS.map((p) => (
          <Pin
            key={p.type}
            type={p.type}
            logo={p.logo}
            refLabel={p.ref}
            className="absolute"
            style={{ left: `${(p.x / W) * 100}%`, top: `${(p.y / H) * 100}%`, width: `${(p.w / W) * 100}%`, rotate: `${p.r}deg` }}
          >
            {p.body}
          </Pin>
        ))}
        <p className="absolute bottom-3 right-5 font-mono text-[12px] text-red">red string = one trace_id</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:hidden">
        {PINS.map((p) => (
          <Pin key={p.type} type={p.type} logo={p.logo} refLabel={p.ref}>
            {p.body}
          </Pin>
        ))}
        <p className="font-mono text-[12px] text-red">red string = one trace_id</p>
      </div>
    </div>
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
        title={
          <>
            It saw it <em>before</em>
            <br />
            the customer did.
          </>
        }
        lede="APILens watches every endpoint. When errors or latency jump after a deploy, it opens an incident and alerts your team."
      >
        <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <AlertPanel />
          <RequestsTable />
        </div>
        <p className="w-fit rounded-[2px] border border-dashed border-muted px-4 py-2.5 font-mono text-[13px] text-muted">
          03:31&nbsp; Support ticket: “checkout spinning forever” — 19 min after APILens knew.
        </p>
      </Chapter>

      <Chapter
        id="correlate"
        time="03:13:40"
        step="Correlate"
        wide
        title={
          <>
            One request,
            <br />
            <em>everything about it.</em>
          </>
        }
        lede="The user’s session, the request body, the trace, the logs and the deploy, all linked to the same request."
      >
        <EvidenceWall />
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
        lede="In early access. It connects the evidence to your repository and points to the line and the commit that caused the problem."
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
        lede="In early access. A small pull request, tested against the exact request that failed."
      >
        <PullRequest />
      </Chapter>

      <Chapter
        id="merge"
        time="03:23:11"
        step="Merged · resolved"
        dot="bg-green"
        early
        title={
          <>
            You review.
            <br />
            <em>You merge.</em>
          </>
        }
        lede="In early access. It never pushes to main. It asks in Slack and closes the incident when you merge."
      >
        <div className="flex flex-wrap items-center gap-8">
          <SlackThread />
          <div className="stamp flex flex-col items-center gap-1 rounded-[4px] border-[3px] border-green px-7 py-5 text-green">
            <p className="font-mono text-[40px] font-medium tracking-[0.12em]">RESOLVED</p>
            <p className="font-mono text-[16px]">page → merge&nbsp; 11 min 04 s</p>
            <p className="font-mono text-[12px] text-muted">(demo incident)</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <a href={`${CONTACT_URL}?subject=APILens%20early%20access`} className="btn btn-ink">
            Join early access
          </a>
          <p className="font-mono text-[13px] text-muted">We’re adding a few teams at a time.</p>
        </div>
      </Chapter>

      <div className="bg-ink py-7 text-center">
        <p className="font-mono text-[13px] font-medium tracking-[0.1em] text-paper">— END OF INCIDENT inc-2291 · APPENDICES FOLLOW —</p>
      </div>
    </>
  );
}
