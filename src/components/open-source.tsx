"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { GITHUB_URL } from "@/lib/links";
import { Typed } from "./typed";

// Drawn by hand on purpose: the boxes wobble and the corners overshoot.
const STROKES: { d: string; at: number; dur?: number }[] = [
  // your API
  { d: "M 22 152 C 70 147, 130 150, 172 153 C 175 180, 171 215, 174 243 C 120 247, 70 243, 20 245 C 17 215, 22 185, 22 150", at: 0 },
  // arrow to apilens
  { d: "M 184 198 C 205 190, 225 204, 250 196", at: 0.5, dur: 0.4 },
  { d: "M 238 186 L 252 196 L 239 208", at: 0.85, dur: 0.2 },
  // apilens
  { d: "M 264 118 C 320 112, 380 116, 428 119 C 432 170, 427 230, 430 282 C 370 287, 320 282, 262 285 C 258 230, 265 170, 264 116", at: 1.0, dur: 0.9 },
  { d: "M 264 163 C 320 159, 380 164, 429 161", at: 1.7, dur: 0.35 },
  // arrows to the stores
  { d: "M 440 168 C 462 150, 478 128, 498 112", at: 2.0, dur: 0.4 },
  { d: "M 484 110 L 500 110 L 498 126", at: 2.35, dur: 0.2 },
  { d: "M 440 236 C 462 252, 478 276, 498 292", at: 2.1, dur: 0.4 },
  { d: "M 498 277 L 500 293 L 484 294", at: 2.45, dur: 0.2 },
  // ClickHouse cylinder
  { d: "M 512 62 C 512 48, 618 48, 618 62 C 618 76, 512 76, 512 62 L 513 132 C 514 148, 617 148, 618 132 L 618 62", at: 2.6, dur: 0.8 },
  // Postgres cylinder
  { d: "M 512 262 C 512 248, 618 248, 618 262 C 618 276, 512 276, 512 262 L 513 332 C 514 348, 617 348, 618 332 L 618 262", at: 2.8, dur: 0.8 },
];

const LABELS: { x: number; y: number; text: string; size: number; at: number; anchor?: "middle" | "start"; dim?: boolean }[] = [
  { x: 97, y: 195, text: "your API", size: 30, at: 0.3, anchor: "middle" },
  { x: 97, y: 222, text: "+ the SDK", size: 22, at: 0.4, anchor: "middle", dim: true },
  { x: 346, y: 150, text: "apilens", size: 32, at: 1.5, anchor: "middle" },
  { x: 346, y: 200, text: "ingest", size: 24, at: 1.9, anchor: "middle", dim: true },
  { x: 346, y: 230, text: "query", size: 24, at: 2.0, anchor: "middle", dim: true },
  { x: 346, y: 260, text: "dashboard", size: 24, at: 2.1, anchor: "middle", dim: true },
  { x: 565, y: 112, text: "ClickHouse", size: 24, at: 3.1, anchor: "middle" },
  { x: 565, y: 176, text: "requests, traces, logs", size: 20, at: 3.3, anchor: "middle", dim: true },
  { x: 565, y: 312, text: "Postgres", size: 24, at: 3.3, anchor: "middle" },
  { x: 565, y: 376, text: "accounts, settings", size: 20, at: 3.5, anchor: "middle", dim: true },
  { x: 346, y: 318, text: "one Go binary", size: 26, at: 2.4, anchor: "middle" },
];

function Sketch() {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  const reduced = useReducedMotion();
  const on = inView || reduced;
  return (
    <svg
      ref={ref}
      viewBox="0 0 640 400"
      role="img"
      aria-label="Your API with the SDK sends to one APILens binary, which stores requests, traces and logs in ClickHouse and accounts and settings in Postgres"
      className="h-auto w-full overflow-visible"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {STROKES.map((s, i) => (
        <motion.path
          key={i}
          d={s.d}
          stroke={i >= 3 && i <= 4 ? "var(--indigo-light)" : "var(--snow)"}
          strokeWidth={2.2}
          initial={reduced ? false : { pathLength: 0, opacity: 0 }}
          animate={on ? { pathLength: 1, opacity: 1 } : undefined}
          transition={{ pathLength: { duration: (s.dur ?? 0.7) * 0.6, delay: s.at * 0.45, ease: [0.6, 0, 0.3, 1] }, opacity: { duration: 0.01, delay: s.at * 0.45 } }}
        />
      ))}
      {LABELS.map((l) => (
        <motion.text
          key={l.text}
          x={l.x}
          y={l.y}
          textAnchor={l.anchor}
          fontSize={l.size}
          fill={l.dim ? "var(--snow-2)" : "var(--snow)"}
          style={{ fontFamily: "var(--font-pen), cursive" }}
          initial={reduced ? false : { opacity: 0 }}
          animate={on ? { opacity: 1 } : undefined}
          transition={{ duration: 0.3, delay: l.at * 0.45 }}
        >
          {l.text}
        </motion.text>
      ))}
    </svg>
  );
}

/** Self-hosting: the claim, the command, and the whole architecture in one sketch. */
export function OpenSource() {
  return (
    <section id="open-source" data-tone="night" aria-labelledby="oss-h" className="night border-t border-mist">
      <div className="wrap grid items-center gap-x-16 gap-y-14 py-[clamp(80px,11vw,170px)] lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="label">Open source · MIT</p>
          <h2 id="oss-h" className="head mt-5 text-[clamp(40px,5.4vw,84px)]">
            One binary. <em>Your</em> servers.
          </h2>
          <p className="body-lg mt-6 max-w-[480px]">
            Request bodies are exactly the data your security team will not send to a vendor. So keep them: the APILens you host is
            the APILens we host, the same code, every feature, no licence key.
          </p>
          <p className="mt-9 max-w-[480px] rounded-[12px] border border-night-line bg-night-2 px-5 py-4 font-mono text-[14px] text-snow">
            <span className="select-none text-indigo-light">$ </span>
            <Typed lines={["docker compose up -d --wait"]} speed={28} />
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={GITHUB_URL} className="btn btn-ink">
              View on GitHub <span className="arr">→</span>
            </a>
          </div>
        </div>
        <Sketch />
      </div>
    </section>
  );
}
