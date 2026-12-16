"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { getModule, moduleHref } from "@/lib/modules";
import "./glimpse.css";

/** Scroll length per product, in screen heights: long enough to rest on each one. */
const STEP_VH = 62;
/** Screens within this distance (in products) stay mounted; a screen mounts as it comes in, so
 * its own animation plays as it arrives. */
const NEAR = 1.15;

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
/** Smootherstep: starts and ends at rest, so motion eases in and out with no visible corner. */
const soft = (x: number) => x * x * x * (x * (6 * x - 15) + 10);
const seeLabel = (name: string) => `See ${name.startsWith("API") ? name : name.toLowerCase()}`;

/**
 * The product glimpse. On laptops it is a scroll stage: the section pins under the nav and the
 * products pass through one at a time, with depth. The coming screen rises and grows into place,
 * the leaving one lifts and fades, and the product's name drifts slower behind them (the
 * parallax). Each product rests for a while mid-step, so it can be read; the tabs follow the
 * scroll and jump to a product when clicked.
 *
 * On phones, short screens and with reduced motion it is plain tabs, one screen at a time, so no
 * one is made to scroll through every screen. Rendered as tabs on the server.
 */
export function GlimpseTabs({ items }: { items: { slug: string; panel: React.ReactNode }[] }) {
  // stable across renders, so the scroll effect is set up once
  const mods = useMemo(() => items.map((x) => getModule(x.slug)), [items]);
  const N = mods.length;
  const [mode, setMode] = useState<"tabs" | "stage">("tabs");
  const [at, setAt] = useState(0);
  const [near, setNear] = useState<number[]>([0, 1]);

  const section = useRef<HTMLDivElement>(null);
  const room = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const names = useRef<(HTMLSpanElement | null)[]>([]);
  const lines = useRef<(HTMLDivElement | null)[]>([]);

  // Stage only where it helps: wide, tall enough, and motion welcome.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)");
    const pick = () => setMode(mq.matches ? "stage" : "tabs");
    pick();
    mq.addEventListener("change", pick);
    return () => mq.removeEventListener("change", pick);
  }, []);

  // The stage's geometry, measured when something changes size, never per frame.
  const geo = useRef({ nav: 76, top: 0, range: 1, space: 400, width: 1100, h: [] as number[], w: [] as number[] });
  const measure = useCallback(() => {
    const el = section.current;
    if (!el) return;
    const g = geo.current;
    g.nav = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--nav")) || 76;
    g.top = window.scrollY + el.getBoundingClientRect().top;
    g.range = Math.max(1, el.offsetHeight - (window.innerHeight - g.nav));
    g.space = room.current ? room.current.clientHeight - 120 : 400;
    g.width = stage.current?.clientWidth ?? 1100;
    for (let i = 0; i < N; i++) {
      const inner = cards.current[i]?.firstElementChild as HTMLElement | null;
      if (inner) {
        g.h[i] = inner.offsetHeight;
        g.w[i] = inner.offsetWidth;
      }
    }
  }, [N]);

  /** Where the scroll says we are: 0 … N-1, resting on each product for a while. */
  const target = useCallback(() => {
    const g = geo.current;
    const t = clamp((window.scrollY + g.nav - g.top) / g.range, 0, 1);
    const raw = t * (N - 1);
    const base = Math.floor(raw);
    const f = raw - base;
    // rest for the first and last fifth of each step; glide between on a soft curve
    return Math.min(N - 1, base + (f < 0.2 ? 0 : f > 0.8 ? 1 : soft((f - 0.2) / 0.6)));
  }, [N]);

  useEffect(() => {
    if (mode !== "stage") return;
    let raf = 0;
    let last = 0;
    let p = -1;
    let lastAt = -1;
    let lastNear = "";
    let idle = 0;

    const render = () => {
      const g = geo.current;
      const box = stage.current;
      const fitOf = (i: number) => (g.h[i] ? Math.min(1, g.space / g.h[i], g.width / Math.max(1, g.w[i])) : 1);
      // the stage hugs the screen: its height blends between the two screens it moves between
      const lo = Math.floor(p);
      const hi = Math.min(N - 1, lo + 1);
      const hLo = (g.h[lo] ?? 0) * fitOf(lo);
      const hHi = (g.h[hi] ?? 0) * fitOf(hi) || hLo;
      if (box && hLo) box.style.height = `${hLo + (hHi - hLo) * soft(p - lo)}px`;
      for (let i = 0; i < N; i++) {
        const d = i - p;
        const a = Math.abs(d);
        const fade = 1 - soft(clamp(a / 0.45, 0, 1));
        const card = cards.current[i];
        if (card) {
          // centred; the coming screen rises from below and grows, the leaving one lifts and shrinks
          const scale = fitOf(i) * (1 - Math.min(a, 1) * 0.08);
          card.style.transform = `translate3d(0, ${-50 + d * 34}%, 0) scale(${scale})`;
          card.style.opacity = String(fade);
          card.style.zIndex = String(20 - Math.round(a * 4));
          card.style.pointerEvents = a < 0.5 ? "auto" : "none";
        }
        const name = names.current[i];
        if (name) {
          // the parallax: the name drifts the other way, slower, far behind
          name.style.transform = `translate3d(0, ${-d * 8}vh, 0)`;
          name.style.opacity = String(1 - soft(clamp(a / 0.5, 0, 1)));
        }
        const line = lines.current[i];
        if (line) {
          line.style.transform = `translate3d(0, ${d * 12}px, 0)`;
          line.style.opacity = String(fade);
        }
      }
      const now = Math.round(p);
      if (now !== lastAt) {
        lastAt = now;
        setAt(now);
      }
      const want = Array.from({ length: N }, (_, i) => i).filter((i) => Math.abs(i - p) < NEAR);
      const key = want.join();
      if (key !== lastNear) {
        lastNear = key;
        setNear(want);
      }
    };

    // Ease the shown position toward the scroll's, frame-rate independent: wheel steps and
    // trackpad flicks glide instead of jumping. Stops when it arrives.
    const tick = (now: number) => {
      const goal = target();
      const dt = last ? Math.min(64, now - last) : 16;
      last = now;
      p = p < 0 ? goal : p + (goal - p) * (1 - Math.exp(-dt / 110));
      if (Math.abs(goal - p) < 0.0008) p = goal;
      render();
      raf = p === goal ? 0 : requestAnimationFrame(tick);
      if (!raf) last = 0;
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    // Never leave the reader between two screens: if the scroll stops mid-glide, settle softly on
    // the nearer product.
    const settle = () => {
      const g = geo.current;
      const t = (window.scrollY + g.nav - g.top) / g.range;
      if (t <= 0 || t >= 1) return;
      const raw = t * (N - 1);
      const f = raw - Math.floor(raw);
      if (f <= 0.2 || f >= 0.8) return;
      const to = Math.round(raw);
      window.scrollTo({ top: g.top - g.nav + (to / (N - 1)) * g.range, behavior: "smooth" });
    };
    const onScroll = () => {
      wake();
      window.clearTimeout(idle);
      idle = window.setTimeout(settle, 180);
    };
    const onResize = () => {
      measure();
      wake();
    };

    measure();
    wake();
    const ro = new ResizeObserver(onResize);
    cards.current.forEach((c) => c && ro.observe(c));
    if (room.current) ro.observe(room.current);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(idle);
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [mode, target, measure, N]);

  // A screen that just mounted has a size now: measure it so it is fitted before it shows.
  useEffect(() => {
    if (mode !== "stage") return;
    measure();
    window.dispatchEvent(new Event("resize"));
  }, [near, mode, measure]);

  /** Glide to a product: in the stage, scroll to where it rests; in tabs, just show it. */
  const go = (i: number) => {
    if (mode !== "stage") return setAt(i);
    measure();
    const g = geo.current;
    window.scrollTo({ top: g.top - g.nav + (i / (N - 1)) * g.range, behavior: "smooth" });
  };

  const tabs = (
    <div role="tablist" aria-label="Products" className="relative flex flex-wrap justify-center gap-x-6 gap-y-2 border-b border-rule">
      {mods.map((x, i) => (
        <button
          key={x.slug}
          role="tab"
          type="button"
          aria-selected={i === at}
          aria-controls={`glimpse-${x.slug}`}
          onClick={() => go(i)}
          className={`-mb-px border-b-2 pb-2 text-[14px] transition-colors duration-300 ${i === at ? "border-ink text-ink" : "border-transparent text-muted hover:text-ink"}`}
        >
          {x.name}
        </button>
      ))}
    </div>
  );

  if (mode === "tabs") {
    const m = mods[at];
    return (
      <div className="flex flex-col gap-[clamp(14px,2.4vh,24px)]">
        <div className="flex flex-col items-center gap-[clamp(8px,1.2vh,16px)] text-center">
          <h2 id="products-h" className="serif text-[clamp(36px,min(4.6vw,6.4vh),64px)] leading-[1.02]">
            Everything you need, <em>in one place.</em>
          </h2>
          <p className="max-w-[640px] text-balance text-[clamp(16px,min(1.4vw,2.2vh),20px)] leading-[1.5] text-muted">
            Every request, log and click from your app, linked together. Pick one to see it.
          </p>
        </div>
        {tabs}
        {items.map((x, i) => (
          <div key={x.slug} id={`glimpse-${x.slug}`} role="tabpanel" hidden={i !== at}>
            {x.panel}
          </div>
        ))}
        <a href={moduleHref(m.slug)} className="nav-more self-center">
          {seeLabel(m.name)} →
        </a>
      </div>
    );
  }

  return (
    <div ref={section} className="gl-scroll relative" style={{ height: `calc(100svh - var(--nav) + ${(N - 1) * STEP_VH}svh)` }}>
      <div className="gl-sticky sticky flex flex-col items-center gap-[clamp(10px,1.8vh,20px)] overflow-hidden py-[clamp(16px,3vh,36px)]">
        {/* the parallax layer: each product's name, huge and faint, far behind the screens */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[26%] z-0 flex h-[26%] items-center justify-center overflow-hidden">
          {mods.map((x, i) => (
            <span key={x.slug} ref={(n) => void (names.current[i] = n)} className="gl-name serif absolute w-max whitespace-nowrap">
              {x.name}
            </span>
          ))}
        </div>

        <div className="relative z-10 flex flex-col items-center gap-[clamp(6px,1.2vh,12px)] text-center">
          <h2 id="products-h" className="serif text-[clamp(32px,min(3.8vw,5.6vh),56px)] leading-[1.04]">
            Everything you need, <em>in one place.</em>
          </h2>
          <p className="text-[clamp(15px,min(1.2vw,1.9vh),17px)] text-muted">Every request, log and click from your app, linked together.</p>
        </div>

        {/* where you are: six quiet marks down the right edge, the current one longer and darker;
            each glides to its product */}
        <nav aria-label="Products" className="absolute right-0 top-1/2 z-20 flex -translate-y-1/2 flex-col items-end">
          {mods.map((x, i) => (
            <button key={x.slug} type="button" aria-label={x.name} aria-current={i === at || undefined} onClick={() => go(i)} className="gl-mark group flex h-7 items-center justify-end gap-3 pl-3">
              <span className="pointer-events-none whitespace-nowrap text-[12.5px] text-muted opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                {x.name}
              </span>
              <i className={`block h-px transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${i === at ? "w-8 bg-ink" : "w-4 bg-ink/25 group-hover:bg-ink/60"}`} />
            </button>
          ))}
        </nav>

        {/* the name, the line, the screen and the link: one group, centred under the heading */}
        <div ref={room} className="relative z-10 flex min-h-0 w-full flex-1 flex-col items-center justify-center gap-[clamp(14px,2.6vh,28px)]">
          {/* which product, and what it does in its own words: changes with the screen */}
          <div className="relative grid h-[calc(1.3em+26px)] w-full place-items-center text-[clamp(18px,min(1.6vw,2.6vh),24px)]">
            {mods.map((x, i) => (
              <div key={x.slug} ref={(n) => void (lines.current[i] = n)} aria-hidden={i !== at} className="gl-line absolute flex flex-col items-center gap-2.5">
                <span className="text-[13.5px] font-medium leading-none text-ink/60">{x.name}</span>
                <p className="serif whitespace-nowrap leading-none">
                  {x.title} <em>{x.tail}</em>
                </p>
              </div>
            ))}
          </div>

          {/* the stage: the screens, stacked, moved by the scroll */}
          <div ref={stage} className="relative w-full max-w-[1040px]">
            {items.map((x, i) => (
              <div
                key={x.slug}
                id={`glimpse-${x.slug}`}
                role="tabpanel"
                aria-hidden={i !== at}
                ref={(n) => void (cards.current[i] = n)}
                className="gl-card absolute inset-x-0 top-1/2 flex origin-center justify-center"
              >
                {near.includes(i) && <div className="w-full">{x.panel}</div>}
              </div>
            ))}
          </div>

          <a href={moduleHref(mods[at].slug)} className="nav-more relative">
            {seeLabel(mods[at].name)} →
          </a>
        </div>
      </div>
    </div>
  );
}
