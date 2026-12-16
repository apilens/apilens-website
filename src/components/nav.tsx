"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { DOCS_URL, EARLY_ACCESS_URL } from "@/lib/links";
import { Lockup } from "./logos";
import "./nav.css";

/**
 * N0 · The top bar, after openscale.so: a framed bar with "+" marks, four items in the middle and
 * one action on the right.
 *
 * Built for three readers: the engineer checking how it works and whether it fits (Product, Docs),
 * the buyer checking cost and risk (Pricing, FAQ), and the one who is ready (the button). Four
 * items keep the choice quick; price and doubts are one click each. Product tells the story in the
 * page's own order (spotted, why, the fix, fixed), so the menu doubles as a table of contents. A
 * hairline under the bar fills as you read, and the item for the part you are in lights up.
 */

type Card = { href: string; time: string; step: string; title: string; tail: string; early?: boolean };
type Row = { href: string; label: string; external?: boolean };
type Column = { kicker: string; rows: Row[]; more: Row };

const STORY: Card[] = [
  { href: "#detect", time: "03:12", step: "Spotted", title: "Know first.", tail: "Before your users do." },
  { href: "#cause", time: "03:15", step: "Why it broke", title: "The cause,", tail: "not a pile of logs." },
  { href: "#pr", time: "03:19", step: "The fix", title: "A fix,", tail: "ready to review." },
  { href: "#merge", time: "03:23", step: "Fixed", title: "You merge.", tail: "It is done." },
];

const PRODUCT_STRIP: Row[] = [
  { href: "#how", label: "How it works" },
  { href: "#plugs", label: "Setup in two lines" },
  { href: "#rules", label: "Our promises" },
];

/** Only pages that are live on docs.apilens.ai (checked against its sitemap). */
const DOCS: Column[] = [
  {
    kicker: "Start",
    rows: [
      { href: `${DOCS_URL}/getting-started/introduction`, label: "Introduction", external: true },
      { href: `${DOCS_URL}/getting-started/quickstart`, label: "Quickstart", external: true },
      { href: `${DOCS_URL}/getting-started/architecture`, label: "How it is built", external: true },
      { href: `${DOCS_URL}/customer/troubleshooting`, label: "Troubleshooting", external: true },
    ],
    more: { href: DOCS_URL, label: "All docs", external: true },
  },
  {
    kicker: "Send data",
    rows: [
      { href: `${DOCS_URL}/sdk/python-setup`, label: "Python setup", external: true },
      { href: `${DOCS_URL}/sdk/building-an-sdk`, label: "Build your own SDK", external: true },
      { href: `${DOCS_URL}/ingest/ingest-api`, label: "Ingest API", external: true },
      { href: `${DOCS_URL}/ingest/request-schema`, label: "Request format", external: true },
    ],
    more: { href: `${DOCS_URL}/api-reference/ingest/ingest-requests`, label: "API reference", external: true },
  },
  {
    kicker: "Learn",
    rows: [
      { href: `${DOCS_URL}/releases/alpha-1-launch`, label: "Release notes: Alpha 1", external: true },
      { href: `${DOCS_URL}/blog/clickhouse-ingest-patterns`, label: "How we store every request", external: true },
      { href: `${DOCS_URL}/blog/server-driven-filtering`, label: "Filtering at scale", external: true },
      { href: `${DOCS_URL}/blog/multi-tenant-guardrails`, label: "Keeping teams apart", external: true },
    ],
    more: { href: `${DOCS_URL}/blog/clickhouse-ingest-patterns`, label: "Engineering blog", external: true },
  },
];

type Key = "product" | "docs";
type Item = "product" | "pricing" | "faq";
/** Which top item a section of the page belongs to, for the "you are here" highlight. */
const SECTION_TO_ITEM: Record<string, Item> = {
  how: "product",
  detect: "product",
  cause: "product",
  pr: "product",
  merge: "product",
  rules: "product",
  plugs: "product",
  bill: "pricing",
  compare: "pricing",
  faq: "faq",
};

