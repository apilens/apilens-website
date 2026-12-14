import { Avatar, Eagle, Logo, type LogoName } from "./logos";

/**
 * The incident's evidence drawn as the screens it lives on: the APILens incident and request views,
 * a trace waterfall, a stack trace, GitHub and Slack. One demo incident (inc-2291) throughout.
 */

/** An APILens window: the eagle, a breadcrumb and something on the right. */
export function Window({ path, right, children, className }: { path: string; right?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-[6px] border border-[#cfcabf] bg-card shadow-[0_18px_40px_-24px_rgba(22,20,15,0.35)] ${className ?? ""}`}>
      <div className="flex items-center gap-2 border-b border-rule bg-paper-2 px-3 py-2">
        <Eagle size={16} />
        <span className="text-[12px] font-semibold">APILens</span>
        <span className="truncate font-mono text-[11px] text-muted">{path}</span>
        {right && <span className="ml-auto shrink-0 font-mono text-[11px]">{right}</span>}
      </div>
      {children}
    </div>
  );
}

const Dot = ({ className }: { className: string }) => <i className={`inline-block h-2 w-2 shrink-0 rounded-full ${className}`} />;

/* ─── C1 · Detect ─────────────────────────────────────────────────────────── */

/** Server error rate 03:00–03:12, one point per 10 s; v2.41.1 ships at 03:02. */
const RATE = Array.from({ length: 73 }, (_, i) => {
  const wobble = ((i * 37) % 11) / 100;
  if (i < 12) return 0.08 + wobble / 3;
  if (i < 30) return 0.4 + (i - 12) * 0.25 + wobble * 4;
  return Math.min(14.2, 5 + (i - 30) * 0.24 + wobble * 8);
});
const MAX = 16;
const line = RATE.map((v, i) => `${(i / 72) * 400},${120 - (v / MAX) * 120}`).join(" ");

export function AlertPanel() {
  return (
    <Window
      path="checkout-api / Incidents / inc-2291"
      right={
        <span className="flex items-center gap-1.5 font-medium text-red">
          <Dot className="pulse bg-red" />
          Triggered 03:12:07
        </span>
      }
    >
      <div className="flex flex-col gap-3 p-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="text-[15px] font-semibold">
            <span className="mr-1.5 rounded-[3px] bg-paper-2 px-1.5 py-0.5 font-mono text-[11px]">POST</span>/v1/checkout · server errors
          </p>
          <p className="font-mono text-[13px]">
            <span className="text-muted">0.1%</span> → <span className="font-semibold text-red">14.2%</span>
          </p>
        </div>
        <div className="relative ml-7 h-[112px] border-b border-l border-rule">
          {[5, 10, 15].map((g) => (
            <span key={g} className="absolute inset-x-0 border-t border-dashed border-rule" style={{ bottom: `${(g / MAX) * 100}%` }}>
              <span className="absolute -left-1.5 -translate-x-full -translate-y-1/2 font-mono text-[9px] text-muted">{g}%</span>
            </span>
          ))}
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true">
            <polygon points={`0,120 ${line} 400,120`} fill="var(--red)" opacity="0.1" />
            <polyline points={line} fill="none" stroke="var(--red)" strokeWidth="1.75" vectorEffect="non-scaling-stroke" />
          </svg>
          <span className="absolute inset-y-0 border-l border-dashed border-ink" style={{ left: `${(12 / 72) * 100}%` }}>
            <span className="absolute left-1.5 top-0 flex items-center gap-1 whitespace-nowrap rounded-[3px] bg-card px-1 font-mono text-[10px] shadow-[0_0_0_1px_var(--rule)]">
              <Logo name="github" size={10} /> v2.41.1 deployed
            </span>
          </span>
          {["03:00", "03:04", "03:08", "03:12"].map((t, i) => (
            <span key={t} className="absolute -bottom-4 -translate-x-1/2 font-mono text-[9px] text-muted" style={{ left: `${(i / 3) * 100}%` }}>
              {t}
            </span>
          ))}
        </div>
        <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-rule pt-3 sm:grid-cols-4">
          {[
            ["Failing calls", "30", "text-red"],
            ["p95 latency", "5.0 s", "text-red"],
            ["Before", "552 ms", ""],
            ["Client 4xx", "unchanged", ""],
          ].map(([k, v, c]) => (
            <div key={k}>
              <dt className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted">{k}</dt>
              <dd className={`text-[13px] font-medium ${c}`}>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Window>
  );
}

const FAILED = [
  ["03:12:02", "5.02 s", "kiosk-17"],
  ["03:11:47", "5.01 s", "kiosk-04"],
  ["03:11:19", "5.03 s", "kiosk-17"],
  ["03:10:58", "5.01 s", "kiosk-22"],
  ["03:10:31", "5.02 s", "kiosk-09"],
  ["03:10:12", "5.04 s", "kiosk-04"],
];

export function RequestsTable() {
  return (
    <Window path="checkout-api / Requests" right={<span className="text-muted">status:5xx · last 15 min</span>}>
      <table className="w-full font-mono text-[12px]">
        <thead>
          <tr className="border-b border-rule text-left text-[10px] uppercase tracking-[0.06em] text-muted">
            <th className="px-3 py-2 font-medium">Time</th>
            <th className="py-2 font-medium">Status</th>
            <th className="py-2 font-medium">Request</th>
            <th className="py-2 font-medium">Duration</th>
            <th className="hidden py-2 pr-3 font-medium sm:table-cell">Consumer</th>
          </tr>
        </thead>
        <tbody>
          {FAILED.map(([t, d, c]) => (
            <tr key={t} className="border-b border-rule last:border-0">
              <td className="px-3 py-[7px] text-muted">{t}</td>
              <td>
                <span className="rounded-[3px] bg-red-bg px-1.5 py-0.5 text-red">500</span>
              </td>
              <td className="whitespace-nowrap">POST /v1/checkout</td>
              <td className="text-red">{d}</td>
              <td className="hidden pr-3 text-muted sm:table-cell">{c}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="border-t border-rule bg-paper-2 px-3 py-2 font-mono text-[11px] text-muted">30 requests · bodies and headers kept in full</p>
    </Window>
  );
}

/* ─── C2 · Correlate ──────────────────────────────────────────────────────── */

/** A pinned piece of evidence: a typed header with the source's logo, then the thing itself. */
export function Pin({ type, logo, refLabel, children, className, style }: { type: string; logo?: LogoName; refLabel: string; children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`overflow-hidden rounded-[4px] border border-ink bg-card shadow-[0_10px_24px_-16px_rgba(22,20,15,0.5)] ${className ?? ""}`} style={style}>
      <div className="flex items-center gap-2 border-b border-ink bg-paper-2 px-3 py-[7px]">
        {logo ? <Logo name={logo} size={13} /> : <Eagle size={14} />}
        <span className="font-mono text-[10px] font-medium uppercase tracking-[0.06em]">{type}</span>
        <span className="ml-auto truncate font-mono text-[10px] text-muted">{refLabel}</span>
      </div>
      <div className="flex flex-col gap-2 p-3">{children}</div>
    </div>
  );
}

export function ReplayEvidence() {
  return (
    <div className="flex gap-3">
      <div className="flex h-[92px] w-[60px] shrink-0 flex-col gap-1 rounded-[9px] border-[2.5px] border-ink bg-white p-1.5">
        <i className="mx-auto block h-[3px] w-4 rounded-full bg-ink" />
        <p className="text-[7px] font-semibold leading-none">Checkout</p>
        <i className="block h-2 rounded-[2px] bg-[#e7ecf4]" />
        <i className="block h-2 rounded-[2px] bg-[#e7ecf4]" />
        <span className="mt-auto flex items-center justify-center gap-0.5 rounded-[3px] bg-[#9aa4b2] py-0.5 text-[6px] font-semibold text-white">
          <span className="spin">⟳</span> Placing…
        </span>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <p className="text-[13px] font-medium leading-snug">Clicked “Place order”</p>
        <p className="font-mono text-[11px] text-red">spinner 5.0 s · INP 4,800 ms</p>
        <div className="relative mt-1 h-1.5 rounded-full bg-rule">
          <i className="absolute inset-y-0 left-0 block w-[62%] rounded-full bg-ink" />
          <i className="absolute top-1/2 block h-2.5 w-2.5 -translate-y-1/2 rounded-full border-2 border-card bg-red" style={{ left: "calc(62% - 5px)" }} />
        </div>
        <p className="font-mono text-[10px] text-muted">00:41 / 01:06 · iPhone Safari</p>
      </div>
    </div>
  );
}

const K = ({ children }: { children: React.ReactNode }) => <span className="text-[#0550ae]">{children}</span>;
const V = ({ children }: { children: React.ReactNode }) => <span className="text-[#0a3069]">{children}</span>;

export function RequestEvidence() {
  return (
    <>
      <p className="flex items-center gap-1.5 font-mono text-[12px]">
        <span className="rounded-[3px] bg-paper-2 px-1.5 py-0.5 text-[10px]">POST</span>
        /v1/checkout
        <span className="ml-auto rounded-[3px] bg-red-bg px-1.5 py-0.5 text-[10px] text-red">500 · 5.02 s</span>
      </p>
      <pre className="overflow-hidden rounded-[3px] bg-paper-2 px-2.5 py-2 font-mono text-[11px] leading-[1.5]">
        {"{\n  "}
        <K>&quot;cart&quot;</K>
        {": { "}
        <K>&quot;items&quot;</K>: <V>2</V>
        {",\n            "}
        <K>&quot;sku&quot;</K>: <V>&quot;NW-4410&quot;</V>
        {" },\n  "}
        <K>&quot;consumer&quot;</K>: <V>&quot;retail-kiosk&quot;</V>
        {"\n}"}
      </pre>
    </>
  );
}

const SPANS: { name: string; logo?: LogoName; depth: number; start: number; width: number; time: string; bad?: boolean }[] = [
  { name: "POST /v1/checkout", depth: 0, start: 0, width: 100, time: "5.02 s" },
  { name: "inventory.reserve", depth: 1, start: 1, width: 98.5, time: "5.01 s" },
  { name: "SELECT FOR UPDATE", logo: "postgres", depth: 2, start: 2, width: 97, time: "5,006 ms", bad: true },
];

export function TraceEvidence() {
  return (
    <>
      <div className="flex flex-col gap-1">
        {SPANS.map((s) => (
          <div key={s.name} className="grid grid-cols-[minmax(0,148px)_minmax(0,1fr)] items-center gap-2">
            <p className="flex items-center gap-1 truncate font-mono text-[10.5px]" style={{ paddingLeft: s.depth * 6 }}>
              {s.logo && <Logo name={s.logo} size={10} />}
              <span className="truncate">{s.name}</span>
            </p>
            <div className="relative h-3.5">
              <i
                className={`absolute inset-y-0 block rounded-[2px] ${s.bad ? "bg-red" : "bg-[#8aa6d6]"}`}
                style={{ left: `${s.start}%`, width: `${s.width}%` }}
              />
              <span className="absolute inset-y-0 right-1 flex items-center font-mono text-[9.5px] font-medium text-white">{s.time}</span>
            </div>
          </div>
        ))}
      </div>
      <p className="flex items-center gap-1.5 border-t border-rule pt-2 font-mono text-[10.5px] leading-[1.45] text-muted">
        <Logo name="stripe" size={11} />
        lock held by req_7c19 during payment.capture (4.8 s)
      </p>
    </>
  );
}

export function LogEvidence() {
  return (
    <pre className="overflow-hidden rounded-[3px] bg-[#16140f] px-2.5 py-2 font-mono text-[10.5px] leading-[1.55] text-[#d8d3c7]">
      <span className="text-[#8f8a7e]">Traceback (most recent call last):</span>
      {"\n"}
      {'  File "'}
      <span className="text-[#e3b341]">inventory/reserve.py</span>
      {'", line 86, in reserve\n    rows = select_for_update(cart.skus)\n'}
      <span className="text-[#ff7b72]">psycopg.errors.QueryCanceled</span>
      {": canceling\nstatement due to lock timeout"}
    </pre>
  );
}

export function DeployEvidence() {
  return (
    <>
      <p className="text-[13px] font-medium leading-snug">
        v2.41.1 deployed 03:02 <span className="font-normal text-muted">· 10 min before</span>
      </p>
      <p className="flex items-center gap-2 text-[12px]">
        <Avatar name="dana" tone="#8250df" size={18} />
        <span className="truncate">
          <span className="font-semibold">#412</span> reserve stock earlier
        </span>
      </p>
      <p className="font-mono text-[10.5px] text-muted">
        merged by @dana · <span className="text-green">+18</span> <span className="text-red">−6</span> · inventory/reserve.py
      </p>
    </>
  );
}

/* ─── C3 · Root cause ─────────────────────────────────────────────────────── */

const CODE: [number, string, boolean?][] = [
  [84, "def reserve(cart):"],
  [85, "    with db.transaction():"],
  [86, "        rows = select_for_update(cart.skus)", true],
  [87, "        charge = payment.capture(cart)"],
  [88, "        decrement(rows)"],
  [89, "    return charge"],
];

/** GitHub's blame view of the file, with the line that #412 moved. */
export function BlameView() {
  return (
    <div className="overflow-hidden rounded-[6px] border border-[#d0d7de] bg-white shadow-[0_18px_40px_-24px_rgba(22,20,15,0.35)]">
      <div className="flex flex-wrap items-center gap-2 border-b border-[#d0d7de] bg-[#f6f8fa] px-3 py-2 text-[12px]">
        <Logo name="github" size={16} />
        <span className="text-[#59636e]">northwind / shop /</span>
        <span className="font-semibold">inventory / reserve.py</span>
        <span className="ml-auto rounded-[6px] border border-[#d0d7de] bg-white px-2 py-0.5 text-[11px] font-medium">Blame</span>
      </div>
      <div className="overflow-x-auto font-mono text-[12px] leading-[1.7]">
        {CODE.map(([n, code, hot]) => (
          <div key={n} className={`flex min-w-max ${hot ? "bg-red-bg" : ""}`}>
            <span className={`flex w-[150px] shrink-0 items-center gap-1.5 truncate border-r border-[#d0d7de] px-2 text-[10.5px] ${hot ? "text-ink" : "text-[#8c959f]"}`}>
              {hot ? (
                <>
                  <Avatar name="dana" tone="#8250df" size={14} /> #412 · 21 min ago
                </>
              ) : (
                n === 84 && "a3f9e1c · 8 months ago"
              )}
            </span>
            <span className="w-9 shrink-0 select-none pr-2 text-right text-[#8c959f]">{n}</span>
            <span className="whitespace-pre pr-4">
              {code}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── C4 · Pull request ───────────────────────────────────────────────────── */

const PrIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M1.5 3.25a2.25 2.25 0 1 1 3 2.122v5.256a2.251 2.251 0 1 1-1.5 0V5.372A2.25 2.25 0 0 1 1.5 3.25Zm5.677-.177L9.573.677A.25.25 0 0 1 10 .854V2.5h1A2.5 2.5 0 0 1 13.5 5v5.628a2.251 2.251 0 1 1-1.5 0V5a1 1 0 0 0-1-1h-1v1.646a.25.25 0 0 1-.427.177L7.177 3.427a.25.25 0 0 1 0-.354ZM3.75 2.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm0 9.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm8.25.75a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0Z" />
  </svg>
);

const Check = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" fill="#1a7f37" aria-hidden="true" className="shrink-0">
    <path d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z" />
  </svg>
);

const PR_DIFF: ["-" | "+" | " ", string][] = [
  [" ", "with db.transaction():"],
  ["-", "    rows = select_for_update(cart.skus)"],
  [" ", "    charge = payment.capture(cart)"],
  ["+", "    rows = select_for_update(cart.skus)"],
  ["+", "    if not in_stock(rows, cart): return refund(charge)"],
  [" ", "    decrement(rows)"],
];

/** The pull request as GitHub shows it. */
export function PullRequest() {
  return (
    <div className="overflow-hidden rounded-[6px] border border-[#d0d7de] bg-white shadow-[0_18px_40px_-24px_rgba(22,20,15,0.35)]">
      <div className="flex flex-col gap-2 border-b border-[#d0d7de] px-5 pb-0 pt-[clamp(12px,1.8vh,16px)]">
        <p className="flex items-center gap-2 text-[12px] text-[#59636e]">
          <Logo name="github" size={16} /> northwind / shop
        </p>
        <p className="text-[clamp(17px,1.5vw,21px)] leading-snug">
          fix(checkout): take the inventory lock after payment capture <span className="text-[#59636e]">#418</span>
        </p>
        <p className="flex flex-wrap items-center gap-2 text-[13px] text-[#59636e]">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#1f883d] px-2.5 py-1 text-[12px] font-medium text-white">
            <PrIcon /> Open
          </span>
          <span className="font-semibold text-ink">apilens</span>
          <span className="rounded-full border border-[#d0d7de] px-1.5 text-[10px]">bot</span>
          wants to merge 1 commit into <code className="rounded-[6px] bg-[#ddf4ff] px-1.5 font-mono text-[11px] text-[#0969da]">main</code> from{" "}
          <code className="rounded-[6px] bg-[#ddf4ff] px-1.5 font-mono text-[11px] text-[#0969da]">fix/inc-2291</code>
        </p>
        <div className="mt-1 flex gap-5 text-[12px]">
          {[
            ["Conversation", "1", true],
            ["Commits", "1"],
            ["Checks", "3"],
            ["Files changed", "1"],
          ].map(([t, n, on]) => (
            <span key={t as string} className={`flex items-center gap-1.5 pb-2 ${on ? "border-b-2 border-[#fd8c73] font-semibold" : "text-[#59636e]"}`}>
              {t}
              <span className="rounded-full bg-[#eff2f5] px-1.5 text-[11px] font-medium">{n}</span>
            </span>
          ))}
          <span className="ml-auto hidden pb-2 font-mono text-[12px] sm:block">
            <span className="text-green">+2</span> <span className="text-red">−1</span>
          </span>
        </div>
      </div>

      <div className="grid gap-4 p-[clamp(12px,2vh,20px)] xl:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <div className="flex min-w-0 flex-col gap-3">
          <div className="flex items-start gap-2.5">
            <Eagle size={22} className="mt-0.5 rounded-full ring-1 ring-[#d0d7de]" />
            <p className="text-[14px] leading-[1.55]">
              <span className="font-semibold">Why.</span> Since #412, reserve() holds a row lock while payment.capture() runs (p95 5 s under load).
              Concurrent checkouts on the same SKU time out. Move the lock after capture and re-check stock.
            </p>
          </div>
          <p className="flex flex-wrap gap-1.5 pl-8">
            {["inc-2291", "req_8f2a", "span 9c1e", "deploy v2.41.1", "replay 41f"].map((r) => (
              <span key={r} className="rounded-full bg-[#ddf4ff] px-2 py-0.5 font-mono text-[11px] text-[#0969da]">
                {r}
              </span>
            ))}
          </p>
          <div className="overflow-hidden rounded-[6px] border border-[#d0d7de]">
            <p className="flex justify-between border-b border-[#d0d7de] bg-[#f6f8fa] px-3 py-1.5 font-mono text-[11px]">
              inventory/reserve.py
              <span>
                <span className="text-green">+2</span> <span className="text-red">−1</span>
              </span>
            </p>
            <div className="overflow-x-auto font-mono text-[12px] leading-[1.75]">
              {PR_DIFF.map(([k, c], i) => (
                <div key={i} className={`flex min-w-max gap-3 px-3 ${k === "-" ? "bg-[#ffebe9]" : k === "+" ? "bg-[#dafbe1]" : ""}`}>
                  <span className={k === "-" ? "text-red" : k === "+" ? "text-green" : "text-[#8c959f]"}>{k === "-" ? "−" : k}</span>
                  <span className="whitespace-pre">{c}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col overflow-hidden rounded-[6px] border border-[#d0d7de] text-[12.5px]">
          <div className="flex items-center gap-2 border-b border-[#d0d7de] px-3 py-2.5">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1f883d]">
              <svg viewBox="0 0 16 16" width="12" height="12" fill="white" aria-hidden="true">
                <path d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z" />
              </svg>
            </span>
            <div>
              <p className="font-semibold">All checks have passed</p>
              <p className="text-[11px] text-[#59636e]">3 successful checks</p>
            </div>
          </div>
          {[
            ["actions", "CI / test (push)", "142 passed in 1m 42s"],
            ["apilens", "apilens / replay req_8f2a", "fails on main, passes here"],
            ["apilens", "apilens / pii-scan", "fixture redacted in SDK"],
          ].map(([icon, name, note]) => (
            <div key={name} className="flex items-center gap-2 border-b border-[#d0d7de] px-3 py-2">
              <Check />
              {icon === "actions" ? <Logo name="actions" size={14} /> : <Eagle size={14} />}
              <span className="truncate">
                <span className="font-medium">{name}</span> <span className="text-[#59636e]">— {note}</span>
              </span>
            </div>
          ))}
          <div className="flex items-center gap-2 px-3 py-2.5 text-[#59636e]">
            <Dot className="bg-[#bf8700]" /> Review required · waiting for you
          </div>
          <div className="mt-auto px-3 pb-3">
            <span className="flex h-8 items-center justify-center rounded-[6px] bg-[#1f883d] text-[13px] font-medium text-white">Merge pull request</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── C5 · Merge ──────────────────────────────────────────────────────────── */

function SlackMessage({ who, time, app, avatar, children }: { who: string; time: string; app?: boolean; avatar: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex gap-2.5">
      {avatar}
      <div className="flex min-w-0 flex-col gap-1">
        <p className="flex items-center gap-1.5 text-[13px]">
          <span className="font-bold">{who}</span>
          {app && <span className="rounded-[3px] bg-[#e8e8e8] px-1 text-[9px] font-semibold text-[#616061]">APP</span>}
          <span className="text-[11px] text-[#616061]">{time}</span>
        </p>
        <div className="text-[14px] leading-[1.45] text-[#1d1c1d]">{children}</div>
      </div>
    </div>
  );
}

const AppAvatar = () => (
  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] bg-paper-2 ring-1 ring-rule">
    <Eagle size={26} />
  </span>
);

/** The thread in Slack where you were asked, and answered. */
export function SlackThread() {
  return (
    <div className="flex w-full max-w-[540px] flex-col overflow-hidden rounded-[8px] border border-[#dddddd] bg-white shadow-[0_18px_40px_-24px_rgba(22,20,15,0.35)]">
      <div className="flex items-center gap-2 border-b border-[#dddddd] px-4 py-2.5">
        <Logo name="slack" size={16} />
        <span className="text-[14px] font-bold"># incidents</span>
        <span className="text-[12px] text-[#616061]">northwind</span>
      </div>
      <div className="flex flex-col gap-3.5 px-4 py-3.5">
        <SlackMessage who="APILens" app time="3:19 AM" avatar={<AppAvatar />}>
          PR #418 is ready for <span className="text-[#1264a3]">inc-2291</span>. Fails before, passes after. 1 file, +2 −1.
          <span className="mt-1.5 flex gap-2.5 border-l-4 border-[#dddddd] pl-2.5">
            <span className="flex flex-col gap-0.5 text-[13px]">
              <span className="flex items-center gap-1.5 text-[12px] text-[#616061]">
                <Logo name="github" size={12} /> GitHub
              </span>
              <span className="font-bold text-[#1264a3]">#418 fix(checkout): take the inventory lock after payment capture</span>
              <span className="text-[12px] text-[#616061]">northwind/shop · 3 checks passed · review requested</span>
            </span>
          </span>
        </SlackMessage>
        <SlackMessage who="you" time="3:22 AM" avatar={<span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] bg-[#2f6fed] text-[14px] font-semibold text-white">Y</span>}>
          looks right, merging
        </SlackMessage>
        <SlackMessage who="APILens" app time="3:23 AM" avatar={<AppAvatar />}>
          <span className="text-green">✓</span> Merged. Error rate back to 0.1%. Postmortem draft is in the incident.
        </SlackMessage>
      </div>
    </div>
  );
}
