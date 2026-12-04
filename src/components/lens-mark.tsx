"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

// What the lens reads out as it moves: one request at a time.
const SEEN = [
  "GET /orders/{id} 200 19ms",
  "GET /search 200 41ms",
  "POST /cart/items 201 33ms",
  "POST /payments/charge 500 7,658ms",
  "GET /users/me 200 12ms",
  "PUT /inventory/{sku} 200 57ms",
  "GET /checkout 504 6,070ms",
  "GET /products/{id} 200 24ms",
  "POST /sessions 201 38ms",
  "POST /webhooks/stripe 502 7,247ms",
];

/**
 * The name at full width, barely there, with a lens drifting over it: inside
 * the lens the letters are solid, and a readout beside it names the request it
 * is looking at. Near a mouse it goes where the pointer goes.
 */
export function LensMark() {
  const ref = useRef<HTMLDivElement>(null);
  const tag = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    const label = tag.current;
    if (!el || !label) return;
    let w = el.clientWidth;
    let h = el.clientHeight;
    let x = w * 0.2;
    let y = h * 0.5;
    let pointer: [number, number] | null = null;
    let frame = 0;
    let last = 0;
    let seen = 0;
    let read = 0;

    const place = () => {
      el.style.setProperty("--lx", `${x}px`);
      el.style.setProperty("--ly", `${y}px`);
      // The readout hangs off the ring, on whichever side has room.
      el.toggleAttribute("data-flip", x > w * 0.62);
    };
    const show = () => {
      const line = SEEN[seen % SEEN.length];
      label.textContent = line;
      el.toggleAttribute("data-bad", / 5\d\d /.test(line));
    };
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      const t = now / 1000;
      // Left alone it wanders: a slow sweep with an uneven bob, never a straight line.
      const tx = pointer ? pointer[0] : w * (0.5 + 0.43 * Math.sin(t * 0.33));
      const ty = pointer ? pointer[1] : h * (0.5 + 0.2 * Math.sin(t * 0.83 + 1) + 0.08 * Math.sin(t * 1.9));
      const k = 1 - Math.exp(-dt * (pointer ? 9 : 3));
      x += (tx - x) * k;
      y += (ty - y) * k;
      place();
      if (now - read > 1300) {
        read = now;
        seen += 1;
        show();
      }
      frame = requestAnimationFrame(tick);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      const px = e.clientX - r.left;
      const py = e.clientY - r.top;
      const near = px > -60 && px < r.width + 60 && py > -90 && py < r.height + 60;
      pointer = near ? [Math.max(0, Math.min(r.width, px)), Math.max(r.height * 0.1, Math.min(r.height * 0.9, py))] : null;
    };
    const size = new ResizeObserver(() => {
      w = el.clientWidth;
      h = el.clientHeight;
      if (reduced) {
        x = w * 0.2;
        y = h * 0.5;
        place();
      }
    });
    size.observe(el);
    place();
    show();
    if (reduced) return () => size.disconnect();

    // Only runs while the footer is on screen.
    const view = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    view.observe(el);
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      view.disconnect();
      window.removeEventListener("pointermove", move);
    };
  }, [reduced]);

  return (
    <div ref={ref} role="img" aria-label="APILens" className="lensmark relative w-full select-none">
      <div aria-hidden="true" className="word ghost">
        APILens
      </div>
      <div aria-hidden="true" className="lit absolute inset-0">
        <div className="word">APILens</div>
      </div>
      <span aria-hidden="true" className="ring" />
      <span aria-hidden="true" ref={tag} className="tag font-mono" />
    </div>
  );
}