const Chevron = () => (
  <svg aria-hidden="true" viewBox="0 0 12 12" width="12" height="12" className="nav-chev">
    <path d="M3 4.5 6 7.5 9 4.5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const linkProps = (r: Row) => (r.external ? { target: "_blank", rel: "noreferrer" } : {});
const PAD = "px-5 sm:px-10 xl:px-[clamp(40px,calc((100vw-1200px)/2),120px)]";

export function Nav() {
  const [open, setOpen] = useState<Key | null>(null);
  const [sheet, setSheet] = useState(false);
  const [here, setHere] = useState<Item | null>(null);
  const bar = useRef<HTMLElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const openRef = useRef<Key | null>(null);
  const uid = useId();
  const panelId = (k: Key) => `${uid}-${k}`;

  useEffect(() => {
    openRef.current = open;
  }, [open]);

  // Hover intent: open after a beat, switch at once between items, close a little after leaving.
  const hoverOpen = useCallback((k: Key) => {
    clearTimeout(timer.current);
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (openRef.current) setOpen(k);
    else timer.current = setTimeout(() => setOpen(k), 90);
  }, []);
  const hoverClose = useCallback(() => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(null), 160);
  }, []);
  const keep = useCallback(() => clearTimeout(timer.current), []);

  // Esc closes and returns focus; a click outside closes.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (openRef.current) document.getElementById(`${uid}-btn-${openRef.current}`)?.focus();
      setOpen(null);
      setSheet(false);
    };
    const onDown = (e: PointerEvent) => {
      if (bar.current && !bar.current.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [uid]);

  // The phone menu holds the page still underneath it.
  useEffect(() => {
    document.documentElement.style.overflow = sheet ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [sheet]);

  // Reading progress, and which item the current section belongs to.
  useEffect(() => {
    let raf = 0;
    const paint = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress.current) progress.current.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    const seen = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) seen.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0);
        let best: string | null = null;
        let top = 0;
        for (const [id, r] of seen) {
          if (r > top) {
            best = id;
            top = r;
          }
        }
        setHere(best ? (SECTION_TO_ITEM[best] ?? null) : null);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.01, 0.5, 1] },
    );
    for (const id of Object.keys(SECTION_TO_ITEM)) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      io.disconnect();
    };
  }, []);

  const close = () => {
    setOpen(null);
    setSheet(false);
  };

  const trigger = (k: Key, label: string) => (
    <button
      id={`${uid}-btn-${k}`}
      type="button"
      className="nav-item"
      aria-expanded={open === k}
      aria-controls={panelId(k)}
      data-open={open === k || undefined}
      data-here={(k === "product" && here === "product") || undefined}
      onPointerEnter={() => hoverOpen(k)}
      onPointerLeave={hoverClose}
      onClick={() => setOpen((cur) => (cur === k ? null : k))}
    >
      {label}
      <Chevron />
    </button>
  );

  return (
    <header ref={bar} className="nav-bar fixed inset-x-0 top-0 z-50">
      <nav aria-label="Main" className={`nav-frame mx-auto flex h-[calc(var(--nav)-1px)] w-full max-w-[1440px] items-center gap-6 ${PAD}`}>
        <a href="#page" className="shrink-0" onClick={close}>
          <Lockup height={30} />
        </a>

        <ul className="hidden flex-1 items-center justify-center gap-1 lg:flex">
          <li>{trigger("product", "Product")}</li>
          <li>{trigger("docs", "Docs")}</li>
          <li>
            <a href="#bill" className="nav-item" data-here={here === "pricing" || undefined} onClick={close}>
              Pricing
            </a>
          </li>
          <li>
            <a href="#faq" className="nav-item" data-here={here === "faq" || undefined} onClick={close}>
              FAQ
            </a>
          </li>
        </ul>

        <div className="ml-auto flex shrink-0 items-center gap-3 lg:ml-0">
          {/* On phones the action waits in the menu and under the headline, so the bar stays calm. */}
          <span className="hidden sm:contents">
            <a href={EARLY_ACCESS_URL} className="btn btn-ink" onClick={close}>
              Get early access
            </a>
          </span>
          <button
            type="button"
            className="nav-burger lg:hidden"
            aria-label={sheet ? "Close menu" : "Open menu"}
            aria-expanded={sheet}
            aria-controls={`${uid}-sheet`}
            onClick={() => setSheet((s) => !s)}
          >
            <span data-open={sheet || undefined} />
          </button>
        </div>
      </nav>

      {/* The frame's lower corners, and the reading-progress hairline. */}
      <div aria-hidden="true" className={`nav-corners mx-auto w-full max-w-[1440px] ${PAD}`}>
        <div />
      </div>
      <div aria-hidden="true" className="nav-progress">
        <div ref={progress} />
      </div>

      {/* Desktop panels */}
      <div className="hidden lg:block" onPointerEnter={keep} onPointerLeave={hoverClose}>
        <div className={`mx-auto w-full max-w-[1440px] ${PAD}`}>
          <div id={panelId("product")} role="region" aria-label="Product" hidden={open !== "product"} className="nav-panel marks">
            <ul className="grid grid-cols-4">
              {STORY.map((c) => (
                <li key={c.href} className="nav-card">
                  <a href={c.href} onClick={close} className="flex h-full flex-col gap-5 p-6">
                    <span className="whitespace-nowrap font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-muted">
                      {c.time} · {c.step}
                    </span>
                    <span className="serif text-[24px] leading-[1.15]">
                      {c.title}
                      <br />
                      <span className="text-muted">{c.tail}</span>
                    </span>
                    <span className="mt-auto flex items-center justify-between gap-2">
                      <span className="nav-more">See it →</span>
                      {c.early && <span className="nav-chip">Early access</span>}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="nav-strip">
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-muted">One request, everything about it</span>
              <span className="flex items-center gap-6">
                {PRODUCT_STRIP.map((r) => (
                  <a key={r.href} href={r.href} onClick={close} className="nav-more">
                    {r.label} →
                  </a>
                ))}
              </span>
            </div>
          </div>

          <div id={panelId("docs")} role="region" aria-label="Docs" hidden={open !== "docs"} className="nav-panel marks">
            <div className="grid grid-cols-3">
              {DOCS.map((col) => (
                <div key={col.kicker} className="nav-col">
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-muted">{col.kicker}</p>
                  <ul className="mt-3">
                    {col.rows.map((r) => (
                      <li key={r.href + r.label}>
                        <a href={r.href} {...linkProps(r)} onClick={close} className="nav-row">
                          {r.label}
                          <span aria-hidden="true">→</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                  <a href={col.more.href} {...linkProps(col.more)} onClick={close} className="nav-more mt-5 inline-block">
                    {col.more.label} →
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Phone and tablet menu */}
      <div id={`${uid}-sheet`} hidden={!sheet} className="nav-sheet lg:hidden">
        <div className="flex flex-col gap-8 px-5 pb-28 pt-6 sm:px-10">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-muted">Product</p>
            <ul className="mt-2">
              {STORY.map((c) => (
                <li key={c.href}>
                  <a href={c.href} onClick={close} className="nav-row">
                    <span className="flex items-baseline gap-3">
                      <span className="font-mono text-[11px] text-muted">{c.time}</span>
                      {c.step}
                    </span>
                    {c.early ? <span className="nav-chip">Early access</span> : <span aria-hidden="true">→</span>}
                  </a>
                </li>
              ))}
              {PRODUCT_STRIP.map((r) => (
                <li key={r.href}>
                  <a href={r.href} onClick={close} className="nav-row">
                    {r.label}
                    <span aria-hidden="true">→</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-muted">Docs</p>
            <ul className="mt-2">
              {[DOCS[0].rows[1], DOCS[1].rows[0], DOCS[1].rows[2], DOCS[0].more].map((r) => (
                <li key={r.href + r.label}>
                  <a href={r.href} {...linkProps(r)} onClick={close} className="nav-row">
                    {r.label}
                    <span aria-hidden="true">→</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <ul>
            <li>
              <a href="#bill" onClick={close} className="nav-row text-[17px]">
                Pricing
                <span aria-hidden="true">→</span>
              </a>
            </li>
            <li>
              <a href="#faq" onClick={close} className="nav-row text-[17px]">
                FAQ
                <span aria-hidden="true">→</span>
              </a>
            </li>
          </ul>
        </div>
        <div className="nav-sheet-cta">
          <a href={EARLY_ACCESS_URL} onClick={close} className="btn btn-ink w-full">
            Get early access
          </a>
        </div>
      </div>
    </header>
  );
}
