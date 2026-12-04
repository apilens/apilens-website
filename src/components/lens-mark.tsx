"use client";

import { useRef } from "react";

const PATHS = ["/checkout", "/cart/items", "/orders/{id}", "/search", "/users/me", "/payments/charge", "/inventory/{sku}", "/sessions", "/webhooks/stripe", "/products/{id}"];
const METHODS = ["GET", "POST", "GET", "GET", "PUT", "GET", "POST", "GET"];
// What the lens is looking at: eight rows of traffic, a failure every so often.
const ROWS = Array.from({ length: 8 }, (_, r) =>
  Array.from({ length: 12 }, (_, i) => {
    const n = r * 31 + i * 17;
    const bad = (r * 5 + i * 3) % 13 === 4;
    return {
      text: `${bad ? "POST" : METHODS[n % METHODS.length]} ${PATHS[(n * 7 + r) % PATHS.length]} ${bad ? 500 : n % 9 === 4 ? 201 : 200} ${bad ? "7,658" : 8 + ((n * 53) % 140)}ms`,
      bad,
    };
  }),
);

/**
 * The wordmark at full width, barely there, with a lens passing over it: inside
 * the lens the letters are solid and the traffic behind them shows. The lens sweeps on its own until the pointer
 * takes it.
 */
export function LensMark() {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.dataset.held = "";
    el.style.setProperty("--lx", `${((e.clientX - r.left) / r.width) * 100}%`);
  };
  return (
    // Artwork is 9241 x 1434.
    <div ref={ref} role="img" aria-label="APILens" onPointerMove={move} className="lensmark relative aspect-[9241/1434] w-full touch-pan-y">
      <div className="ghost absolute inset-0" />
      <div className="lit absolute inset-0">
        <div className="lines absolute inset-0 flex flex-col justify-between overflow-hidden font-mono leading-none text-slate max-sm:hidden">
          {ROWS.map((row, r) => (
            <div key={r} className="flex gap-[2em] whitespace-nowrap" style={{ marginLeft: `${-((r * 5) % 9)}em` }}>
              {row.map((l, i) => (
                <span key={i} className={l.bad ? "font-medium text-indigo-ink" : undefined}>
                  {l.text}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className="ink absolute inset-0" />
      </div>
      <span aria-hidden="true" className="ring" />
    </div>
  );
}
