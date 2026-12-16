import { Eagle } from "@/components/logos";

/**
 * The hero: one session replay as apiLens shows it (apps/ui replay-view.tsx). On the left the
 * recording of the shop's checkout, with its player bar and the marks on the scrubber; on the right
 * "In this session", the page views, clicks, API calls and errors in time order, the way the real
 * timeline follows playback. One point: the click on "Place order" sent a call that failed.
 *
 * Plays once on load, after the hero fades in (styles under `.ru-hero` in real-users.css): the
 * pointer glides to the button and clicks, the call fails, the shop shows its error, the shopper
 * clicks again and again. Resting styles are the finished state.
 */

type Row = { at: string; mark: "view" | "call" | "failed" | "error" | "click" | "rage"; title: string; meta: string; trace?: boolean; kind?: string; d?: string };

/** The session's timeline, as the real one lists it. `d` is when the row arrives in the hero sequence. */
const ROWS: Row[] = [
  { at: "0:00", mark: "view", title: "/cart", meta: "Page view" },
  { at: "0:06", mark: "call", title: "GET /api/cart", meta: "200, 38 ms", trace: true },
  { at: "0:14", mark: "view", title: "/checkout", meta: "Page view" },
  { at: "0:21", mark: "click", title: "Place order", meta: "Click button#place-order", d: "1.75s" },
  { at: "0:21", mark: "failed", title: "POST /api/checkout", meta: "503, 142 ms", trace: true, d: "2.3s" },
  { at: "0:22", mark: "error", title: "Error: Payment failed (503)", meta: "checkout.js", d: "2.5s" },
  { at: "0:24", mark: "rage", title: "Place order", meta: "Click button#place-order", kind: "Rage click", d: "3.3s" },
];

/** Where each mark sits on the 0:47 scrubber. */
const MARKS: { at: number; mark: Row["mark"] }[] = [
  { at: 0, mark: "view" },
  { at: 6, mark: "call" },
  { at: 14, mark: "view" },
  { at: 21, mark: "click" },
  { at: 21.6, mark: "failed" },
  { at: 22.4, mark: "error" },
  { at: 24, mark: "rage" },
];
const LENGTH = 47;

