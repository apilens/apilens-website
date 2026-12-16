import { Eagle, Logo } from "@/components/logos";
import { PlayOnView } from "@/components/play-on-view";

/**
 * Section three: privacy, shown as the same payment form twice. Left, what the shopper typed on
 * their phone; right, what the replay keeps: every value turned into asterisks of the same length
 * in the browser (`maskAllInputs`, on by default, ADR 0020), so it never reaches apiLens. Here the
 * app has turned page text back on (`maskAllText: false`), which the code line under it says.
 *
 * Plays once in view (`.pt-view` in real-users.css): each field is typed on the left while its
 * asterisks arrive on the right, one field at a time. Resting styles are the end state.
 */

type Field = { label: string; value: string; wide?: boolean; hot?: boolean };
const FIELDS: Field[] = [
  { label: "Email", value: "sam.rivera@example.com", wide: true },
  { label: "Card number", value: "4242 4242 4242 4242", wide: true, hot: true },
  { label: "Expiry", value: "08/28" },
  { label: "CVC", value: "314" },
];

/** When each field is typed, in seconds from the start of the play. */
const AT = [0.2, 0.75, 1.55, 1.85];
const LONG = [0.45, 0.7, 0.25, 0.2];

export function PrivateTyping() {
  return (
    <PlayOnView className="pt-view mx-auto grid w-full max-w-[1000px] grid-cols-1 items-start gap-x-10 gap-y-8 md:grid-cols-2">
      <Pane title="On the shopper's phone" logo={<Logo name="safari" size={15} />} masked={false} />
      <div className="flex flex-col gap-3">
        <Pane title="In your replay" logo={<Eagle size={16} />} masked />
        <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1 px-1 text-[13px] text-muted">
          <code className="font-mono text-[12px] text-ink/70">replay({"{ maskAllText: false }"})</code>
          <span>shows page text, typing stays hidden</span>
        </p>
      </div>
    </PlayOnView>
  );
}

/** One copy of the payment form: as typed, or as the recording keeps it. */
function Pane({ title, logo, masked }: { title: string; logo: React.ReactNode; masked: boolean }) {
  return (
    <figure className={`marks flex flex-col rounded-[4px] border bg-card ${masked ? "border-ink/30 shadow-[0_16px_40px_-24px_rgba(22,20,15,0.3)]" : "border-rule"}`}>
      <figcaption className="flex items-center gap-2 border-b border-rule px-4 py-2.5 text-[13px]">
        {logo}
        <span className={masked ? "font-medium" : "text-ink/75"}>{title}</span>
      </figcaption>
      <div className="flex flex-col gap-[clamp(10px,1.8vh,16px)] px-5 pb-5 pt-4">
        <p className="flex items-baseline justify-between text-[14px]">
          <span className="font-medium text-ink/80">Pay Northwind</span>
          <span className="tabular-nums text-ink/70">$237.00</span>
        </p>
        <div className="grid grid-cols-2 gap-x-3 gap-y-[clamp(8px,1.5vh,14px)]">
          {FIELDS.map((f, i) => (
            <label key={f.label} className={`flex flex-col gap-1 ${f.wide ? "col-span-2" : ""}`}>
              <span className="text-[12px] text-muted">{f.label}</span>
              <span className={`flex h-9 items-center rounded-[3px] border bg-white px-3 ${masked && f.hot ? "border-ink/40" : "border-[#dcd8cf]"}`}>
                <span
                  className={`pt-type whitespace-pre ${masked ? "font-mono tracking-[0.06em]" : "text-[14px]"} ${masked ? (f.hot ? "text-[15px] text-ink" : "text-[14px] text-ink/50") : "text-ink/75"}`}
                  style={{ "--at": `${AT[i]}s`, "--long": `${LONG[i]}s`, "--n": f.value.length } as React.CSSProperties}
                >
                  {masked ? "*".repeat(f.value.length) : f.value}
                </span>
              </span>
            </label>
          ))}
        </div>
        <span className="rounded-[3px] bg-ink py-2 text-center text-[13.5px] font-medium text-paper">Pay $237.00</span>
      </div>
    </figure>
  );
}
