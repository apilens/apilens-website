"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { DOCS_URL, LOGIN_URL, SIGNUP_URL } from "@/lib/links";
import { Wordmark } from "./brand";

/** The incident's minutes. The bar is the timeline: it fills in as you read. */
const MARKS = [
  { id: "break-it", time: "now", label: "break it", dot: "bg-red" },
  { id: "detect", time: "03:12", label: "detect", dot: "bg-red" },
  { id: "correlate", time: "03:13", label: "correlate", dot: "bg-ink" },
  { id: "cause", time: "03:15", label: "cause", dot: "bg-ink" },
  { id: "pr", time: "03:19", label: "PR", dot: "bg-green" },
  { id: "merge", time: "03:23", label: "merge", dot: "bg-green" },
];

export function Nav() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const els = MARKS.map((m) => document.getElementById(m.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(MARKS.findIndex((m) => m.id === e.target.id));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-rule bg-paper/95 backdrop-blur-[6px]">
      <nav aria-label="Main" className="wrap flex h-16 items-center justify-between gap-6">
        <Link href="/" aria-label="APILens home" className="shrink-0">
          <Wordmark height={15} />
        </Link>

        <ol aria-label="The incident" className="hidden items-center lg:flex">
          {MARKS.map((m, i) => (
            <li key={m.id} className="flex items-center">
              {i > 0 && <span aria-hidden="true" className={`mx-1.5 block h-px w-7 transition-colors ${i <= active ? "bg-ink" : "bg-rule"}`} />}
              <a
                href={`#${m.id}`}
                aria-current={i === active ? "location" : undefined}
                className={`flex flex-col items-center gap-0.5 font-mono text-[11px] transition-colors ${i === active ? "text-ink" : "text-muted hover:text-ink"}`}
              >
                <i className={`block h-2 w-2 rounded-full transition-opacity ${m.dot} ${i <= active ? "opacity-100" : "opacity-30"}`} />
                {m.time} {m.label}
              </a>
            </li>
          ))}
        </ol>

        <div className="flex shrink-0 items-center gap-5 text-[14px]">
          <a href="#plugs" className="hidden text-muted hover:text-ink md:inline">
            Self-host
          </a>
          <a href={DOCS_URL} className="hidden text-muted hover:text-ink md:inline">
            Docs
          </a>
          <a href="#bill" className="hidden text-muted hover:text-ink md:inline">
            Pricing
          </a>
          <a href={LOGIN_URL} className="hidden text-muted hover:text-ink sm:inline">
            Sign in
          </a>
          <a href={SIGNUP_URL} className="btn btn-ink !min-h-9 !px-4 text-[14px]">
            Start free
          </a>
        </div>
      </nav>
    </header>
  );
}
