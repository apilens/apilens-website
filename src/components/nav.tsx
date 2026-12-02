"use client";

import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import { DOCS_URL, GITHUB_URL, LOGIN_URL, SIGNUP_URL } from "@/lib/links";
import { Wordmark } from "./brand";

const LINKS = [
  { label: "Product", href: "/#product" },
  { label: "Install", href: "/#install" },
  { label: "Open source", href: "/#open-source" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Docs", href: DOCS_URL },
];

/** True while a Night section sits under the bar, so the bar can match it. */
function nightAt(y: number) {
  for (const el of document.querySelectorAll<HTMLElement>("[data-tone='night']")) {
    const r = el.getBoundingClientRect();
    if (r.top <= y && r.bottom > y) return true;
  }
  return false;
}

/**
 * A plain bar: it steps aside while you read down, returns when you scroll up,
 * and takes the colour of the section beneath it.
 */
export function Nav() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [top, setTop] = useState(true);
  const [night, setNight] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setTop(y < 8);
    setHidden(y > 120 && y > prev);
    setNight(nightAt(28));
  });

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const dark = night && !open;
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color,color] duration-300 ${
        hidden && !open ? "-translate-y-full" : ""
      } ${dark ? "text-snow" : "text-ink"} ${
        top && !open ? "border-b border-transparent" : dark ? "border-b border-night-line bg-night" : "border-b border-mist bg-paper"
      }`}
    >
      <nav aria-label="Main" className="wrap flex h-16 items-center justify-between">
        <Link href="/" aria-label="APILens home" onClick={() => setOpen(false)}>
          <Wordmark on={dark ? "dark" : "light"} height={15} />
        </Link>
        <ul className="hidden items-center gap-8 text-[15px] md:flex">
          {LINKS.map((l) => (
            <li key={l.label}>
              <a href={l.href} className="opacity-70 transition-opacity hover:opacity-100">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-5 text-[15px]">
          <a href={GITHUB_URL} className="hidden opacity-70 transition-opacity hover:opacity-100 lg:block">
            GitHub
          </a>
          <a href={LOGIN_URL} className="hidden opacity-70 transition-opacity hover:opacity-100 sm:block">
            Sign in
          </a>
          <a
            href={SIGNUP_URL}
            className={`hidden h-9 items-center rounded-full px-4 font-medium transition-colors sm:inline-flex ${
              dark ? "bg-snow text-night hover:bg-indigo-light" : "bg-ink text-white hover:bg-indigo"
            }`}
          >
            Start free
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(!open)}
            className="-mr-2 flex h-11 w-11 items-center justify-center md:hidden"
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span aria-hidden="true" className="relative block h-3 w-6">
              <span className={`absolute left-0 h-[1.5px] w-6 bg-current transition-transform duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-[1.5px] w-6 bg-current transition-transform duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 h-[calc(100dvh-64px)] overflow-y-auto bg-paper md:hidden"
          >
            <ul className="wrap pt-6">
              {[...LINKS, { label: "GitHub", href: GITHUB_URL }, { label: "Sign in", href: LOGIN_URL }].map((l, i) => (
                <motion.li
                  key={l.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="border-b border-mist"
                >
                  <a href={l.href} onClick={() => setOpen(false)} className="head block py-4 text-[34px]">
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="wrap pb-10 pt-8">
              <a href={SIGNUP_URL} className="btn btn-ink w-full justify-center">
                Start free
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
