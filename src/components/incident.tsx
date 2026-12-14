import { SIGNUP_URL } from "@/lib/links";
import { Artifact, Diff, Receipt } from "./evidence";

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
  children?: React.ReactNode;
}) {
  const marker = (
    <div className="lg:absolute lg:-left-[264px] lg:top-2 lg:w-[200px]">
      <p className="flex items-center gap-2.5 font-mono text-[20px] font-medium tabular-nums">
        <i className={`block h-3 w-3 shrink-0 rounded-full ${dot}`} />
        {time}
      </p>
      <p className="mt-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-muted">{step}</p>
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

/** H0 · Hero: the page opens on a page. */
export function Hero() {
  return (
    <section id="page" aria-labelledby="hero-h" className="bg-paper">
      <div className={`${PAGE} flex flex-col justify-center gap-[clamp(20px,4vh,40px)] pb-[clamp(40px,7vh,96px)] pt-[calc(var(--nav)+clamp(32px,6vh,80px))] lg:min-h-[100svh]`}>
        <p className="flex w-fit flex-wrap items-center gap-x-[18px] gap-y-1 rounded-[2px] border-[1.5px] border-red bg-card px-[18px] py-3.5">
          <i className="block h-2.5 w-2.5 rounded-full bg-red" />
          <span className="font-mono text-[14px] font-medium">03:12:07 PAGE · checkout-api · POST /v1/checkout 5xx 14% · p95 5.0 s</span>
          <span className="font-mono text-[13px] text-green">[ acknowledged by APILens ]</span>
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
          <a href="#detect" className="btn btn-ink">
            ▶&nbsp; Replay this incident&nbsp; (11 min in 90 s)
          </a>
          <a href={SIGNUP_URL} className="btn btn-line">
            Start free
          </a>
          <a href="#plugs" className="font-mono text-[14px] text-muted hover:text-ink">
            or&nbsp; $ docker compose up&nbsp; →&nbsp; self-host
          </a>
        </div>
        <p className="font-mono text-[14px] text-muted">Scroll = time. Every chapter below is one minute of an incident on our demo shop.</p>
      </div>
    </section>
  );
}

/** C2's evidence wall: pin positions and tilt from the Figma frame, rows pulled up to fit a laptop screen (936 × 460). */
const PINS = [
  { x: 24, y: 28, w: 280, r: -0.9, type: "Session replay", ref: "user 41f…", title: "Clicked “Place order”, spinner 5 s", body: "view /checkout · Safari iOS\nINP 4 800 ms" },
  { x: 340, y: 60, w: 270, r: 0.7, type: "Request", ref: "req_8f2a…", title: "POST /v1/checkout → 500", body: "consumer Retail Kiosk\nbody.cart.items = 2" },
  { x: 628, y: 24, w: 284, r: 1.1, type: "Trace", ref: "span 9c1e…", title: "SELECT … FOR UPDATE · 5 006 ms", body: "inventory row lock\nthen payment.capture()" },
  { x: 380, y: 270, w: 300, r: -0.6, type: "Log", ref: "ERROR", title: "QueryCanceled: lock timeout", body: "psycopg.errors.QueryCanceled\ninventory/reserve.py:88" },
  { x: 40, y: 290, w: 290, r: 0.5, type: "Deploy", ref: "v2.41.1", title: "Shipped 03:02, ten minutes before", body: "#412 “reserve stock earlier”\nby @dana" },
];
const STRING = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [1, 3],
];

function EvidenceWall() {
  const c = (i: number) => [PINS[i].x + PINS[i].w / 2, PINS[i].y + 70];
  return (
    <div className="rounded-[2px] bg-paper-2 p-4 lg:p-0">
      <div className="relative hidden lg:block" style={{ aspectRatio: "936 / 460" }}>
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 936 460" aria-hidden="true">
          {STRING.map(([a, b]) => {
            const [x1, y1] = c(a);
            const [x2, y2] = c(b);
            return <line key={`${a}${b}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--red)" strokeWidth="1.5" />;
          })}
        </svg>
        {PINS.map((p) => (
          <Artifact
            key={p.type}
            type={p.type}
            refLabel={p.ref}
            title={p.title}
            className="absolute"
            style={{ left: `${(p.x / 936) * 100}%`, top: `${(p.y / 460) * 100}%`, width: `${(p.w / 936) * 100}%`, rotate: `${p.r}deg` }}
          >
            {p.body}
          </Artifact>
        ))}
        <p className="absolute bottom-4 right-5 font-mono text-[12px] text-red">red string = one trace_id</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:hidden">
        {PINS.map((p) => (
          <Artifact key={p.type} type={p.type} refLabel={p.ref} title={p.title}>
            {p.body}
          </Artifact>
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
        lede="Errors split into client and server, against the last deploy, per endpoint. The page fires on the shape, not a threshold you guessed in March."
      >
        <div className="grid gap-6 md:grid-cols-[440px_448px]">
          <Artifact type="Alert" refLabel="#inc-2291" title="POST /v1/checkout · 5xx 0.1% → 14%">
            {"since 03:02 · 30 failing calls\nall consumer \"Retail Kiosk\"\n4xx unchanged · p95 552 ms → 5.0 s"}
          </Artifact>
          <Artifact type="Requests" refLabel="30 rows" title="The 30 calls that failed, kept in full">
            {"03:12:02  500  POST /v1/checkout  5.02 s\n03:11:47  500  POST /v1/checkout  5.01 s\n03:11:19  500  POST /v1/checkout  5.03 s\n…"}
          </Artifact>
        </div>
        <p className="w-fit rounded-[2px] border border-dashed border-muted px-4 py-3 font-mono text-[13px] text-muted">
          03:31&nbsp; Support ticket: “checkout spinning forever” — 19 min after APILens knew.
        </p>
      </Chapter>

      <Chapter
        id="correlate"
        time="03:13:40"
        step="Correlate"
        title={
          <>
            Every clue, pinned
            <br />
            to the <em>same thread.</em>
          </>
        }
        wide
        lede="The session, the request, the trace, the log and the deploy are not five tools. They are one request, followed up and down."
      >
        <EvidenceWall />
      </Chapter>

      <Chapter
        id="cause"
        time="03:15:22"
        step="Root cause"
        title={
          <>
            It reads <em>your code,</em>
            <br />
            not just your logs.
          </>
        }
        lede="Runtime evidence on one side, your repository on the other. It names the line and the commit, and shows its working."
      >
        <div className="grid items-start gap-6 xl:grid-cols-[520px_392px]">
          <div className="overflow-hidden rounded-[2px] border border-ink bg-card">
            <div className="flex flex-wrap justify-between gap-2 bg-paper-2 px-3.5 py-[9px] font-mono text-[12px]">
              <span className="font-medium">inventory/reserve.py</span>
              <span className="text-muted">blame: #412 · v2.41.1 · @dana</span>
            </div>
            <Diff
              lines={[
                { kind: " ", code: "84  def reserve(cart):" },
                { kind: " ", code: "85      with db.transaction():" },
                { kind: "-", code: "86          rows = select_for_update(cart.skus)   # lock taken here" },
                { kind: " ", code: "87          charge = payment.capture(cart)       # 5 s under load" },
                { kind: " ", code: "88          decrement(rows)" },
                { kind: " ", code: "89      return charge" },
              ]}
            />
          </div>
          <ol className="flex flex-col gap-3.5 rounded-[2px] border border-rule bg-card p-5">
            <li className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-muted">Working, with receipts</li>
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
        title={
          <>
            A pull request you’d
            <br />
            have written. <em>With receipts.</em>
          </>
        }
        wide
        lede="Small, reviewable, and tested against the exact request that failed in production."
      >
        <div className="max-w-[936px] overflow-hidden rounded-[2px] border border-ink bg-card">
          <div className="flex flex-col gap-2 border-b border-rule px-6 pb-[clamp(12px,1.8vh,16px)] pt-[clamp(14px,2.2vh,20px)]">
            <p className="text-[clamp(18px,1.6vw,22px)] font-semibold leading-snug">
              fix(checkout): take the inventory lock after payment capture <span className="font-normal text-muted">#418</span>
            </p>
            <p className="flex flex-wrap items-center gap-2.5 text-[13px] text-muted">
              <span className="rounded-full bg-green px-2.5 py-1 text-[12px] font-medium text-white">Open</span>
              apilens-bot wants to merge 1 commit into main from fix/inc-2291 · links incident #inc-2291
            </p>
          </div>
          <div className="flex flex-col gap-[clamp(12px,1.8vh,16px)] px-6 py-[clamp(14px,2.2vh,20px)]">
            <p className="max-w-[880px] text-[15px] leading-[1.55]">
              <span className="font-semibold">Why.&nbsp;</span>
              Since #412, reserve() holds a row lock on inventory while payment.capture() runs (p95 5 s under load). Concurrent checkouts on
              the same SKU time out. Move the lock after capture and re-check stock.
            </p>
            <p className="flex flex-wrap gap-2">
              {["inc-2291", "req_8f2a", "span 9c1e", "deploy v2.41.1", "replay 41f"].map((r) => (
                <span key={r} className="rounded-[2px] bg-paper-2 px-2 py-[3px] font-mono text-[12px]">
                  ↗ {r}
                </span>
              ))}
            </p>
            <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
              <div className="overflow-hidden rounded-[2px] border border-rule">
                <Diff
                  className="[&>div]:py-0.5"
                  lines={[
                    { kind: " ", code: "with db.transaction():" },
                    { kind: "-", code: "    rows = select_for_update(cart.skus)" },
                    { kind: " ", code: "    charge = payment.capture(cart)" },
                    { kind: "+", code: "    rows = select_for_update(cart.skus)" },
                    { kind: "+", code: "    if not in_stock(rows, cart): return refund(charge)" },
                    { kind: " ", code: "    decrement(rows)" },
                  ]}
                />
              </div>
              <div className="flex flex-col gap-2 rounded-[2px] bg-paper-2 px-4 py-3.5 font-mono text-[13px] leading-[1.5]">
                <p className="text-green">✓&nbsp; Regression test from captured request req_8f2a: fails before, passes after</p>
                <p className="text-green">✓&nbsp; CI · 142 tests passed</p>
                <p className="text-green">✓&nbsp; No PII in test fixture (redacted in SDK)</p>
                <p className="text-muted">○&nbsp; Waiting for your review</p>
              </div>
            </div>
          </div>
        </div>
        <p className="max-w-[936px] font-mono text-[16px] text-green">
          ★ The unique bit: the production request that failed becomes the regression test. Nobody writes the repro.
        </p>
      </Chapter>

      <Chapter
        id="merge"
        time="03:23:11"
        step="Merged · resolved"
        dot="bg-green"
        title={
          <>
            You stay the one
            <br />
            <em>who ships.</em>
          </>
        }
        lede="It never pushes to main. It asks, in the channel you already watch, and closes the incident when you merge."
      >
        <div className="flex flex-wrap items-center gap-6">
          <div className="flex w-full max-w-[500px] flex-col gap-3 rounded-[2px] border border-rule bg-card p-5">
            <p className="font-mono text-[12px] font-medium text-muted">#incidents</p>
            {[
              ["APILens · 03:19", "PR #418 is ready for inc-2291. Fails before, passes after. 1 file, +2 −1."],
              ["you · 03:22", "looks right, merging"],
              ["APILens · 03:23", "Merged. Error rate back to 0.1%. Postmortem draft is in the incident."],
            ].map(([w, m]) => (
              <div key={w} className="flex flex-col gap-0.5">
                <p className="text-[13px] font-semibold">{w}</p>
                <p className="text-[14px] leading-[1.5]">{m}</p>
              </div>
            ))}
          </div>
          <div className="stamp flex flex-col items-center gap-1 rounded-[4px] border-[3px] border-green px-7 py-5 text-green">
            <p className="font-mono text-[40px] font-medium tracking-[0.12em]">RESOLVED</p>
            <p className="font-mono text-[16px]">page → merge&nbsp; 11 min 04 s</p>
            <p className="font-mono text-[12px] text-muted">(demo incident)</p>
          </div>
        </div>
      </Chapter>

      <div className="bg-ink py-7 text-center">
        <p className="font-mono text-[13px] font-medium tracking-[0.1em] text-paper">— END OF INCIDENT inc-2291 · APPENDICES FOLLOW —</p>
      </div>
    </>
  );
}
