import { Eagle, Logo, type LogoName } from "@/components/logos";
import { PlayOnView } from "@/components/play-on-view";

/**
 * Section one: the failed call in both places. Left, the replay's Network tab (apps/ui
 * replay-view.tsx, NetworkPanel): the call the click sent, opened to what went out and what came
 * back, the card token already redacted by the browser SDK. Right, the same request on the server
 * (its trace, reached through the call's Trace link): each step it took, and the one that failed.
 *
 * Plays once in view (`.rc-view` in real-users.css): the call opens → the server's steps draw one
 * at a time → the payment step turns red → the error line arrives. Resting styles are the end state.
 */

const REQ = `{
  "cart_id": "c_8f21",
  "total": 237.00,
  "card_token": "[redacted]"
}`;
const RES = `{
  "error": "payment_unavailable",
  "message": "Card was not charged"
}`;

type Step = { name: string; logo?: LogoName; from: number; to: number; depth: number; bad?: boolean };
/** The request on the server, in ms from its start. */
const STEPS: Step[] = [
  { name: "POST /api/checkout", from: 0, to: 142, depth: 0 },
  { name: "SELECT carts", logo: "postgres", from: 3, to: 11, depth: 1 },
  { name: "UPDATE stock", logo: "postgres", from: 12, to: 27, depth: 1 },
  { name: "POST api.stripe.com", logo: "stripe", from: 30, to: 138, depth: 1, bad: true },
];
const SPAN = 150;

export function CallBehind() {
  return (
    <PlayOnView className="rc-view grid grid-cols-1 items-start gap-x-8 gap-y-6 lg:grid-cols-2">
      {/* in the browser: the replay's Network tab */}
      <figure className="flex min-w-0 flex-col gap-2.5">
        <figcaption className="text-[14px] text-muted">In the browser, from the replay</figcaption>
        <div className="marks rounded-[4px] border border-rule bg-card text-[12.5px]">
          <div className="flex gap-5 border-b border-rule px-4 pt-2.5 text-[12.5px] text-muted">
            {[
              ["Timeline", 7],
              ["Clicks", 2],
              ["Console", 1],
              ["Network", 2],
            ].map(([l, n]) => (
              <span key={l} className={`-mb-px pb-2 ${l === "Network" ? "border-b-[1.5px] border-ink text-ink" : ""}`}>
                {l} <span className="text-[11px] text-muted">{n}</span>
              </span>
            ))}
          </div>
          <Call at="0:06" status={200} title="GET /api/cart" ms={38} />
          <Call at="0:21" status={503} title="POST /api/checkout" ms={142} open />
          <div className="rc-detail grid">
            <div className="min-h-0 overflow-hidden">
              <div className="grid grid-cols-1 gap-4 border-t border-rule/70 bg-paper/60 px-4 py-3 sm:grid-cols-2">
                <Part title="Request" body={REQ} />
                <Part title="Response" body={RES} hot />
              </div>
            </div>
          </div>
        </div>
      </figure>

      {/* on the server: the same request, step by step */}
      <figure className="flex min-w-0 flex-col gap-2.5">
        <figcaption className="text-[14px] text-muted">On your server, one click on Trace away</figcaption>
        <div className="marks rounded-[4px] border border-rule bg-card text-[12.5px]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-rule px-4 py-2.5">
            <Eagle size={16} />
            <span className="font-mono text-[12px] font-medium">POST /api/checkout</span>
            <span className="font-mono text-[12px] font-medium text-red">503</span>
            <span className="font-mono text-[12px] text-muted">142 ms</span>
            <span className="ml-auto font-mono text-[11px] text-muted">trace 4bf92f35</span>
          </div>

          {/* the time axis */}
          <div className="relative ml-[50%] mr-4 h-7 sm:ml-[42%] border-b border-rule/70">
            {[0, 50, 100, 150].map((t) => (
              <span key={t} className={`absolute bottom-1.5 whitespace-nowrap font-mono text-[10px] text-muted ${t === SPAN ? "-translate-x-full" : t ? "-translate-x-1/2" : ""}`} style={{ left: `${(t / SPAN) * 100}%` }}>
                {t} ms
              </span>
            ))}
          </div>

          <ol className="py-1.5">
            {STEPS.map((s, i) => (
              <li key={s.name} className={`flex items-center py-[7px] ${s.bad ? "rc-bad" : ""}`}>
                <span className="flex w-[50%] min-w-0 items-center gap-2 pl-4 pr-3 sm:w-[42%]" style={{ paddingLeft: 16 + s.depth * 16 }}>
                  {s.logo && <Logo name={s.logo} size={13} />}
                  <span className={`truncate font-mono text-[11.5px] ${s.bad ? "font-medium text-ink" : "text-ink/70"}`}>{s.name}</span>
                </span>
                <span className="relative mr-4 h-3 flex-1">
                  <span
                    className={`rc-bar absolute inset-y-0 rounded-[2px] ${s.bad ? "bg-red" : i ? "bg-ink/25" : "bg-ink/15"}`}
                    style={{ left: `${(s.from / SPAN) * 100}%`, width: `${((s.to - s.from) / SPAN) * 100}%`, "--i": i } as React.CSSProperties}
                  />
                </span>
                <span className={`w-14 shrink-0 pr-4 text-right font-mono text-[11px] tabular-nums ${s.bad ? "rc-code text-red" : "text-muted"}`}>{s.bad ? "503" : `${s.to - s.from} ms`}</span>
              </li>
            ))}
          </ol>

          {/* what the code wrote while it ran */}
          <p className="rc-log flex items-baseline gap-3 border-t border-rule/70 px-4 py-2.5">
            <span className="font-mono text-[11px] font-medium text-red">ERROR</span>
            <span className="text-ink/75">Stripe answered 503 in 108 ms, the order was not placed</span>
          </p>
        </div>
      </figure>
    </PlayOnView>
  );
}

