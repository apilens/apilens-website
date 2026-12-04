"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

const PATHS = ["/checkout", "/cart/items", "/orders/{id}", "/search", "/users/me", "/payments/charge", "/inventory/{sku}", "/sessions", "/webhooks/stripe", "/products/{id}"];
const METHODS = ["GET", "POST", "GET", "GET", "PUT", "GET", "POST", "GET"];
// Where the failures hide: [row, position in the row].
const BAD: Record<string, [number, string]> = {
  "0:2": [500, "/payments/charge"],
  "1:0": [502, "/webhooks/stripe"],
  "2:3": [500, "/orders/{id}"],
  "3:1": [504, "/checkout"],
  "4:4": [500, "/cart/items"],
  "4:0": [503, "/inventory/{sku}"],
  "2:1": [500, "/payments/charge"],
};
const ROWS = Array.from({ length: 5 }, (_, r) =>
  Array.from({ length: 14 }, (_, i) => {
    const n = r * 31 + i * 17;
    const bad = BAD[`${r}:${i}`];
    return bad
      ? { method: "POST", path: bad[1], status: bad[0], ms: 3000 + ((n * 137) % 6000), bad: true }
      : { method: METHODS[n % METHODS.length], path: PATHS[(n * 7 + r) % PATHS.length], status: n % 9 === 4 ? 201 : n % 11 === 6 ? 304 : 200, ms: 8 + ((n * 53) % 140), bad: false };
  }),
);

function Lines({ lit }: { lit?: boolean }) {
  return (
    <div className="space-y-3 font-mono text-[12px] leading-[1.4]">
      {ROWS.map((row, r) => (
        <div key={r} className="flex gap-7 whitespace-nowrap" style={{ marginLeft: `${-((r * 67) % 120)}px` }}>
          {row.map((l, i) => (
            <span key={i} className={lit && l.bad ? "font-medium text-indigo-ink" : lit ? "text-ink" : "text-slate"}>
              {l.method} {l.path} <span data-bad={l.bad || undefined}>{l.status}</span> {l.ms.toLocaleString("en-US")}ms
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

/**
 * A wall of requests that all look alike, and a glass that goes from one
 * failure to the next. Under the pointer it goes where you take it.
 */
export function Magnify() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let stops: [number, number][] = [];
    let at = 0;
    let held = false;
    const put = (x: number, y: number) => {
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
    };
    const measure = () => {
      const f = el.getBoundingClientRect();
      stops = [...el.querySelectorAll<HTMLElement>("[data-base] [data-bad]")]
        .map((b): [number, number] => {
          const r = b.getBoundingClientRect();
          return [r.left + r.width / 2 - f.left, r.top + r.height / 2 - f.top];
        })
        .filter(([x]) => x > 120 && x < f.width - 120);
      if (stops.length && !held) put(...stops[at % stops.length]);
    };
    const step = () => {
      if (held || !stops.length) return;
      at = (at + 1) % stops.length;
      put(...stops[at]);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const f = el.getBoundingClientRect();
      held = true;
      el.dataset.held = "";
      put(e.clientX - f.left, e.clientY - f.top);
    };
    const leave = () => {
      held = false;
      delete el.dataset.held;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    const t = reduced ? undefined : setInterval(step, 2100);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      ro.disconnect();
      clearInterval(t);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [reduced]);

  return (
    <div ref={ref} aria-hidden="true" className="magnify relative overflow-x-clip py-24">
      <div data-base>
        <Lines />
      </div>
      <div className="glass absolute inset-0 bg-paper-2 py-24">
        <div className="zoom">
          <Lines lit />
        </div>
      </div>
      <span className="rim" />
    </div>
  );
}
