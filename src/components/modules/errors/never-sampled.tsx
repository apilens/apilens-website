import { Logo } from "@/components/logos";
import { PlayOnView } from "@/components/play-on-view";

/**
 * Section 3: errors are never sampled (SDK `sample_rate`, docs sdk-reference/exceptions.mdx).
 * A few minutes of shop-api traffic, one square per request, with full details kept for 10% of
 * normal requests. Every request that crashed is kept, whatever the rate. Normal requests that
 * were not kept still count in the charts, so they show as outlines, not gaps.
 *
 * Plays once in view: the requests fill in, the normal ones not kept step back to outlines, and
 * the crashes stay. "12 of 12" is the one thing in full ink.
 */

const N = 240;
/** Where the crashes fall: a scatter, a little busier later on. */
const CRASH = new Set([19, 58, 97, 121, 140, 163, 171, 188, 204, 213, 226, 237]);

type Cell = "crash" | "kept" | "counted";
/** A fixed scatter for the 1 in 10 kept, so the page renders the same every time. */
function hash(i: number) {
  let h = Math.imul(i ^ (i >>> 3), 0x45d9f3b);
  h ^= h >>> 15;
  return (h >>> 0) % 10;
}
const CELLS: Cell[] = Array.from({ length: N }, (_, i) => (CRASH.has(i) ? "crash" : hash(i + 7) === 0 ? "kept" : "counted"));
const NORMAL = CELLS.filter((c) => c !== "crash").length;
const KEPT = CELLS.filter((c) => c === "kept").length;

export function NeverSampled() {
  return (
    <PlayOnView className="er-kept er-win marks mx-auto w-full max-w-[960px]">
      <div className="er-win__in">
        <div className="er-bar">
          <Logo name="python" size={15} />
          <span className="font-medium text-ink/80">shop-api</span>
          <code className="ml-auto font-mono text-[12px] text-muted">sample_rate=0.1</code>
        </div>

        <div className="er-kept__body">
          <ul className="er-grid" aria-label={`${N} requests: ${KEPT} normal requests kept in full, ${CRASH.size} crashes, all kept`}>
            {CELLS.map((c, i) => (
              <li key={i} className={`er-cell er-cell--${c}`} style={{ "--i": i } as React.CSSProperties} />
            ))}
          </ul>

          <ul className="er-legend" aria-hidden="true">
            <li>
              <i className="er-cell er-cell--kept" />
              Normal request, kept in full
            </li>
            <li>
              <i className="er-cell er-cell--counted" />
              Normal request, counted only
            </li>
            <li>
              <i className="er-cell er-cell--crash" />
              Crash, always kept
            </li>
          </ul>
        </div>

        <dl className="er-kept__stats">
          <div>
            <dt>Normal requests kept in full</dt>
            <dd>
              {KEPT} of {NORMAL}
            </dd>
          </div>
          <div className="is-focal">
            <dt>Crashes kept in full</dt>
            <dd>
              {CRASH.size} of {CRASH.size}
            </dd>
          </div>
        </dl>
      </div>
    </PlayOnView>
  );
}
