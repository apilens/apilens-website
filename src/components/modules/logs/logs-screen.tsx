import { AppFrame, ERROR, LevelTag, type Line, RECENT, Ranges, TRACE } from "./data";

/** The line just older than the newest ones, so the tall screen's list reaches the bottom. */
const OLDER: Line = { at: "03:11:59.402", level: "info", msg: "GET /api/products/p_1142 200 in 38 ms", logger: "http", req: "GET /api/products/{id}" };

/** Lines per minute over the last hour (02:13 to 03:12), by level. v2.41.1 went out at 03:02. */
const RELEASE_AT = 49;
const VOLUME = Array.from({ length: 60 }, (_, i) => {
  const info = 16 + ((i * 37) % 11) + (i % 7 === 3 ? 5 : 0);
  const after = i - RELEASE_AT;
  const warn = after >= 0 ? 3 + Math.min(after, 6) : i % 9 === 4 ? 1 : 0;
  const error = after >= 1 ? Math.min(2 + after * 2, 14) : 0;
  return { info, warn, error };
});
const VOLUME_MAX = Math.max(...VOLUME.map((v) => v.info + v.warn + v.error));

/** The volume strip over the list: the errors start the minute the release went out. */
function Volume() {
  return (
    <div className="border-b border-rule px-4 pb-1.5 pt-2">
      <div className="flex items-baseline gap-4 text-[11.5px] text-muted">
        <span className="text-ink">
          <span className="font-mono tabular-nums">1,284</span> lines
        </span>
        <span className="flex items-center gap-3">
          <LevelTag level="error" />
          <span className="-ml-2 font-mono tabular-nums text-ink/70">148</span>
          <LevelTag level="warn" />
          <span className="-ml-2 font-mono tabular-nums text-ink/70">96</span>
          <LevelTag level="info" />
          <span className="-ml-2 font-mono tabular-nums text-ink/70">1,040</span>
        </span>
        <span className="ml-auto font-mono text-[11px] tabular-nums">per minute</span>
      </div>
      <div className="relative mt-1.5 flex h-[44px] items-end gap-[2px]">
        {VOLUME.map((v, i) => {
          const sel = i === 59;
          return (
            <span key={i} className={`lg-vbar flex min-w-0 flex-1 flex-col justify-end ${sel ? "lg-vbar--sel" : ""}`} style={{ height: `${((v.info + v.warn + v.error) / VOLUME_MAX) * 70}%` }}>
              {v.error > 0 && <i className="lg-v-error" style={{ flexGrow: v.error }} />}
              {v.warn > 0 && <i className="lg-v-warn" style={{ flexGrow: v.warn }} />}
              <i className="lg-v-info" style={{ flexGrow: v.info }} />
            </span>
          );
        })}
        {/* the release, where the errors start */}
        <span className="lg-release pointer-events-none absolute bottom-0 top-[-2px]" style={{ left: `calc(${(RELEASE_AT / 60) * 100}% - 1px)` }}>
          <span className="absolute right-[5px] top-0 whitespace-nowrap rounded-[3px] border border-rule bg-card px-1 font-mono text-[10px] leading-[14px] text-ink/80">v2.41.1</span>
        </span>
      </div>
      <div className="mt-0.5 flex justify-between font-mono text-[10.5px] tabular-nums text-muted">
        <span>02:13</span>
        <span>02:30</span>
        <span>02:45</span>
        <span>03:00</span>
        <span>03:12</span>
      </div>
    </div>
  );
}

/**
 * Hero: the Logs page as it really looks (apps/ui components/logs/logs-view.tsx and
 * log-drawer.tsx). The newest logs on the left, one error line opened on the right (the search box sits in the
 * bar to save height), and the one thing to see: the request that line was written in, right there in the log.
 */
