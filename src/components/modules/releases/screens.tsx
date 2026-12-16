import { Eagle, Logo } from "@/components/logos";
import { PlayOnView } from "@/components/play-on-view";
import { Adoption, AppWindow, Icon, ReleaseTitle, StateWord, Tabs } from "./app";
import { COMMITS, ENDPOINTS, RELEASES, RELEASE_AT, SERVER_RATE, TILES } from "./data";

/**
 * Hero · The Releases list (apps/ui releases-list.tsx, Figma RL1): one row per update, newest
 * first, with its stage, health, share of traffic, error-free rate and speed. Only v2.41.1 is in
 * full ink: faulty, and errors up. The window is cut by the fold on short screens; the faulty
 * row is first, so it always shows.
 */
export function ReleasesList() {
  return (
    <div className="rl-hero-cut">
      <AppWindow crumbs={["Releases"]} range="Last 7 days">
        <div className="overflow-hidden">
          <table className="rl-table rl-list" aria-label="Releases of checkout-api in production">
            <thead>
              <tr>
                <th scope="col">Release</th>
                <th scope="col" className="rl-md">
                  Stage
                </th>
                <th scope="col">Health</th>
                <th scope="col" className="rl-md">
                  Adoption
                </th>
                <th scope="col" className="rl-num">
                  Error-free
                </th>
                <th scope="col" className="rl-num rl-sm">
                  p95
                </th>
                <th scope="col" className="rl-num rl-lg">
                  New issues
                </th>
                <th scope="col" className="rl-lg">
                  First seen
                </th>
              </tr>
            </thead>
            <tbody>
              {RELEASES.map((r) => {
                const bad = r.health === "faulty";
                return (
                  <tr key={r.version} className={bad ? "is-bad" : ""}>
                    <th scope="row">
                      <span className="rl-version">{r.version}</span>
                      <span className="rl-sha rl-sm">{r.sha}</span>
                    </th>
                    <td className="rl-md">
                      <StateWord kind={r.stage} />
                    </td>
                    <td>
                      <StateWord kind={r.health} />
                    </td>
                    <td className="rl-md">
                      <Adoption share={r.adoption} />
                    </td>
                    <td className="rl-num rl-mono rl-hot">{r.errorFree}</td>
                    <td className="rl-num rl-mono rl-sm">{r.p95}</td>
                    <td className="rl-num rl-mono rl-lg">{r.newIssues}</td>
                    <td className="rl-mono rl-soft rl-lg">{r.firstSeen}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </AppWindow>
    </div>
  );
}

/** 5xx rate chart top, in percent (rateTop in apps/ui lib/releases.ts rounds 4.2% up to 5%). */
const TOP = 5;
const N = SERVER_RATE.length;
const at = (i: number) => (i / N) * 100;

/**
 * S1 · A release against the one before it (apps/ui release-detail.tsx Overview, Figma RL2):
 * the title, what it is, five tiles with what each was in v2.41.0, then the 5xx rate per minute,
 * grey before the release arrived and red where it ran above v2.41.0's rate
 * (release-charts.tsx ServerRateChart). One thing in full colour: 4.2%, and the red bars behind it.
 *
 * Plays once in view: the bars grow left to right, the release flag drops in, then the 4.2% lands.
 */
export function CompareView() {
  return (
    <PlayOnView className="rl-compare">
      <AppWindow crumbs={["Releases", "v2.41.1"]} range="Since deploy">
        <div className="flex flex-col gap-[clamp(10px,1.8vh,16px)] px-4 py-[clamp(12px,2vh,18px)] sm:px-5">
          <div className="flex flex-col gap-1.5">
            <ReleaseTitle />
            <p className="flex flex-wrap gap-x-4 gap-y-0.5 text-[12px] text-muted">
              <span>checkout-api</span>
              <span>production</span>
              <span className="hidden sm:inline">commit a41c9e2</span>
              <span>deployed Dec 14, 03:02 by CI</span>
              <span className="hidden md:inline">5 commits by 4 authors</span>
              <span className="hidden sm:inline">previous release v2.41.0</span>
            </p>
          </div>

          <dl className="rl-tiles">
            {TILES.map((t) => (
              <div key={t.label} className={t.focus ? "rl-tile is-focus" : "rl-tile"}>
                <dt>{t.label}</dt>
                <dd>
                  <span className="rl-tile__value">{t.value}</span>
                  <span className="rl-tile__sub">{t.sub}</span>
                </dd>
              </div>
            ))}
          </dl>

          <figure className="rl-chart" aria-label="5xx rate per minute: about 0.1% before v2.41.1 reached production at 03:02, about 4% after">
            <figcaption className="flex items-baseline gap-2 text-[12.5px]">
              <span className="whitespace-nowrap font-medium">5xx rate</span>
              <span className="text-muted">
                per minute<span className="hidden sm:inline">, compared with v2.41.0 at 0.1%</span>
              </span>
            </figcaption>
            <div aria-hidden="true" className="relative ml-7 mt-5 h-[clamp(64px,11vh,150px)]">
              {[0, TOP].map((g) => (
                <span key={g} className="absolute inset-x-0 border-t border-rule/80" style={{ bottom: `${(g / TOP) * 100}%`, borderStyle: g ? "dashed" : "solid" }}>
                  <span className="absolute -left-2 -translate-x-full -translate-y-1/2 font-mono text-[10px] text-muted">{g}%</span>
                </span>
              ))}
              <div className="absolute inset-0 flex items-end gap-px">
                {SERVER_RATE.map((v, i) => (
                  <span
                    key={i}
                    className={`rl-bar ${i < RELEASE_AT ? "is-before" : v - 0.1 >= 0.5 ? "is-above" : "is-after"}`}
                    style={{ height: `${Math.max(1.5, (v / TOP) * 100)}%`, "--i": i } as React.CSSProperties}
                  />
                ))}
              </div>
              {/* the release's flag where it arrived */}
              <span className="rl-flag absolute inset-y-0 -top-5 border-l border-dashed border-ink/45" style={{ left: `${at(RELEASE_AT)}%` }}>
                <span className="absolute left-1.5 top-0 whitespace-nowrap font-mono text-[11px] font-medium leading-none text-ink/80">v2.41.1</span>
              </span>
            </div>
            <div aria-hidden="true" className="relative ml-7 mt-1.5 h-3.5 font-mono text-[10.5px] tabular-nums text-muted">
              {[
                [0, "02:40"],
                [RELEASE_AT, "03:02"],
                [N, "03:25"],
              ].map(([i, t]) => (
                <span key={t} className={`absolute ${i === 0 ? "" : i === N ? "-translate-x-full" : "-translate-x-1/2"}`} style={{ left: `${at(+i)}%` }}>
                  {t}
                </span>
              ))}
            </div>
          </figure>
        </div>
      </AppWindow>
    </PlayOnView>
  );
}

/**
 * S2 · The one release that hurt (apps/ui release-detail.tsx Endpoints tab and its faulty banner,
 * lib/releases.ts faultySentence): the bad-release check's sentence and its incident, then every
 * endpoint before and after, worst first. The focus is the checkout row: 0.2% to 14.1%.
 *
 * Plays once in view: the banner, then the rows one by one, then the checkout row lights up.
 */
export function HurtView() {
  return (
    <PlayOnView className="rl-hurt">
      <AppWindow crumbs={["Releases", "v2.41.1"]} range="Since deploy">
        <Tabs current="Endpoints" />
        <div className="flex flex-col gap-[clamp(10px,1.6vh,14px)] px-4 py-[clamp(12px,2vh,18px)] sm:px-5">
          <div className="rl-banner flex flex-wrap items-center gap-x-2.5 gap-y-2 rounded-[3px] border border-rule bg-paper px-3 py-2 text-[13px] text-ink/80">
            <Icon name="info" size={15} className="text-muted" />
            <p className="min-w-0 flex-1">
              5xx rose from 0.1% to 4.2% after v2.41.1
              <span className="hidden sm:inline">. Incident INC-2291 opened at 03:12.</span>
            </p>
            <span className="hidden rounded-[4px] border border-rule bg-card px-2.5 py-1 text-[12.5px] font-medium text-ink/80 sm:inline">Open incident</span>
          </div>
          <p className="text-[12px] text-muted">Compared with v2.41.0 over the same length of each release&rsquo;s traffic. Worst first.</p>
          <div className="overflow-hidden rounded-[3px] border border-rule">
            <table className="rl-table rl-endpoints" aria-label="Endpoints of v2.41.1 compared with v2.41.0">
              <thead>
                <tr>
                  <th scope="col">Endpoint</th>
                  <th scope="col" className="rl-num rl-lg">
                    Requests
                  </th>
                  <th scope="col" className="rl-num">
                    Error rate<span className="rl-sm">, before and after</span>
                  </th>
                  <th scope="col" className="rl-num rl-sm">
                    Change
                  </th>
                  <th scope="col" className="rl-num rl-md">
                    p95, before and after
                  </th>
                  <th scope="col" className="rl-num rl-lg">
                    Change
                  </th>
                </tr>
              </thead>
              <tbody>
                {ENDPOINTS.map((e, i) => (
                  <tr key={e.path} className={`rl-row ${e.worse ? "is-bad" : ""}`} style={{ "--i": i } as React.CSSProperties}>
                    <th scope="row" className="rl-mono">
                      <span className="rl-method">{e.method}</span>
                      {e.path}
                    </th>
                    <td className="rl-num rl-mono rl-lg">{e.requests}</td>
                    <td className="rl-num rl-mono">
                      <span className="rl-sm">
                        {e.err[0]} <span className="text-muted">to</span>{" "}
                      </span>
                      <span className="rl-hot">{e.err[1]}</span>
                    </td>
                    <td className="rl-num rl-mono rl-sm rl-hot">{e.errChange}</td>
                    <td className="rl-num rl-mono rl-md">
                      {e.p95[0]} <span className="text-muted">to</span> {e.p95[1]}
                    </td>
                    <td className="rl-num rl-mono rl-lg">{e.p95Change}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </AppWindow>
    </PlayOnView>
  );
}

/**
 * S3 · The change behind it (apps/ui release-detail.tsx Commits tab, commit-list.tsx,
 * lib/suspects.ts suspectCount): the commits CI sent with v2.41.1, the newest open to the files it
 * changed, and the one Issues name as their suspect. The focus is that row, #412 by dana.
 *
 * Plays once in view: the commits arrive, then "Suspect for 2 issues", then its files open.
 */
export function CommitsView() {
  return (
    <PlayOnView className="rl-commits">
      <AppWindow crumbs={["Releases", "v2.41.1"]} range="Since deploy">
        <Tabs current="Commits" />
        <div className="flex flex-col gap-3 px-4 py-[clamp(12px,2vh,18px)] sm:px-5">
          <p className="text-[12px] text-muted">5 commits from 7be20f1 (v2.41.0) to a41c9e2, sent by CI</p>
          <ul className="overflow-hidden rounded-[3px] border border-rule" aria-label="Commits in v2.41.1">
            {COMMITS.map((c, i) => (
              <li key={c.sha} className={`rl-row border-rule ${i ? "border-t" : ""} ${c.suspect ? "is-bad" : ""}`} style={{ "--i": i } as React.CSSProperties}>
                <div className="rl-commit">
                  <Icon name={c.changed ? "down" : "right"} size={12} className="text-muted" />
                  <span className="font-mono text-[12px] text-muted">{c.sha}</span>
                  <span className="rl-commit__msg truncate">{c.msg}</span>
                  <span className="rl-suspect">{c.suspect}</span>
                  <span className="rl-lg font-mono text-[12px] text-muted">
                    {c.files} {c.files === 1 ? "file" : "files"}
                  </span>
                  <span className="rl-sm text-[12px] text-muted">{c.author}</span>
                  <span className="rl-lg font-mono text-[12px] text-muted">{c.when}</span>
                </div>
                {c.changed && (
                  <ul className="rl-files" aria-label={`Files changed by ${c.sha}`}>
                    {c.changed.map(([k, f]) => (
                      <li key={f}>
                        <span title="modified">{k}</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      </AppWindow>
    </PlayOnView>
  );
}

/** The release step for a deploy workflow (releaseActionYaml in apps/ui lib/releases.ts). */
const YAML: [string, boolean?][] = [
  ["# .github/workflows/deploy.yml"],
  ["- uses: actions/checkout@v4"],
  ["  with:"],
  ["    fetch-depth: 0"],
  ["- uses: apilens/apilens/packages/action-release@main", true],
  ["  with:", true],
  ["    api-key: ${{ secrets.APILENS_API_KEY }}", true],
  ["    app-id: checkout-api", true],
  ["    environment: production", true],
];

/**
 * S4 · How a release gets to apiLens (apps/ui releases-list.tsx NoReleases, the SDK setup and
 * packages/action-release/README.md): on the left the one line on the server that names the
 * version, which is all a release needs; on the right, lighter, the optional deploy step that
 * adds its commits. The focus is the APILENS_RELEASE line.
 *
 * Plays once in view: the release line flows in, then the deploy step, then what each one gives.
 */
export function ReportView() {
  return (
    <PlayOnView className="rl-report grid grid-cols-[minmax(0,1fr)] items-start gap-5 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <figure className="marks flex flex-col rounded-[2px] border border-[color-mix(in_srgb,var(--ink)_30%,var(--rule))] bg-card shadow-[0_16px_40px_-24px_rgba(22,20,15,0.22)]">
        <figcaption className="flex items-center gap-2 border-b border-rule px-4 py-2.5 text-[13px]">
          <span className="flex gap-1">
            <Logo name="python" size={14} />
            <Logo name="node" size={14} />
            <Logo name="java" size={14} />
          </span>
          <span className="font-medium">Where your app runs</span>
          <span className="ml-auto font-mono text-[12px] text-muted">.env</span>
        </figcaption>
        <pre className="overflow-x-auto py-3 font-mono text-[13px] leading-[1.9]">
          <span className="block px-4 text-muted"># the version you deploy; every SDK reads it</span>
          <span className="rl-add block px-4 text-ink" style={{ "--i": 0 } as React.CSSProperties}>
            APILENS_RELEASE=2.41.1
          </span>
        </pre>
        <p className="px-4 text-[12px] text-muted">In CI the SDK also reads GITHUB_SHA, so this is often already done.</p>
        {/* what appears in apiLens a moment later: the new release's row, still on its first requests */}
        <div className="rl-out mt-3 flex flex-col gap-2 border-t border-rule px-4 pb-3 pt-2.5" style={{ "--i": 0 } as React.CSSProperties}>
          <p className="text-[13px] text-ink/80">In apiLens, with its first request</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 rounded-[3px] border border-rule px-3 py-2 text-[12.5px] text-ink/70">
            <span className="flex items-center gap-1.5">
              <Eagle size={14} />
              <span className="font-medium text-ink">v2.41.1</span>
            </span>
            <StateWord kind="low_adoption" />
            <Adoption share={3} />
            <span className="ml-auto font-mono text-[12px] text-muted">Dec 14, 03:02</span>
          </div>
        </div>
      </figure>

      <figure className="flex flex-col rounded-[2px] border border-rule bg-[color-mix(in_srgb,var(--card)_40%,var(--paper))]">
        <figcaption className="flex items-center gap-2 border-b border-rule px-4 py-2.5 text-[13px] text-ink/70">
          <Logo name="actions" size={14} />
          <span className="font-medium">Your deploy, if you want commits too</span>
        </figcaption>
        <pre className="flex-1 overflow-x-auto py-3 font-mono text-[12.5px] leading-[1.75] text-ink/55">
          {YAML.map(([l, add], i) => (
            <span key={i} className={`block px-4 ${add ? "rl-add rl-add--soft text-ink/75" : ""} ${i === 0 ? "text-muted" : ""}`} style={{ "--i": add ? i - 3 : 0 } as React.CSSProperties}>
              {l || " "}
            </span>
          ))}
        </pre>
        <p className="rl-out border-t border-rule px-4 py-2.5 text-[13px] text-ink/60" style={{ "--i": 1 } as React.CSSProperties}>
          Adds the commits, the files they changed and the exact deploy time.
        </p>
      </figure>
    </PlayOnView>
  );
}
