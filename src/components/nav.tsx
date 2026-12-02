"use client";

import Link from "next/link";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { DOCS_URL, GITHUB_URL, LOGIN_URL, SIGNUP_URL } from "@/lib/links";
import { Logo } from "./logo";

const LINKS = [
  { label: "Product", href: "#product" },
  { label: "Open source", href: "#open-source" },
  { label: "Pricing", href: "#pricing" },
  { label: "Docs", href: DOCS_URL },
];

/** A transparent bar that condenses into a glass capsule once the page scrolls. */
export function Nav() {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setSolid(y > 24));

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-3">
      <motion.nav
        aria-label="Main"
        animate={{
          maxWidth: solid ? 980 : 1200,
          backgroundColor: solid ? "rgba(8,11,16,0.72)" : "rgba(8,11,16,0)",
          borderColor: solid ? "rgba(255,255,255,0.10)" : "rgba(255,255,255,0)",
          paddingTop: solid ? 8 : 14,
          paddingBottom: solid ? 8 : 14,
        }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="flex w-full items-center justify-between rounded-full border px-4 backdrop-blur-xl"
      >
        <Link href="/" aria-label="APILens home" className="pl-1">
          <Logo />
        </Link>
        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <li key={l.label}>
              <a href={l.href} className="rounded-full px-3.5 py-2 text-[14px] text-ink-2 transition-colors hover:text-ink">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a href={GITHUB_URL} aria-label="APILens on GitHub" className="hidden rounded-full p-2 text-ink-2 transition-colors hover:text-ink sm:block">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
            </svg>
          </a>
          <a href={LOGIN_URL} className="hidden px-3 text-[14px] text-ink-2 transition-colors hover:text-ink sm:block">
            Sign in
          </a>
          <a href={SIGNUP_URL} className="btn btn-primary !h-9 !px-4 !text-[14px]">
            Start free
          </a>
        </div>
      </motion.nav>
    </header>
  );
}