export function LogsScreen({ tall = false }: { tall?: boolean }) {
  const rows = tall ? [...RECENT, OLDER] : RECENT;
  const cell = tall ? "py-[5px]" : "py-[7px]";
  const list = (
    <table className="lg-hero-table hidden w-full table-fixed border-collapse text-left text-[12px] md:table">
      <thead>
        <tr className="border-b border-rule text-[11.5px] text-muted">
          <th className="w-[96px] py-1.5 pl-4 font-normal">Time</th>
          <th className="w-[64px] py-1.5 font-normal">Level</th>
          <th className="py-1.5 pr-4 font-normal">Message</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((l) => {
          const open = l === ERROR;
          return (
            <tr key={l.at} className={`border-b border-rule/60 ${open ? "lg-row-open bg-red-bg/70" : ""}`}>
              <td className={`${cell} pl-4 font-mono text-[11px] tabular-nums text-muted`}>{l.at.slice(0, 8)}</td>
              <td className={cell}>
                <LevelTag level={l.level} />
              </td>
              <td className={`truncate ${cell} pr-4 font-mono text-[11.5px] ${open ? "text-ink" : "text-ink/60"}`}>{l.msg}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
  return (
    <AppFrame
      className={tall ? "lg-hero lg-hero--tall" : "lg-hero"}
      title={
        <>
          <span className="font-semibold">Logs</span>
          <span className="flex gap-3">
            <span className="border-b-2 border-ink pb-[3px] pt-[5px]">Logs</span>
            <span className="pb-[3px] pt-[5px] text-muted">Patterns</span>
          </span>
        </>
      }
      right={
        <>
          {/* the search, as the page has it: text in a message or attribute */}
          <span className="hidden w-[220px] truncate rounded-[4px] border border-rule bg-card px-2.5 py-[2px] text-muted/80 lg:inline">Text in a message or attribute</span>
          <span className="hidden items-center gap-1.5 lg:flex">
            <i aria-hidden="true" className="block h-[14px] w-[24px] rounded-full bg-rule p-[2px]">
              <i className="block h-[10px] w-[10px] rounded-full bg-card" />
            </i>
            Live
          </span>
          <span className="hidden rounded-[4px] border border-rule bg-card px-2 py-[2px] text-ink sm:inline">production</span>
          <Ranges />
        </>
      }
    >
      <div className="relative grid md:grid-cols-[minmax(0,1fr)_minmax(0,0.92fr)]">
        {/* the list, newest first (tall: under the volume of the last hour) */}
        {tall ? (
          <div className="hidden min-w-0 md:block">
            <Volume />
            {list}
          </div>
        ) : (
          list
        )}

        {/* one log, opened: the drawer the request drawer shares */}
        <div className="lg-hero-drawer relative border-rule bg-card md:border-l md:shadow-[-18px_0_30px_-26px_rgba(22,20,15,0.35)]">
          <div className="flex items-center gap-3 border-b border-rule px-4 py-2">
            <LevelTag level="error" />
            <span className="font-mono text-[11px] tabular-nums text-muted">Dec 16, {ERROR.at}</span>
            <span className="ml-auto hidden gap-1.5 text-[11px] text-muted lg:flex">
              <span className="rounded-[4px] border border-rule px-2 py-[2px]">Copy link</span>
              <span className="rounded-[4px] border border-rule px-2 py-[2px]">Close</span>
            </span>
          </div>
          <div className="flex gap-5 border-b border-rule px-4 text-[12px]">
            <span className="-mb-px border-b-2 border-ink py-1.5">Log</span>
            <span className="flex items-center gap-1.5 py-1.5 text-muted">
              Request <span className="rounded-[3px] bg-paper-2 px-1 font-mono text-[10.5px]">503</span>
            </span>
            <span className="py-1.5 text-muted">Trace</span>
          </div>
          <div className="px-4 pb-4 pt-2.5">
            <p className="font-mono text-[12.5px] font-medium leading-[1.5] text-ink">{ERROR.msg}</p>
            <dl className="mt-2 grid grid-cols-[max-content_minmax(0,1fr)] items-center gap-x-4 gap-y-1 text-[12px]">
              <dt className="text-muted">Logger</dt>
              <dd className="font-mono text-[11.5px] text-ink/70">{ERROR.logger}</dd>
              {/* the focal point: the request this line was written in */}
              <dt className="lg-hero-req-k text-ink">Request</dt>
              <dd className="lg-hero-req -mx-1.5 flex min-w-0 justify-self-start items-center gap-2 rounded-[3px] px-1.5 py-[2px] font-mono text-[11.5px] text-ink">
                <span className="truncate">{ERROR.req}</span>
              </dd>
              <dt className="text-muted">Consumer</dt>
              <dd className="font-mono text-[11.5px] text-ink/70">cus_4821</dd>
              <dt className="text-muted">Release</dt>
              <dd className="font-mono text-[11.5px] text-ink/70">v2.41.1</dd>
              <dt className="text-muted">Code</dt>
              <dd className="truncate font-mono text-[11.5px] text-ink/70">payments/charge.py:88 in capture</dd>
            </dl>
            {!tall && (
              <>
                <p className="mt-3 text-[11.5px] text-muted">Attributes</p>
                <p className="mt-1 grid grid-cols-[max-content_minmax(0,1fr)] gap-x-4 font-mono text-[11.5px] text-ink/70">
                  <span className="text-muted">cart_id</span>
                  <span>c_8812</span>
                  <span className="text-muted">attempt</span>
                  <span>3</span>
                </p>
              </>
            )}
            {tall && (
              <>
                <p className="mt-3 flex items-baseline text-[11.5px] text-muted">
                  Lines in this request
                  <span className="ml-auto font-mono text-[10.5px] tabular-nums">6 lines, 5.36 s</span>
                </p>
                <ol className="mt-1 border-t border-rule/70">
                  {TRACE.map((l) => (
                    <li key={l.at} className={`grid grid-cols-[86px_52px_minmax(0,1fr)] items-center border-b border-rule/50 py-[3px] ${l === ERROR ? "text-ink" : "text-ink/60"}`}>
                      <span className="font-mono text-[10.5px] tabular-nums text-muted">{l.at}</span>
                      <LevelTag level={l.level} />
                      <span className="truncate font-mono text-[11px]">{l.msg}</span>
                    </li>
                  ))}
                </ol>
              </>
            )}
          </div>
        </div>
      </div>
    </AppFrame>
  );
}