/** One call in the Network tab: when, its status, what and where, and the links the real row has. */
function Call({ at, status, title, ms, open }: { at: string; status: number; title: string; ms: number; open?: boolean }) {
  const bad = status >= 400;
  return (
    <div className={`flex items-center gap-3 border-t border-rule/70 px-4 py-2 first-of-type:border-t-0 ${bad ? "bg-red-bg" : ""}`}>
      <span className="w-7 shrink-0 font-mono text-[11px] tabular-nums text-muted">{at}</span>
      <span className={`w-7 shrink-0 font-mono text-[12px] font-medium tabular-nums ${bad ? "text-red" : "text-muted"}`}>{status}</span>
      <span className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-2">
        <span className={`font-mono text-[12px] ${bad ? "font-medium text-ink" : "text-ink/70"}`}>{title}</span>
        <span className="hidden text-[11.5px] text-muted sm:inline">shop.northwind.dev, {ms} ms</span>
      </span>
      <span className="shrink-0 rounded-[3px] border border-rule bg-card px-2 py-0.5 text-[11.5px] text-ink/70">{open ? "Hide" : "Details"}</span>
      <span className={`shrink-0 text-[11.5px] ${bad ? "text-ink underline decoration-ink/40 underline-offset-2" : "text-muted"}`}>Trace</span>
    </div>
  );
}

/** What the call carried one way: its headers and its body, as the recording kept them. */
function Part({ title, body, hot }: { title: string; body: string; hot?: boolean }) {
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <p className="text-[12px] font-medium text-muted">{title}</p>
      <p className="font-mono text-[11px] text-muted">
        content-type <span className="text-ink/70">application/json</span>
      </p>
      <pre className={`overflow-x-auto whitespace-pre font-mono text-[11px] leading-[1.55] ${hot ? "text-ink" : "text-ink/65"}`}>{body}</pre>
    </div>
  );
}
