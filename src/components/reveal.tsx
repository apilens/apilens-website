"use client";

import { useEffect } from "react";

/**
 * Fades each `[data-reveal]` block up once as it scrolls into view. Content is only hidden after
 * this runs (`reveal-ready` on <html>), so without JavaScript everything is simply there.
 */
export function RevealObserver() {
  useEffect(() => {
    const root = document.documentElement;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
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
    // Anything already on screen shows at once; only what is below the fold waits to reveal.
    for (const el of els) {
      if (el.getBoundingClientRect().top < window.innerHeight) el.dataset.visible = "";
      else io.observe(el);
    }
    root.classList.add("reveal-ready");
    return () => io.disconnect();
  }, []);
  return null;
}
