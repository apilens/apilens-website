"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

const ROWS = [
  ["GET /v1/products/{id} 200 38 ms", "POST /v1/checkout 201 412 ms", "GET /v1/search 200 96 ms", "POST /v1/auth/token 401 12 ms", "GET /v1/orders/{id} 200 64 ms", "PUT /v1/cart/items 200 51 ms"],
  ["POST /v1/payments/{id}/capture 500 2,841 ms", "GET /v1/inventory 200 23 ms", "DELETE /v1/sessions/{id} 204 9 ms", "POST /v1/orders 422 31 ms", "GET /v1/customers/{id} 200 47 ms", "PATCH /v1/orders/{id} 200 88 ms"],
];

/** Two lines of request log that slide past each other as the page scrolls. */
export function Ticker() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const a = useTransform(scrollYProgress, [0, 1], ["2%", "-28%"]);
  const b = useTransform(scrollYProgress, [0, 1], ["-30%", "0%"]);

  return (
    <div ref={ref} aria-hidden="true" className="overflow-hidden border-y border-mist py-[clamp(28px,5vw,64px)]">
      {ROWS.map((row, i) => (
        <motion.div
          key={i}
          style={reduced ? undefined : { x: i === 0 ? a : b }}
          className="head flex w-max gap-[1.2em] whitespace-nowrap text-[clamp(40px,7.2vw,112px)] leading-[1.12]"
        >
          {[...row, ...row].map((r, j) => {
            const bad = / [45]\d\d /.test(r);
            return (
              <span key={j} className={bad ? "italic text-indigo-ink" : j % 2 ? "text-ink" : "text-mist"}>
                {r}
              </span>
            );
          })}
        </motion.div>
      ))}
    </div>
  );
}
