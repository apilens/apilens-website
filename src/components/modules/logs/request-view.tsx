import { PlayOnView } from "@/components/play-on-view";
import { AppFrame, ERROR, LevelTag, TRACE } from "./data";

/**
 * Next to its request: the opened error line on its Request tab, showing the call it was written
 * in with what the customer sent and what the app answered (apps/ui components/logs/log-drawer.tsx
 * RequestTab, which reads the request's own record), and beside it the Trace tab: every line that
 * same request wrote, in order, ending on the error. The request body is the one thing in full ink.
 *
 * Plays once in view (logs.css, `.lg-request`): the request opens, then the request's lines
 * arrive one by one and the error lands last. Resting styles are the end.
 */

const SENT: [string, string][] = [
  ['"cart_id"', '"c_8812"'],
  ['"items"', "2"],
  ['"total"', "129.00"],
  ['"currency"', '"USD"'],
  ['"coupon"', '"WINTER10"'],
];

/** A JSON body, one key per line, as the request panel prints it. */
function Body({ rows, strong }: { rows: [string, string][]; strong?: boolean }) {
  return (
    <pre className={`overflow-hidden rounded-[3px] border border-rule bg-paper px-3 py-2 font-mono text-[11.5px] leading-[1.7] ${strong ? "text-ink" : "text-ink/60"}`}>
      {"{\n"}
      {rows.map(([k, v], i) => (
        <span key={k}>
          {"  "}
          <span className={strong ? "text-[#0550ae]" : ""}>{k}</span>: {v}
          {i < rows.length - 1 ? ",\n" : "\n"}
        </span>
      ))}
      {"}"}
    </pre>
  );
}

export function RequestView() {
  return (
    <PlayOnView className="lg-request grid items-start gap-[clamp(16px,2.4vw,28px)] lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
      {/* the error, opened on its Request tab */}
      <AppFrame
        title={
          <>
            <LevelTag level="error" />
            <span className="truncate font-mono text-[11px] text-muted">{ERROR.msg}</span>
          </>
        }
      >
        <div className="flex gap-5 border-b border-rule px-4 text-[12px]">
          <span className="py-1.5 text-muted">Log</span>
          <span className="-mb-px flex items-center gap-1.5 border-b-2 border-ink py-1.5">
            Request <span className="rounded-[3px] bg-paper-2 px-1 font-mono text-[10.5px]">503</span>
          </span>
          <span className="py-1.5 text-muted">Trace</span>
        </div>
        <div className="lg-req-body px-4 pb-4 pt-3">
          <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[12.5px]">
            <span className="font-mono text-[14px] font-medium">{ERROR.req}</span>
            <span className="font-mono text-red">503</span>
            <span className="font-mono text-muted">5.1 s</span>
            <span className="text-muted">
              from <span className="font-mono text-ink/70">cus_4821</span>
            </span>
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
            <div className="min-w-0">
              <p className="mb-1.5 text-[11.5px] text-ink">Request body</p>
              <Body rows={SENT} strong />
            </div>
            <div className="min-w-0">
              <p className="mb-1.5 text-[11.5px] text-muted">Response body</p>
              <Body rows={[['"error"', '"payment unavailable"'], ['"retry"', "true"]]} />
            </div>
          </div>
        </div>
      </AppFrame>

      {/* every line that same request wrote, oldest first */}
      <AppFrame
        title={
          <span className="flex gap-5">
            <span className="text-muted">Log</span>
            <span className="text-muted">Request</span>
            <span className="border-b-2 border-ink">Trace</span>
          </span>
        }
      >
        <p className="flex flex-wrap gap-x-4 px-4 pb-1 pt-3 text-[12px] text-muted">
          <span>
            <strong className="font-semibold text-ink/80">6</strong> logs
          </span>
          <span className="text-red">
            <strong className="font-semibold">1</strong> at error or above
          </span>
        </p>
        <ol className="px-2 pb-3">
          {TRACE.map((l, i) => (
            <li
              key={l.at}
              className={`lg-step grid grid-cols-[58px_52px_minmax(0,1fr)] items-baseline gap-2 rounded-[3px] px-2 py-[5px] ${l === ERROR ? "lg-here bg-red-bg/70" : ""}`}
              style={{ "--i": i } as React.CSSProperties}
            >
              <span className="font-mono text-[10.5px] tabular-nums text-muted">{l.at.slice(0, 8)}</span>
              <LevelTag level={l.level} />
              <span className={`truncate font-mono text-[11.5px] ${l === ERROR ? "text-ink" : "text-ink/60"}`}>{l.msg}</span>
            </li>
          ))}
        </ol>
      </AppFrame>
    </PlayOnView>
  );
}
