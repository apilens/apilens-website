import { AppFrame, ERROR, LevelTag, RECENT, Ranges } from "./data";

/**
 * Hero: the Logs page as it really looks (apps/ui components/logs/logs-view.tsx and
 * log-drawer.tsx). The newest logs on the left, one error line opened on the right (the search box sits in the
 * bar to save height), and the one thing to see: the request that line was written in, right there in the log.
 */
export function LogsScreen() {
  return (
    <AppFrame
      className="lg-hero"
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
        {/* the list, newest first */}
        <table className="lg-hero-table hidden w-full table-fixed border-collapse text-left text-[12px] md:table">
          <thead>
            <tr className="border-b border-rule text-[11.5px] text-muted">
              <th className="w-[96px] py-1.5 pl-4 font-normal">Time</th>
              <th className="w-[64px] py-1.5 font-normal">Level</th>
              <th className="py-1.5 pr-4 font-normal">Message</th>
            </tr>
          </thead>
          <tbody>
            {RECENT.map((l) => {
              const open = l === ERROR;
              return (
                <tr key={l.at} className={`border-b border-rule/60 ${open ? "lg-row-open bg-red-bg/70" : ""}`}>
                  <td className="py-[7px] pl-4 font-mono text-[11px] tabular-nums text-muted">{l.at.slice(0, 8)}</td>
                  <td className="py-[7px]">
                    <LevelTag level={l.level} />
                  </td>
                  <td className={`truncate py-[7px] pr-4 font-mono text-[11.5px] ${open ? "text-ink" : "text-ink/60"}`}>{l.msg}</td>
                </tr>
              );
            })}
          </tbody>
        </table>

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
            <p className="mt-3 text-[11.5px] text-muted">Attributes</p>
            <p className="mt-1 grid grid-cols-[max-content_minmax(0,1fr)] gap-x-4 font-mono text-[11.5px] text-ink/70">
              <span className="text-muted">cart_id</span>
              <span>c_8812</span>
              <span className="text-muted">attempt</span>
              <span>3</span>
            </p>
          </div>
        </div>
      </div>
    </AppFrame>
  );
}
