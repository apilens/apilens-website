"use client";

import { useEffect, useState } from "react";
import { DOCS_URL, LOGIN_URL, SIGNUP_URL } from "@/lib/links";
import { Lockup } from "./logos";

/** N0 · the top bar is the incident scrubber: it fills in as you scroll. */
const MARKS = [
  { id: "page", label: "03:12 page", dot: "bg-red" },
  { id: "detect", label: "03:13 detect", dot: "bg-ink" },
  { id: "correlate", label: "03:14 correlate", dot: "bg-ink" },
  { id: "cause", label: "03:15 cause", dot: "bg-ink" },
  { id: "pr", label: "03:19 PR", dot: "bg-green" },
  { id: "merge", label: "03:23 merge", dot: "bg-green" },
];

export function Nav() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const els = MARKS.map((m) => document.getElementById(m.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(MARKS.findIndex((m) => m.id === e.target.id));
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-rule bg-paper/95 backdrop-blur-[6px]">
      <nav aria-label="Main" className="mx-auto flex w-full max-w-[1440px] h-[calc(var(--nav)-1px)] items-center justify-between gap-6 px-5 sm:px-10 xl:px-[clamp(40px,calc((100vw-1200px)/2),120px)]">
        <a href="#page" className="shrink-0">
          <Lockup height={30} />
        </a>

        <ol aria-label="The incident" className="hidden items-center gap-1.5 lg:flex">
          {MARKS.map((m, i) => (
            <li key={m.id} className="flex items-center gap-1.5">
              {i > 0 && <span aria-hidden="true" className={`block h-px w-9 transition-colors ${i <= active ? "bg-ink" : "bg-rule"}`} />}
              <a
                href={`#${m.id}`}
                aria-current={i === active ? "location" : undefined}
                className={`flex flex-col items-center gap-0.5 font-mono text-[11px] ${i === active ? "text-ink" : "text-muted hover:text-ink"}`}
              >
                <i className={`block h-2 w-2 rounded-full ${m.dot}`} />
                {m.label}
              </a>
            </li>
          ))}
        </ol>

        <div className="flex shrink-0 items-center gap-6 text-[14px]">
          <a href={DOCS_URL} className="hidden text-muted hover:text-ink md:inline">
            Docs
          </a>
          <a href="#bill" className="hidden text-muted hover:text-ink md:inline">
            Pricing
          </a>
          <a href={LOGIN_URL} className="hidden text-muted hover:text-ink md:inline">
            Sign in
          </a>
          <a href={SIGNUP_URL} className="btn btn-ink">
            Start free
          </a>
        </div>
      </nav>
    </header>
  );
}
