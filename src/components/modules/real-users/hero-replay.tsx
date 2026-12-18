import { siAndroid, siApple, siGooglechrome, siSafari, type SimpleIcon } from "simple-icons";
import { Eagle } from "@/components/logos";

/** An operating system's or browser's own mark, in its own colour (Apple's in the page's ink). */
function Mark({ icon, size = 13, ink }: { icon: SimpleIcon; size?: number; ink?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill={ink ? "currentColor" : `#${icon.hex}`} className="shrink-0" aria-hidden="true">
      <path d={icon.path} />
    </svg>
  );
}

/** Windows' four panes (not in simple-icons), in its blue. */
function WindowsMark({ size = 13 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="#0078D4" className="shrink-0" aria-hidden="true">
      <path d="M2 2h9.5v9.5H2zM12.5 2H22v9.5h-9.5zM2 12.5h9.5V22H2zM12.5 12.5H22V22h-9.5z" />
    </svg>
  );
}

const OS = { apple: <Mark icon={siApple} ink />, windows: <WindowsMark />, android: <Mark icon={siAndroid} /> };
const BROWSER = { safari: <Mark icon={siSafari} />, chrome: <Mark icon={siGooglechrome} /> };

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

/**
 * `tall` (the home page's product glimpse) keeps the same replay and adds what the real page shows
 * under it: the same error in other sessions since the release, so the screen reads as the app.
 */