export function HeroReplay() {
  return (
    <div
      role="img"
      aria-label="A session replay of a shop's checkout. The shopper clicks Place order at 0:21, the call POST /api/checkout fails with error 503 after 142 ms, the shop shows Something went wrong, and the shopper clicks again and again."
      className="ru-hero marks rounded-[4px] border border-[#cfcabf] bg-card shadow-[0_30px_60px_-34px_rgba(22,20,15,0.45),0_1px_2px_rgba(22,20,15,0.06)]"
    >
      {/* which recording: the page it opened on, and how it was kept */}
      <div aria-hidden="true" className="flex items-center gap-2.5 border-b border-rule bg-paper px-4 py-2 text-[13px]">
        <Eagle size={18} />
        <span className="font-medium">Session replay</span>
        <span className="text-muted">/checkout</span>
        <span className="ml-auto hidden gap-5 text-[12px] text-muted md:flex">
          <span>Recorded around an error</span>
          <span>Safari 18 on iPhone</span>
          <span>
            Release <span className="font-mono text-[11.5px] text-ink/70">v2.41.1</span>
          </span>
        </span>
      </div>

      <div aria-hidden="true" className="ru-hero__body grid grid-cols-1 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        {/* the recording and its controls */}
        <div className="flex min-w-0 flex-col border-rule md:border-r">
          <p className="truncate border-b border-rule px-3 py-1 font-mono text-[11px] text-muted">shop.northwind.dev/checkout</p>
          <Stage />
          <Bar />
        </div>

        {/* what happened in the session, in time order */}
        <div className="flex min-h-0 min-w-0 flex-col border-t border-rule md:border-t-0">
          <div className="flex items-baseline gap-2 px-3 pt-2 text-[12.5px]">
            <span className="font-medium">In this session</span>
            <span className="truncate text-[11.5px] text-muted">2 page views, 2 API calls, 1 error</span>
          </div>
          <div className="flex gap-4 border-b border-rule px-3 pt-1.5 text-[12px] text-muted">
            {[
              ["Timeline", 7],
              ["Clicks", 2],
              ["Console", 1],
              ["Network", 2],
            ].map(([l, n], i) => (
              <span key={l} className={`-mb-px pb-1.5 ${i ? "" : "border-b-[1.5px] border-ink text-ink"}`}>
                {l} <span className="text-[11px] text-muted">{n}</span>
              </span>
            ))}
          </div>
          <ol className="ru-list flex min-h-0 flex-1 flex-col overflow-hidden">
            {ROWS.map((r) => (
              <li
                key={r.at + r.title + r.mark}
                className={`ru-row flex items-center gap-2.5 border-b border-rule/70 px-3 ${r.mark === "failed" ? "ru-row--hot" : ""}`}
                style={r.d ? ({ "--d": r.d } as React.CSSProperties) : undefined}
                data-cue={r.d ? "" : undefined}
              >
                <span className="w-7 shrink-0 font-mono text-[11px] tabular-nums text-muted">{r.at}</span>
                <i className={`ru-mark ru-mark--${r.mark}`} />
                <span className="flex min-w-0 flex-1 items-baseline gap-2">
                  <span className={`truncate ${r.mark === "view" || r.mark.startsWith("c") || r.mark === "failed" ? "font-mono text-[11.5px]" : "text-[12px]"} ${r.mark === "failed" ? "font-medium text-ink" : "text-ink/75"}`}>
                    {r.mark === "click" || r.mark === "rage" ? `“${r.title}”` : r.title}
                  </span>
                  <span className={`hidden shrink-0 truncate text-[11px] lg:inline ${r.mark === "failed" ? "text-red" : "text-muted"}`}>{r.meta}</span>
                </span>
                {r.kind && <span className="shrink-0 text-[11px] font-medium text-red/80">{r.kind}</span>}
                {r.trace && <span className={`shrink-0 text-[11px] ${r.mark === "failed" ? "text-ink underline decoration-rule underline-offset-2" : "text-muted"}`}>Trace</span>}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

/** The shop's checkout as the recording rebuilds it: the card number was typed, so it is masked. */
function Stage() {
  return (
    <div className="ru-stage relative min-h-0 flex-1 overflow-hidden bg-[#f6f5f2]">
      <div className="ru-shop absolute inset-x-[5%] top-1/2 flex -translate-y-1/2 flex-col rounded-[3px] border border-[#e4e1d9] bg-white">
        <div className="flex items-center justify-between border-b border-[#eeebe4] px-[1.2em] py-[0.55em]">
          <span className="serif text-[1.15em] font-semibold">Northwind</span>
          <span className="text-[0.85em] text-muted">Cart (2)</span>
        </div>
        <div className="grid grid-cols-2 gap-[1.6em] px-[1.2em] py-[0.8em]">
          <div className="flex flex-col gap-[0.35em] text-[0.9em]">
            <p className="mb-[0.15em] text-[1.1em] font-semibold">Checkout</p>
            <p className="flex justify-between text-ink/70">
              <span>Oak side table</span>
              <span>$189.00</span>
            </p>
            <p className="flex justify-between text-ink/70">
              <span>Linen throw</span>
              <span>$48.00</span>
            </p>
            <p className="mt-[0.2em] flex justify-between border-t border-[#eeebe4] pt-[0.35em] font-semibold">
              <span>Total</span>
              <span>$237.00</span>
            </p>
          </div>
          <div className="flex flex-col gap-[0.45em] text-[0.9em]">
            <p className="text-[0.85em] text-muted">Card number</p>
            <p className="rounded-[3px] border border-[#dcd8cf] px-[0.6em] py-[0.3em] font-mono tracking-[0.04em] text-ink/60">{"*".repeat(19)}</p>
            <div className="ru-btnwrap relative mt-[0.35em]">
              <span className="ru-btn relative flex items-center justify-center overflow-hidden rounded-[3px] bg-ink py-[0.45em] font-medium text-paper">
                <span className="ru-btn__idle">Place order</span>
                <span className="ru-btn__busy absolute inset-0 flex items-center justify-center gap-[0.5em]">
                  <i className="ru-spin" />
                  Placing order
                </span>
              </span>
              <i className="ru-ring" />
              <i className="ru-ring ru-ring--2" />
              <svg className="ru-cursor" viewBox="0 0 16 20" width="16" height="20">
                <path d="M1 1v15.5l4.2-3.9 2.7 6.1 2.6-1.1-2.7-6h5.9z" fill="#16140f" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        </div>
        {/* what the shopper saw after the call failed */}
        <p className="ru-toast absolute left-1/2 top-[0.3em] flex -translate-x-1/2 items-center gap-[0.5em] whitespace-nowrap rounded-[3px] border border-red/40 bg-white px-[0.8em] py-[0.35em] text-[0.85em] text-red shadow-[0_6px_18px_-8px_rgba(22,20,15,0.3)]">
          Something went wrong. Please try again.
        </p>
      </div>
    </div>
  );
}

/** The player bar: play, back, the scrubber with its marks, the clock and the speed. */
function Bar() {
  return (
    <div className="flex items-center gap-2.5 border-t border-rule px-3 py-1.5">
      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-[3px] border border-rule">
        <svg viewBox="0 0 12 12" width="9" height="9">
          <path d="M3 1.5v9l7-4.5z" fill="currentColor" />
        </svg>
      </span>
      <span className="relative h-6 min-w-0 flex-1">
        <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-rule" />
        <span className="ru-played absolute left-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-ink/50" style={{ width: `${(24 / LENGTH) * 100}%` }} />
        {MARKS.map((m) => (
          <i key={m.at} className={`ru-mark ru-mark--${m.mark} absolute top-1/2 -translate-x-1/2 -translate-y-1/2`} style={{ left: `${(m.at / LENGTH) * 100}%` }} />
        ))}
        <span className="ru-head absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-ink shadow-[0_0_0_1px_rgba(22,20,15,0.25)]" style={{ left: `${(24 / LENGTH) * 100}%` }} />
      </span>
      <span className="shrink-0 font-mono text-[11px] tabular-nums text-muted">0:24 of 0:47</span>
      <span className="hidden shrink-0 rounded-[3px] border border-rule px-1.5 text-[11px] text-muted sm:inline">1x</span>
    </div>
  );
}
