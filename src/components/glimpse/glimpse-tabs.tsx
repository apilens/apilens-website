"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { getModule, moduleHref } from "@/lib/modules";
import "./glimpse.css";

/** Scroll length per product, in screen heights: long enough to rest on each one. */
const STEP_VH = 62;
/** Screens within this distance (in products) stay mounted; a screen mounts as it comes in, so
 * its own animation plays as it arrives. */
const NEAR = 1.15;
/** How much a screen may grow past its natural size to fill the frame. */
const ZOOM = 1.25;
/** Every screen's size before scaling: laid out this wide, and at least this tall. */
const WIDE = 1000;
const TALL = 490;

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
/** Smootherstep: starts and ends at rest, so motion eases in and out with no visible corner. */
const soft = (x: number) => x * x * x * (x * (6 * x - 15) + 10);
const seeLabel = (name: string) => `See ${name.startsWith("API") ? name : name.toLowerCase()}`;

/**
 * The product glimpse. On laptops it is a scroll stage laid out like the story above it: the
 * section pins under the nav, a ruler down the left names the six products and a marker follows the
 * scroll, and the main column holds the product's headline and its screen. As in the story, the
 * marker glides with the scroll while the headline and screen change one product at a time, with
 * a short fade and rise. The ruler's names jump to a product.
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
  const fill = useRef<HTMLSpanElement>(null);
  const dot = useRef<HTMLSpanElement>(null);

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
    // what the screen may use: the main column, less the headline above it
    const col = room.current?.parentElement;
    const head = col?.firstElementChild as HTMLElement | null;
    if (col && head && room.current) g.space = col.clientHeight - head.offsetHeight - parseFloat(getComputedStyle(room.current).marginTop) - 8;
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

    const render = () => {
      const g = geo.current;
      const box = stage.current;
      // every screen is laid out at the same size (WIDE x TALL) and drawn at one scale, the most
      // that fits the room under the headline, so all six are exactly the same size
      const k = Math.min(ZOOM, g.width / WIDE, g.space / TALL);
      if (box) box.style.height = `${TALL * k}px`;
      if (room.current) room.current.style.height = `${TALL * k}px`;
      // every screen at that one scale, held to the top left; which one shows is the CSS's job
      // (glimpse.css), a short fade and rise as in the story above
      for (const card of cards.current) if (card) card.style.transform = `scale(${k})`;
      // the ruler: the marker and its line follow the shown position, product to product
      const x = N > 1 ? p / (N - 1) : 0;
      if (fill.current) fill.current.style.transform = `scaleY(${x})`;
      if (dot.current) dot.current.style.top = `${x * 100}%`;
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

    const onScroll = () => wake();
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
      <div className="gl-full flex flex-col gap-[clamp(14px,2.4vh,24px)]">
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
    <div ref={section} className="gl-scroll gl-full relative" style={{ height: `calc(100svh - var(--nav) + ${(N - 1) * STEP_VH}svh)` }}>
      <div className="gl-sticky sticky flex gap-[clamp(28px,4vw,72px)] overflow-hidden py-[clamp(16px,3.4vh,44px)]">
        {/* the ruler, as in the story above: the six products evenly spaced down the left, a marker
            that follows the scroll; each name jumps to its product */}
        <nav aria-label="Products" className="gl-ruler w-[148px] shrink-0 py-[clamp(12px,3vh,36px)]">
          <div className="relative h-full">
            {Array.from({ length: (N - 1) * 4 + 1 }, (_, k) => (
              <span key={k} className="gl-tick" style={{ top: `${(k / ((N - 1) * 4)) * 100}%` }} />
            ))}
            <span className="gl-track" />
            <span ref={fill} className="gl-rfill" />
            <span ref={dot} className="gl-dot" />
            <ol>
              {mods.map((x, i) => (
                <li key={x.slug} className="gl-stop-at" style={{ top: `${(i / Math.max(N - 1, 1)) * 100}%` }}>
                  <button type="button" onClick={() => go(i)} className="gl-stop" data-on={i === at || undefined} aria-current={i === at ? "step" : undefined}>
                    <span className="tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    <span className="gl-stop-label">{x.name}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        {/* the main column: the product's headline, then its screen */}
        <div className="flex min-w-0 flex-1 flex-col justify-center">
          <div>
          {/* the section's name, for screen readers; the page shows the product's headline */}
          <h2 id="products-h" className="sr-only">
            Everything you need, in one place.
          </h2>
          <div className="relative grid w-full">
            {mods.map((x, i) => (
              <p
                key={x.slug}
                className="gl-words serif chapter-title text-left text-[clamp(34px,min(4.2vw,6vh),60px)] leading-[1.02] [grid-area:1/1]"
                data-on={i === at || undefined}
                aria-hidden={i !== at}
              >
                {x.title}
                <br />
                <em>{x.tail}</em>
              </p>
            ))}
            <a href={moduleHref(mods[at].slug)} className="nav-more absolute right-0 bottom-[0.35em] text-[14px]">
              {seeLabel(mods[at].name)} →
            </a>
          </div>
          </div>

          <div ref={room} className="relative mt-[clamp(20px,4vh,48px)] flex w-full shrink-0 flex-col">
            {/* the stage: the screens, stacked, moved by the scroll */}
            <div ref={stage} className="gl-stage relative w-full shrink-0">
              {items.map((x, i) => (
                <div
                  key={x.slug}
                  id={`glimpse-${x.slug}`}
                  role="tabpanel"
                  aria-hidden={i !== at}
                  data-on={i === at || undefined}
                  ref={(n) => void (cards.current[i] = n)}
                  className="gl-card absolute top-0 left-0 origin-top-left"
                >
                  {near.includes(i) && <div className="gl-screen w-full">{x.panel}</div>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
