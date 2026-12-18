"use client";

import "./story-timeline.css";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { FrameMarks } from "./frame-marks";
import { PlayGate } from "./play-on-view";

/**
 * The incident, told as one pinned scene (after claude.com/product/claude-duet): the page scrolls,
 * the scene stays, and a ruler down its left walks through the night, one evenly spaced moment per step. Each step
 * swaps the headline and the product screen, and plays that screen again.
 *
 * One screen of scrolling per step. Phones, short screens and reduced motion get `fallback`
 * instead: the same steps as ordinary sections, one under the other.
 */

export type StoryStep = {
  id: string;
  /** The clock time on the timeline, e.g. "03:12:07". */
  time: string;
  /** What happened then, in two or three words. */
  label: string;
  title: React.ReactNode;
  visual: React.ReactNode;
};

const PAGE = "mx-auto w-full max-w-[1440px] px-5 sm:px-10 xl:px-[clamp(40px,calc((100vw-1200px)/2),120px)]";
/** Small ticks between two moments on the ruler. */
const SUB = 4;
const FALLBACK_QUERY = "(max-width: 1023px), (max-height: 619px), (prefers-reduced-motion: reduce)";

export function StoryTimeline({ steps, fallback }: { steps: StoryStep[]; fallback: React.ReactNode }) {
  const [mode, setMode] = useState<"stage" | "list">("stage");
  useEffect(() => {
    const mq = matchMedia(FALLBACK_QUERY);
    const sync = () => setMode(mq.matches ? "list" : "stage");
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return mode === "list" ? <List>{fallback}</List> : <Stage steps={steps} />;
}

/** The plain sections mount after the page's RevealObserver has looked, so they reveal themselves. */
function List({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const els = ref.current?.querySelectorAll<HTMLElement>("[data-reveal]") ?? [];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          (e.target as HTMLElement).dataset.visible = "";
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    for (const el of els) io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref}>{children}</div>;
}


function Stage({ steps }: { steps: StoryStep[] }) {
  const n = steps.length;
  const ref = useRef<HTMLElement>(null);
  const fill = useRef<HTMLSpanElement>(null);
  const dot = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState(false);
  // the height each screen leaves free under it; the group is centred on the tallest, so every
  // step's headline sits in the same place and only the screen changes
  const [rooms, setRooms] = useState<Record<number, number>>({});
  const room = Object.keys(rooms).length ? Math.min(...Object.values(rooms)) : 0;
  const onRoom = useCallback((i: number, px: number) => setRooms((r) => (r[i] === px ? r : { ...r, [i]: px })), []);
  // where each step sits on the ruler, 0 to 1: evenly spaced, so the moments read as a list
  const xs = steps.map((_, i) => i / Math.max(n - 1, 1));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const nav = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--nav")) || 76;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const run = innerHeight * n;
      const p = Math.min(Math.max((nav() - r.top) / run, 0), 0.9999);
      // the marker rests on a step in the middle of its screen and travels between steps
      const f = Math.min(Math.max(p * n - 0.5, 0), n - 1);
      const i = Math.floor(f);
      const x = i >= n - 1 ? xs[n - 1] : xs[i] + (xs[i + 1] - xs[i]) * (f - i);
      if (fill.current) fill.current.style.transform = `scaleY(${x})`;
      if (dot.current) dot.current.style.top = `${x * 100}%`;
      setActive(Math.floor(p * n));
      setSeen(r.top < innerHeight * 0.5 && r.bottom > innerHeight * 0.5);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
    // xs follows steps, which never change
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n]);

  const go = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const nav = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--nav")) || 76;
    const top = el.getBoundingClientRect().top + scrollY - nav + (i + 0.5) * innerHeight;
    scrollTo({ top, behavior: "smooth" });
  };

  return (
    <section ref={ref} id="story" aria-label="What happens when something breaks" className="story relative bg-paper-2" style={{ height: `calc(${n} * 100svh + 100svh - var(--nav))` }}>
      {/* deep links to a step land in the middle of its screen */}
      {steps.map((s, i) => (
        <span key={s.id} id={s.id} aria-hidden="true" className="pointer-events-none absolute left-0 h-px w-px" style={{ top: `calc(${i + 0.5} * 100svh)` }} />
      ))}

      <div className="sticky top-[var(--nav)] h-[calc(100svh-var(--nav))] overflow-hidden">
        <div className={`${PAGE} relative flex h-full flex-col pt-[clamp(16px,3.4vh,44px)]`}>
          <FrameMarks />
          <div className="flex min-h-0 flex-1 gap-[clamp(28px,4vw,72px)] pb-[clamp(16px,3vh,36px)] sm:px-[clamp(16px,2.6vw,48px)]">
            {/* the ruler: the moments evenly spaced and named beside it, a marker that follows the scroll */}
            <nav aria-label="The night, step by step" className="st-v w-[132px] shrink-0 py-[clamp(12px,3vh,36px)]">
              <div className="relative h-full">
                {Array.from({ length: (n - 1) * SUB + 1 }, (_, k) => (
                  <span key={k} className="st-vtick" style={{ top: `${(k / ((n - 1) * SUB)) * 100}%` }} />
                ))}
                <span className="st-vtrack" />
                <span ref={fill} className="st-vfill" />
                <span ref={dot} className="st-vdot" />
                <ol>
                  {steps.map((s, i) => (
                    <li key={s.id} className="st-vstop-at" style={{ top: `${xs[i] * 100}%` }}>
                      <button type="button" onClick={() => go(i)} className="st-vstop" data-on={i === active || undefined} aria-current={i === active ? "step" : undefined}>
                        <span className="tabular-nums">{s.time}</span>
                        <span className="st-stop-label">{s.label}</span>
                      </button>
                    </li>
                  ))}
                </ol>
              </div>
            </nav>

            {/* headline and screen as one group, centred on the tallest screen so the headline never moves */}
            <div className="st-group flex min-w-0 flex-1 flex-col items-start" style={{ transform: `translateY(${room / 2}px)` }}>
              {/* the headline: every step's, stacked in one place, the current one shown */}
              <div className="grid w-full">
                {steps.map((s, i) => (
                  <h2
                    key={s.id}
                    className="st-words serif chapter-title text-left text-[clamp(34px,min(4.2vw,6vh),60px)] leading-[1.02] [grid-area:1/1]"
                    data-on={i === active || undefined}
                    aria-hidden={i !== active}
                  >
                    {s.title}
                  </h2>
                ))}
              </div>

              {/* the screens: each scaled to the room left, the current one shown and played */}
              <div className="relative mt-[clamp(20px,4vh,48px)] w-full min-h-0 flex-1">
                {steps.map((s, i) => (
                  <PlayGate.Provider key={s.id} value={seen && i === active}>
                    <Fit on={i === active} onRoom={(px) => onRoom(i, px)}>
                      {s.visual}
                    </Fit>
                  </PlayGate.Provider>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Shows one screen at its natural size, or smaller when the room is short, held to the left.
 * Each reports the height it leaves free, for centring. */
function Fit({ on, onRoom, children }: { on: boolean; onRoom: (px: number) => void; children: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState({ scale: 1, room: 0 });
  useLayoutEffect(() => {
    const b = box.current;
    const c = inner.current;
    if (!b || !c) return;
    const measure = () => {
      const scale = Math.min(1, b.clientHeight / Math.max(c.offsetHeight, 1));
      setFit({ scale, room: Math.max(0, b.clientHeight - c.offsetHeight * scale) });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(b);
    ro.observe(c);
    return () => ro.disconnect();
  }, []);
  useEffect(() => {
    onRoom(fit.room);
    // onRoom is a new arrow each render; the room is what matters
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fit.room]);
  return (
    <div ref={box} className="st-screen absolute inset-0 flex items-start justify-start" data-on={on || undefined} aria-hidden={!on}>
      <div ref={inner} className="w-full max-w-[1040px] shrink-0" style={{ transform: `scale(${fit.scale})`, transformOrigin: "left top" }}>
        {children}
      </div>
    </div>
  );
}
