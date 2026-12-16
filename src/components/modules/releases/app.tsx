import { Eagle } from "@/components/logos";
import { HEALTH, STAGE, type Health, type Stage } from "./data";

/**
 * Small pieces of the real Releases screens (apps/ui components/releases: toolbar.tsx,
 * release-tabs.tsx), so every apiLens screen on this page reads the same: the window with its
 * bar of crumbs and menus, the state words, the adoption track and the release tabs.
 */

/** Lucide icons (ISC), 24 px grid. */
const ICON = {
  box: ["M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z", "m3.3 7 8.7 5 8.7-5", "M12 22V12"],
  clock: ["M12 6v6l4 2", "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z"],
  down: ["m6 9 6 6 6-6"],
  right: ["m9 18 6-6-6-6"],
  info: ["M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z", "M12 16v-4", "M12 8h.01"],
} as const;

export function Icon({ name, size = 13, className }: { name: keyof typeof ICON; size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`shrink-0 ${className ?? ""}`}>
      {ICON[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

/** A toolbar menu button: icon, its words, a caret. */
function Menu({ icon, children, className = "" }: { icon: "box" | "clock"; children: React.ReactNode; className?: string }) {
  return (
    <span className={`items-center gap-1.5 rounded-[4px] border border-rule bg-card px-2 py-[3px] text-[12px] text-ink/75 ${className}`}>
      <Icon name={icon} size={12} className="text-muted" />
      {children}
      <Icon name="down" size={11} className="text-muted" />
    </span>
  );
}

/**
 * The apiLens window: the Releases bar (crumbs, then the scope and time menus) over the screen.
 * `range` is the time menu's words: "Last 7 days" on the list, "Since deploy" on a release.
 */
export function AppWindow({ crumbs, range, className = "", children }: { crumbs: string[]; range: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={`overflow-hidden rounded-[4px] border border-[#cfcabf] bg-card shadow-[0_30px_60px_-34px_rgba(22,20,15,0.45),0_1px_2px_rgba(22,20,15,0.06)] ${className}`}>
      <div className="flex items-center gap-2 border-b border-rule bg-paper px-4 py-2">
        <Eagle size={18} />
        <p className="flex min-w-0 items-center gap-1.5 text-[13px]">
          {crumbs.map((c, i) => (
            <span key={c} className="flex items-center gap-1.5">
              {i > 0 && <Icon name="right" size={12} className="text-muted" />}
              <span className={i === crumbs.length - 1 ? "font-medium text-ink" : "text-muted"}>{c}</span>
            </span>
          ))}
        </p>
        <span className="ml-auto flex items-center gap-2">
          <Menu icon="box" className="hidden sm:inline-flex">
            checkout-api
            <span aria-hidden="true" className="h-3 w-px bg-rule" />
            production
          </Menu>
          <Menu icon="clock" className="inline-flex">
            {range}
          </Menu>
        </span>
      </div>
      {children}
    </div>
  );
}

/** Health or stage as the app shows it: a 6 px dot and a word; faulty in red, watch hollow. */
export function StateWord({ kind }: { kind: Health | Stage }) {
  const text = kind in HEALTH ? HEALTH[kind as Health] : STAGE[kind as Stage];
  return <span className={`rl-state rl-state--${kind}`}>{text}</span>;
}

/** Adoption: the release's share of the app's requests, as a 64 px track and a number. */
export function Adoption({ share }: { share: number }) {
  return (
    <span className="rl-adopt">
      <span className="rl-adopt__track" aria-hidden="true">
        <span style={{ width: `${share}%` }} />
      </span>
      <span className="rl-adopt__pct">{share}%</span>
    </span>
  );
}

const TABS: [string, number | null][] = [
  ["Overview", null],
  ["Endpoints", 14],
  ["Issues", 2],
  ["Commits", 5],
  ["Deploys", 1],
];

/** A release's tabs, with the counts the app puts beside them. */
export function Tabs({ current }: { current: string }) {
  return (
    <div className="flex gap-5 overflow-hidden border-b border-rule px-4 text-[12.5px] sm:px-5">
      {TABS.map(([t, n]) => (
        <span key={t} className={`-mb-px flex shrink-0 items-baseline gap-1.5 border-b py-2 ${t === current ? "border-ink font-medium text-ink" : "border-transparent text-muted"}`}>
          {t}
          {n !== null && <span className="font-mono text-[11px] text-muted">{n}</span>}
        </span>
      ))}
    </div>
  );
}

/** A release's title: the version, its health and stage in production. */
export function ReleaseTitle() {
  return (
    <div className="flex items-center gap-3">
      <h3 className="text-[18px] font-semibold tracking-[-0.01em]">v2.41.1</h3>
      <StateWord kind="faulty" />
      <StateWord kind="adopted" />
    </div>
  );
}
