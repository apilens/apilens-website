"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { type CSSProperties, type ReactNode, useRef } from "react";

const SHAPES = {
  // A quick loop that overshoots where it started, the way a pen does.
  circle: "M 28 52 C 20 18, 92 4, 148 12 C 196 20, 198 70, 150 86 C 96 104, 14 96, 12 58 C 10 30, 60 10, 112 10",
  underline: "M 4 58 C 46 44, 96 66, 140 50 S 186 46, 196 54",
  // Curves in from the bottom left and lands on the top right.
  arrow: "M 8 92 C 40 96, 120 84, 180 16",
  arrowHead: "M 150 20 L 182 14 L 172 46",
  bracket: "M 150 6 C 60 4, 60 40, 20 50 C 60 60, 60 96, 150 94",
} as const;

/**
 * A pen mark drawn over whatever it is placed on: it draws itself the first time
 * it scrolls into view. Position and size it with `style` (percentages of the
 * parent work best). `flip` mirrors arrows and brackets.
 */
export function Mark({
  shape,
  style,
  delay = 0,
  flip,
  className,
}: {
  shape: "circle" | "underline" | "arrow" | "bracket";
  style: CSSProperties;
  delay?: number;
  flip?: "x" | "y" | "xy";
  className?: string;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -18% 0px" });
  const reduced = useReducedMotion();
  const on = inView || reduced;
  const sx = flip === "x" || flip === "xy" ? -1 : 1;
  const sy = flip === "y" || flip === "xy" ? -1 : 1;
  const draw = (d: number, dur: number) => ({
    initial: reduced ? false : ({ pathLength: 0, opacity: 0 } as const),
    animate: on ? { pathLength: 1, opacity: 1 } : undefined,
    transition: { pathLength: { duration: dur, ease: [0.6, 0, 0.3, 1] as const, delay: d }, opacity: { duration: 0.01, delay: d } },
  });
  return (
    <svg
      ref={ref}
      viewBox="0 0 200 100"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none absolute overflow-visible text-indigo-ink [.night_&]:text-indigo-light ${className ?? ""}`}
      style={{ ...style, transform: `scale(${sx}, ${sy})` }}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <motion.path d={SHAPES[shape]} vectorEffect="non-scaling-stroke" {...draw(delay, shape === "circle" ? 0.9 : 0.6)} />
      {shape === "arrow" && <motion.path d={SHAPES.arrowHead} vectorEffect="non-scaling-stroke" {...draw(delay + 0.55, 0.25)} />}
    </svg>
  );
}

/** A handwritten note that is revealed left to right, as if being written. */
export function Note({
  children,
  style,
  delay = 0,
  rotate = -3,
  className,
}: {
  children: ReactNode;
  style?: CSSProperties;
  delay?: number;
  rotate?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -18% 0px" });
  const reduced = useReducedMotion();
  return (
    <span ref={ref} className={`hand pointer-events-none absolute block whitespace-nowrap ${className ?? ""}`} style={{ ...style, rotate: `${rotate}deg` }}>
      <motion.span
        className="block"
        initial={reduced ? false : { clipPath: "inset(-20% 100% -20% 0)" }}
        animate={inView || reduced ? { clipPath: "inset(-20% -5% -20% 0)" } : undefined}
        transition={{ duration: 0.9, ease: "linear", delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}
