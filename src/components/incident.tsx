import { BUGS } from "@/lib/bugs";
import { Artifact, Diff, Receipt } from "./evidence";

const LOCK = BUGS[0];

/** One minute of the incident: a timestamp on the spine, the story beside it. */
function Chapter({
  id,
  time,
  step,
  dot = "bg-ink",
  title,
  lede,
  children,
}: {
  id: string;
  time: string;
  step: string;
  dot?: string;
  title: React.ReactNode;
  lede: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="wrap grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[200px_minmax(0,1fr)]">
      <div className="pt-16 lg:pt-[120px]">
        <div className="lg:sticky lg:top-28">
          <p className="flex items-center gap-2.5 font-mono text-[20px] font-medium tabular-nums">
            <i className={`block h-3 w-3 rounded-full ${dot}`} />
            {time}
          </p>
          <p className="kicker mt-1.5 text-[11px] text-muted">{step}</p>
        </div>
      </div>
      <div className="pb-16 pt-6 lg:border-l lg:border-rule lg:py-[120px] lg:pl-16">
        <h2 id={`${id}-h`} className="serif text-[clamp(44px,5.4vw,76px)]">
          {title}
        </h2>
        <p className="lede mt-6 max-w-[680px]">{lede}</p>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

/** Where each pin sits on the wall (percent of the wall), and which pins the red string joins. */
const PINS = [
  { x: 2, y: 4, w: 30, r: -1.2 },
  { x: 36, y: 10, w: 29, r: 0.8 },
  { x: 68, y: 2, w: 31, r: 1.1 },
  { x: 40, y: 56, w: 32, r: -0.7 },
  { x: 4, y: 60, w: 31, r: 0.6 },
];
const STRING = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [1, 3],
];
const WALL = [
  { type: "Session replay", ref: "user 41f", title: "Clicked “Place order”, spinner 5 s", body: "view /checkout · Safari iOS · INP 4 800 ms" },
  { type: "Request", ref: "req_8f2a", title: "POST /v1/checkout → 500", body: "consumer Retail Kiosk · body.cart.items = 2" },
  { type: "Trace", ref: "span 9c1e", title: "SELECT … FOR UPDATE · 5 006 ms", body: "inventory row lock, then payment.capture()" },
  { type: "Log", ref: "ERROR", title: "QueryCanceled: lock timeout", body: "inventory/reserve.py:88" },
  { type: "Deploy", ref: "v2.41.1", title: "Shipped 03:02, ten minutes before", body: "#412 “reserve stock earlier”" },
];

export function Incident() {
  return (
    <div className="border-t border-rule">
      <header className="wrap pt-[clamp(80px,10vw,140px)]">
        <p className="kicker text-red">The same incident, slowed down</p>
        <h2 className="serif mt-5 max-w-[1000px] text-[clamp(48px,6.4vw,96px)]">
          What just happened, <em>minute by minute.</em>
        </h2>
        <p className="lede mt-6 max-w-[640px]">
          The “lock the row too early” run, as it would play out on a real night: every step APILens took, and the evidence it took it
          from.
        </p>
      </header>

      <Chapter
        id="detect"
        time="03:12:07"
        step="Page → detect"
        dot="bg-red"
        title={
          <>
            It saw it <em>before</em> the customer did.
          </>
        }
        lede="Errors split into client and server, against the last deploy, per endpoint. The page fires on the change, not on a threshold somebody guessed in March."
      >
        <div className="grid gap-5 md:grid-cols-2">
          <Artifact type="Alert" refLabel="#inc-2291" title="POST /v1/checkout · 5xx 0.1% → 14%">
            since 03:02 · 30 failing calls
            <br />
            4xx unchanged · p95 552 ms → 5.0 s
          </Artifact>
          <Artifact type="Requests" refLabel="30 rows" title="The 30 calls that failed, kept in full">
            {LOCK.log
              .filter((r) => r.status >= 500)
              .map((r, i) => (
                <span key={i} className="block">
                  {r.status} {r.method} {r.path} {((r.ms ?? 0) / 1000).toFixed(2)} s
                </span>
              ))}
          </Artifact>
        </div>
        <p className="mt-5 inline-block rounded-[2px] border border-dashed border-muted px-4 py-3 font-mono text-[13px] text-muted">
          03:31 · support ticket: “checkout spinning forever”, 19 minutes after APILens knew.
        </p>
      </Chapter>

      <Chapter
        id="correlate"
        time="03:13:40"
        step="Correlate"
        title={
          <>
            Every clue, pinned to <em>the same thread.</em>
          </>
        }
        lede="The session, the request, the trace, the log and the deploy are not five tools. They are one request, followed up to the user and down to the database."
      >
        <div className="relative rounded-[2px] bg-paper-2 p-4 lg:h-[600px] lg:p-0">
          <svg className="absolute inset-0 hidden h-full w-full lg:block" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {STRING.map(([a, b]) => {
              const c = (i: number) => [PINS[i].x + PINS[i].w / 2, PINS[i].y + 14];
              const [x1, y1] = c(a);
              const [x2, y2] = c(b);
              return <line key={`${a}-${b}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--red)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />;
            })}
          </svg>
          <div className="grid gap-3 sm:grid-cols-2 lg:block">
            {WALL.map((e, i) => (
              <Artifact
                key={e.type}
                type={e.type}
                refLabel={e.ref}
                title={e.title}
                className="lg:absolute lg:w-[var(--w)]"
                style={{ left: `${PINS[i].x}%`, top: `${PINS[i].y}%`, ["--w" as string]: `${PINS[i].w}%`, rotate: `${PINS[i].r}deg` }}
              >
                {e.body}
              </Artifact>
            ))}
          </div>
          <p className="mt-3 font-mono text-[12px] text-red lg:absolute lg:bottom-4 lg:right-5 lg:mt-0">red string = one trace_id</p>
        </div>
      </Chapter>

      <Chapter
        id="cause"
        time="03:15:22"
        step="Root cause"
        title={
          <>
            It reads <em>your code,</em> not just your logs.
          </>
        }
        lede="Runtime evidence on one side, your repository on the other. It names the line and the commit, and shows its working."
      >
        <div className="grid gap-5 xl:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
          <div className="overflow-hidden rounded-[2px] border border-ink bg-card">
            <div className="flex flex-wrap justify-between gap-2 border-b border-ink bg-paper-2 px-3.5 py-2 font-mono text-[12px]">
              <span className="font-medium">inventory/reserve.py</span>
              <span className="text-muted">blame: #412 · v2.41.1 · @dana</span>
            </div>
            <Diff
              className="!rounded-none !border-0"
              lines={[
                { kind: " ", code: "84  def reserve(cart):" },
                { kind: " ", code: "85      with db.transaction():" },
                { kind: "-", code: "86          rows = select_for_update(cart.skus)  # lock" },
                { kind: " ", code: "87          charge = payment.capture(cart)       # 5 s" },
                { kind: " ", code: "88          decrement(rows)" },
              ]}
            />
          </div>
          <ol className="space-y-4 rounded-[2px] border border-rule bg-card p-5">
            <li className="kicker text-[11px] text-muted">Working, with receipts</li>
            {[
              ["30 of 30 failures waited over 5 s on one row lock", "span 9c1e"],
              ["They started 10 minutes after v2.41.1", "deploy"],
              ["#412 moved the lock before payment.capture()", "diff #412"],
              ["Other endpoints on the table are healthy", "query"],
            ].map(([s, r], i) => (
              <li key={s}>
                <p className="text-[15px] leading-[1.45]">
                  {i + 1}. {s}
                </p>
                <p className="mt-1.5">
                  <Receipt>{r}</Receipt>
                </p>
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
            A pull request you’d have written. <em>With receipts.</em>
          </>
        }
        lede="Small, reviewable, and tested against the exact request that failed in production."
      >
        <div className="overflow-hidden rounded-[2px] border border-ink bg-card">
          <div className="border-b border-rule px-5 py-5 sm:px-6">
            <p className="text-[clamp(18px,1.8vw,22px)] font-semibold leading-snug">
              {LOCK.pr.title} <span className="font-normal text-muted">#418</span>
            </p>
            <p className="mt-2 flex flex-wrap items-center gap-2.5 text-[13px] text-muted">
              <span className="rounded-full bg-green px-2.5 py-0.5 text-[12px] font-medium text-white">Open</span>
              apilens-bot wants to merge 1 commit into main from fix/inc-2291
            </p>
          </div>
          <div className="space-y-4 px-5 py-5 sm:px-6">
            <p className="text-[15px] font-semibold">Why</p>
            <p className="max-w-[820px] text-[15px] leading-[1.6]">{LOCK.pr.why}</p>
            <p className="flex flex-wrap gap-2">
              {["inc-2291", "req_8f2a", "span 9c1e", "deploy v2.41.1", "replay 41f"].map((r) => (
                <Receipt key={r}>{r}</Receipt>
              ))}
            </p>
            <Diff lines={LOCK.pr.diff} />
            <div className="space-y-1 rounded-[2px] bg-paper-2 px-4 py-3.5 font-mono text-[13px] leading-[1.6]">
              <p className="text-green">✓ Regression test generated from captured request req_8f2a: fails before, passes after</p>
              <p className="text-green">✓ CI · 142 tests passed</p>
              <p className="text-green">✓ No personal data in the test fixture (masked in the SDK)</p>
              <p className="text-muted">○ Waiting for your review</p>
            </div>
          </div>
        </div>
        <p className="mt-6 font-mono text-[14px] text-green">
          The failing production request becomes the regression test. Nobody writes the repro.
        </p>
      </Chapter>

      <Chapter
        id="merge"
        time="03:23:11"
        step="Merged · resolved"
        dot="bg-green"
        title={
          <>
            You stay the one <em>who ships.</em>
          </>
        }
        lede="It never pushes to main. It asks in the channel you already watch, and closes the incident when you merge."
      >
        <div className="flex flex-wrap items-center gap-10">
          <div className="w-full max-w-[520px] space-y-3.5 rounded-[2px] border border-rule bg-card p-5">
            <p className="font-mono text-[12px] font-medium text-muted">#incidents</p>
            {[
              ["APILens · 03:19", "PR #418 is ready for inc-2291. Fails before, passes after. 1 file, +2 −1."],
              ["you · 03:22", "looks right, merging"],
              ["APILens · 03:23", "Merged. Error rate back to 0.1%. The postmortem draft is in the incident."],
            ].map(([w, m]) => (
              <div key={w}>
                <p className="text-[13px] font-semibold">{w}</p>
                <p className="text-[15px] leading-[1.5]">{m}</p>
              </div>
            ))}
          </div>
          <div className="stamp rounded-[4px] border-[3px] border-green px-7 py-5 text-center text-green">
            <p className="font-mono text-[clamp(28px,3vw,40px)] font-medium tracking-[0.2em]">RESOLVED</p>
            <p className="font-mono text-[15px]">page → merge · 11 min 04 s</p>
            <p className="font-mono text-[11px] text-muted">(demo incident)</p>
          </div>
        </div>
      </Chapter>
    </div>
  );
}
