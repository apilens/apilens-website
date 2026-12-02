"use client";

import { useInView, useReducedMotion } from "motion/react";
import { type ReactNode, useEffect, useRef, useState } from "react";

/**
 * Types `lines` one character at a time once it scrolls into view. With several
 * lines and `loop`, it holds each one, then replaces it with the next.
 * `render` lets the caller colour the text typed so far.
 */
export function Typed({
  lines,
  loop = false,
  speed = 34,
  hold = 2600,
  start = true,
  render,
  className,
  onDone,
}: {
  lines: string[];
  loop?: boolean;
  speed?: number;
  hold?: number;
  start?: boolean;
  render?: (text: string, line: number) => ReactNode;
  className?: string;
  onDone?: () => void;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: !loop, margin: "0px 0px -10% 0px" });
  const reduced = useReducedMotion();
  const [line, setLine] = useState(0);
  const [n, setN] = useState(0);
  const done = useRef(onDone);
  useEffect(() => {
    done.current = onDone;
  }, [onDone]);

  const full = lines[line] ?? "";
  useEffect(() => {
    if (reduced || !inView || !start) return;
    if (n < full.length) {
      // A little jitter so it reads as typing, not a progress bar.
      const t = setTimeout(() => setN(n + 1), speed * (0.6 + Math.random() * 0.9));
      return () => clearTimeout(t);
    }
    done.current?.();
    if (!loop || lines.length < 2) return;
    const t = setTimeout(() => {
      setLine((line + 1) % lines.length);
      setN(0);
    }, hold);
    return () => clearTimeout(t);
  }, [n, full, inView, start, reduced, loop, lines.length, line, speed, hold]);

  const shown = reduced ? full : full.slice(0, n);
  const typing = !reduced && n < full.length;
  return (
    <span ref={ref} className={className} aria-label={full}>
      <span aria-hidden="true">{render ? render(shown, line) : shown}</span>
      {!reduced && <span className="caret" aria-hidden="true" style={typing ? { animation: "none" } : undefined} />}
    </span>
  );
}