export function HeroReplay({ tall = false }: { tall?: boolean }) {
  return (
    <div
      role="img"
      aria-label="A session replay of a shop's checkout. The shopper clicks Place order at 0:21, the call POST /api/checkout fails with error 503 after 142 ms, the shop shows Something went wrong, and the shopper clicks again and again."
      className={`ru-hero marks ${tall ? "ru-hero--tall " : ""}rounded-[4px] border border-[#cfcabf] bg-card shadow-[0_30px_60px_-34px_rgba(22,20,15,0.45),0_1px_2px_rgba(22,20,15,0.06)]`}
    >
      {/* which recording: the page it opened on, and how it was kept */}
      <div aria-hidden="true" className="flex items-center gap-2.5 border-b border-rule bg-paper px-4 py-2 text-[13px]">
        <Eagle size={18} />
        <span className="font-medium">Session replay</span>
        <span className="text-muted">/checkout</span>
        <span className="ml-auto hidden gap-5 text-[12px] text-muted md:flex">
          <span>Recorded around an error</span>
          <span className="flex items-center gap-1.5">
            <Mark icon={siSafari} size={12} />
            Safari 18
            <span className="text-muted/60">·</span>
            <Mark icon={siApple} size={12} ink />
            iPhone
          </span>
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
      {tall && <Others />}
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

/** Sessions on /checkout per 15 minutes on Dec 16, 00:00 to 06:00: [all, with this error]. v2.41.1 went out at 03:02. */
const BUCKETS: [number, number][] = [
  [52, 0], [47, 0], [44, 0], [41, 0], [38, 0], [36, 0], [33, 0], [31, 0],
  [30, 0], [28, 0], [29, 0], [27, 0], [31, 9], [34, 15], [33, 14], [36, 16],
  [38, 17], [41, 18], [44, 20], [47, 21], [52, 23], [55, 24], [61, 27], [66, 29],
];
const PEAK = 70;

/** Other sessions that hit the same error, newest first. */
type Session = { at: string; os: keyof typeof OS; browser: keyof typeof BROWSER; device: string; place: string; length: string; signal: string; hot?: boolean };
const SESSIONS: Session[] = [
  { at: "03:47", os: "apple", browser: "safari", device: "iPhone", place: "Lisbon, PT", length: "0:52", signal: "Rage click", hot: true },
  { at: "03:44", os: "windows", browser: "chrome", device: "Windows", place: "Leeds, GB", length: "1:14", signal: "Left at /checkout" },
  { at: "03:39", os: "apple", browser: "safari", device: "Mac", place: "Austin, US", length: "0:31", signal: "Rage click", hot: true },
  { at: "03:31", os: "android", browser: "chrome", device: "Android", place: "Pune, IN", length: "2:05", signal: "Retried, failed" },
  { at: "03:18", os: "apple", browser: "safari", device: "iPad", place: "Lyon, FR", length: "0:44", signal: "Left at /checkout" },
];

/** Under the replay: how many other shoppers met the same error since the release, and their sessions. */
function Others() {
  const release = (12 + 2 / 15) / BUCKETS.length;
  return (
    <div aria-hidden="true" className="border-t border-rule">
      <div className="flex items-baseline gap-2.5 border-b border-rule bg-paper px-4 py-2 text-[12.5px]">
        <span className="font-medium">Same error in other sessions</span>
        <span className="font-mono text-[11.5px] text-ink/70">Error: Payment failed (503)</span>
        <span className="ml-auto flex gap-5 text-[12px] text-muted">
          <span>
            <span className="tabular-nums text-ink">214</span> sessions
          </span>
          <span>
            <span className="tabular-nums text-ink">38%</span> of checkouts
          </span>
          <span>First seen Dec 16, 03:02</span>
        </span>
      </div>
      <div className="grid grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        {/* sessions on /checkout per 15 minutes, the release marked */}
        <div className="flex min-w-0 flex-col border-r border-rule px-4 pb-2 pt-2.5">
          <div className="flex items-center gap-4 text-[11px] text-muted">
            <span>Sessions on /checkout, Dec 16</span>
            <span className="ml-auto flex items-center gap-1.5">
              <i className="block h-2 w-2 rounded-[1px] bg-red" />
              With this error
            </span>
            <span className="flex items-center gap-1.5">
              <i className="block h-2 w-2 rounded-[1px] bg-ink/20" />
              Without
            </span>
          </div>
          <div className="relative mt-2 h-[80px]">
            {[0, 0.5, 1].map((f) => (
              <span key={f} className="absolute inset-x-0 border-t border-dashed border-rule/80" style={{ bottom: `${f * 100}%` }} />
            ))}
            <div className="absolute inset-0 flex items-end gap-[3px]">
              {BUCKETS.map(([all, bad], i) => (
                <span key={i} className="flex min-w-0 flex-1 flex-col justify-end" style={{ height: `${(all / PEAK) * 100}%` }}>
                  <span className="block flex-1 rounded-t-[1px] bg-ink/20" />
                  {bad > 0 && <span className="block bg-red/85" style={{ height: `${(bad / all) * 100}%` }} />}
                </span>
              ))}
            </div>
            <span className="absolute -top-1 bottom-0 border-l border-dashed border-ink/60" style={{ left: `${release * 100}%` }} />
            <span className="absolute -top-1.5 ml-1.5 rounded-[3px] border border-rule bg-card px-1.5 font-mono text-[10.5px] leading-[16px] text-ink/80" style={{ left: `${release * 100}%` }}>
              v2.41.1 · 03:02
            </span>
          </div>
          <div className="mt-1.5 flex justify-between font-mono text-[10.5px] tabular-nums text-muted">
            {["00:00", "01:00", "02:00", "03:00", "04:00", "05:00", "06:00"].map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </div>

        {/* the other recordings, newest first */}
        <ol className="flex min-w-0 flex-col">
          {SESSIONS.map((s) => (
            <li key={s.at} className="flex h-[29px] items-center gap-2.5 border-b border-rule/70 px-3 text-[12px] last:border-b-0">
              <span className="w-9 shrink-0 font-mono text-[11px] tabular-nums text-muted">{s.at}</span>
              {/* the device as its marks: the system's, then the browser's, then what it was */}
              <span className="flex min-w-0 flex-1 items-center gap-1.5 text-ink/80">
                {OS[s.os]}
                {BROWSER[s.browser]}
                <span className="truncate pl-0.5 text-muted">{s.device}</span>
              </span>
              <span className="w-[64px] shrink-0 truncate text-[11px] text-muted">{s.place}</span>
              <span className="shrink-0 font-mono text-[11px] tabular-nums text-muted">{s.length}</span>
              <span className={`w-[96px] shrink-0 truncate text-right text-[11px] ${s.hot ? "font-medium text-red/80" : "text-muted"}`}>{s.signal}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
