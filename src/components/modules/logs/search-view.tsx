import { PlayOnView } from "@/components/play-on-view";
import { AppFrame, ERROR, LevelTag, type Line, Ranges, TRACE } from "./data";

/**
 * Search: the Logs page searched for a cart id someone pasted from a support ticket
 * (apps/ui components/logs/logs-view.tsx search form, log-histogram.tsx count and bars, the
 * marked matches and an attribute added as a column). One thing to read: 6 of 48,210 logs match.
 *
 * Plays once in view (logs.css, `.lg-search`): the id types in, the bars rise, the count lands,
 * the matching lines arrive one by one and their match lights up. Resting styles are the end.
 */

const TERM = "c_8812";
/** The matches, newest first. The error matches by its cart_id attribute, not its message. */
const ROWS: Line[] = [...TRACE].reverse();

/** Logs per minute over the hour: none match until the last two minutes. */
const BARS = Array.from({ length: 60 }, (_, i) => (i === 58 ? 2 : i === 59 ? 4 : 0));

/** `text` with the search term marked, as the page marks it. */
function Marked({ text }: { text: string }) {
  const at = text.indexOf(TERM);
  if (at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <mark className="lg-mark">{TERM}</mark>
      {text.slice(at + TERM.length)}
    </>
  );
}

export function SearchView() {
  return (
    <PlayOnView className="lg-search marks">
      <AppFrame
        title={
          <>
            <span className="font-semibold">Logs</span>
            <span className="hidden text-muted sm:inline">Views</span>
          </>
        }
        right={
          <>
            <span className="hidden rounded-[4px] border border-rule bg-card px-2 py-[2px] text-ink sm:inline">production</span>
            <Ranges />
          </>
        }
      >
        <div className="flex items-end gap-3 border-b border-rule px-4 py-3 text-[11.5px] text-muted sm:px-5">
          <span className="flex min-w-0 flex-1 flex-col gap-1 sm:max-w-[420px]">
            Search
            <span className="flex items-center rounded-[4px] border border-ink/50 bg-card px-2.5 py-[6px] font-mono text-[13px] text-ink">
              {TERM.split("").map((c, i) => (
                <span key={i} className="lg-type" style={{ "--i": i } as React.CSSProperties}>
                  {c}
                </span>
              ))}
              <i aria-hidden="true" className="lg-caret ml-px inline-block h-[15px] w-px bg-ink" />
            </span>
          </span>
          <span className="hidden flex-col gap-1 sm:flex">
            Level
            <span className="rounded-[4px] border border-rule bg-card px-2.5 py-[6px] text-[12.5px] text-ink">All</span>
          </span>
          <span className="rounded-[4px] border border-rule bg-paper px-3 py-[6px] text-[12.5px] text-ink">Search</span>
        </div>

        {/* how many matched, of how many the hour holds, over when they happened */}
        <figure className="border-b border-rule px-4 pb-2 pt-3 sm:px-5">
          <figcaption className="lg-count text-[12.5px] text-muted">
            <strong className="text-[15px] font-semibold text-ink">6</strong> of 48,210 logs match
          </figcaption>
          <div aria-hidden="true" className="mt-2 flex h-[clamp(24px,4vh,40px)] items-end gap-[2px]">
            {BARS.map((n, i) => (
              <span key={i} className="flex h-full flex-1 items-end">
                {n ? <span className="lg-bar block w-full rounded-t-[1px] bg-ink/70" style={{ height: `${(n / 4) * 100}%`, "--i": i - 58 } as React.CSSProperties} /> : <span className="block h-px w-full bg-rule" />}
              </span>
            ))}
          </div>
          <p aria-hidden="true" className="mt-1 flex justify-between font-mono text-[10.5px] text-muted">
            <span>02:13</span>
            <span>03:13</span>
          </p>
        </figure>

        <table className="w-full table-fixed border-collapse text-left text-[12px]">
          <thead>
            <tr className="border-b border-rule text-[11.5px] text-muted">
              <th className="hidden w-[100px] py-1.5 pl-5 font-normal sm:table-cell">Time</th>
              <th className="w-[70px] py-1.5 pl-4 font-normal sm:pl-0">Level</th>
              <th className="py-1.5 font-normal">Message</th>
              <th className="hidden w-[84px] py-1.5 font-normal md:table-cell">cart_id</th>
              <th className="hidden w-[150px] py-1.5 pr-5 font-normal lg:table-cell">Request</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((l, i) => (
              <tr key={l.at} className={`lg-hit border-b border-rule/60 last:border-0 ${l === ERROR ? "bg-red-bg/60" : ""}`} style={{ "--i": i } as React.CSSProperties}>
                <td className="hidden py-[clamp(4px,0.85vh,8px)] pl-5 font-mono text-[11px] tabular-nums text-muted sm:table-cell">{l.at.slice(0, 8)}</td>
                <td className="pl-4 sm:pl-0">
                  <LevelTag level={l.level} />
                </td>
                <td className="truncate pr-3 font-mono text-[11.5px] text-ink/70">
                  <Marked text={l.msg} />
                </td>
                <td className="hidden font-mono text-[11px] text-ink/60 md:table-cell">{TERM}</td>
                <td className="hidden truncate pr-5 font-mono text-[11px] text-muted lg:table-cell">{l.req}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </AppFrame>
    </PlayOnView>
  );
}
