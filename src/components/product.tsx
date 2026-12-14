import { Avatar, Eagle, Logo } from "./logos";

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
            <span className={`hidden w-[150px] shrink-0 items-center gap-1.5 truncate border-r sm:flex border-[#d0d7de] px-2 text-[10.5px] ${hot ? "text-ink" : "text-[#8c959f]"}`}>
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
            <span
              key={t as string}
              className={`items-center gap-1.5 whitespace-nowrap pb-2 ${t === "Checks" || t === "Files changed" ? "hidden sm:flex" : "flex"} ${on ? "border-b-2 border-[#fd8c73] font-semibold" : "text-[#59636e]"}`}
            >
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
