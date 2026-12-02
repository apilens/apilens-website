"use client";

import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";

type Row = { id: number; method: string; path: string; status: number; ms: number; consumer: string };

const POOL: Omit<Row, "id">[] = [
  { method: "POST", path: "/v1/checkout", status: 201, ms: 84, consumer: "acme-web" },
  { method: "GET", path: "/v1/orders/{id}", status: 200, ms: 21, consumer: "mobile-ios" },
  { method: "POST", path: "/v1/ai/summarize", status: 200, ms: 1240, consumer: "acme-web" },
  { method: "GET", path: "/v1/products", status: 200, ms: 38, consumer: "partner-shopx" },
  { method: "PUT", path: "/v1/users/{id}", status: 422, ms: 17, consumer: "mobile-android" },
  { method: "POST", path: "/v1/payments/refund", status: 502, ms: 3012, consumer: "billing-svc" },
  { method: "GET", path: "/v1/search", status: 200, ms: 112, consumer: "acme-web" },
  { method: "DELETE", path: "/v1/sessions/{id}", status: 204, ms: 9, consumer: "mobile-ios" },
  { method: "GET", path: "/v1/invoices", status: 200, ms: 64, consumer: "partner-shopx" },
];

const METHOD: Record<string, string> = { GET: "var(--get)", POST: "var(--post)", PUT: "var(--put)", DELETE: "var(--del)" };

function status(s: number) {
  if (s >= 500) return { c: "var(--err)", bg: "rgba(251,113,133,0.12)" };
  if (s >= 400) return { c: "var(--warn)", bg: "rgba(245,184,75,0.12)" };
  return { c: "var(--ok)", bg: "rgba(74,222,128,0.10)" };
}

const SIDEBAR = ["Traffic", "Explore", "Errors", "Traces", "AI calls", "Consumers", "Resources", "Alerts"];

/** 48 points of a plausible weekday request curve, deterministic so SSR and client agree. */
const SERIES = Array.from({ length: 48 }, (_, i) => {
  const day = Math.sin((i / 47) * Math.PI * 1.15 - 0.3);
  return 0.35 + 0.45 * Math.max(day, 0) + 0.08 * Math.sin(i * 1.7) + 0.05 * Math.cos(i * 3.1);
});

function Chart() {
  const W = 560;
  const H = 120;
  const pts = SERIES.map((v, i) => [(i / (SERIES.length - 1)) * W, H - v * H * 0.9] as const);
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="ps-fill" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="rgba(94,234,212,0.28)" />
          <stop offset="1" stopColor="rgba(94,234,212,0)" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map((g) => (
        <line key={g} x1="0" x2={W} y1={H * g} y2={H * g} stroke="rgba(255,255,255,0.05)" />
      ))}
      <path d={`${line} L${W} ${H} L0 ${H} Z`} fill="url(#ps-fill)" />
      <motion.path
        d={line}
        fill="none"
        stroke="var(--lens)"
        strokeWidth="1.5"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2.2, ease: [0.65, 0, 0.35, 1] }}
      />
      <line x1={W * 0.71} x2={W * 0.71} y1="0" y2={H} stroke="rgba(245,184,75,0.5)" strokeDasharray="3 3" />
    </svg>
  );
}

export function ProductShot() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.25"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.5 });
  const rotateX = useTransform(p, [0, 1], [32, 0]);
  const scale = useTransform(p, [0, 1], [0.86, 1]);
  const y = useTransform(p, [0, 1], [80, 0]);
  const glow = useTransform(p, [0, 1], [0.2, 1]);

  const [rows, setRows] = useState<Row[]>(() => POOL.slice(0, 6).map((r, i) => ({ ...r, id: i })));
  useEffect(() => {
    if (reduced) return;
    let n = 6;
    const t = setInterval(() => {
      setRows((prev) => [{ ...POOL[n % POOL.length], id: n++ }, ...prev].slice(0, 6));
    }, 1600);
    return () => clearInterval(t);
  }, [reduced]);

  return (
    <section id="product" className="relative -mt-[22vh] overflow-x-clip px-4 pb-24 [perspective:1600px]">
      <motion.div
        style={reduced ? undefined : { opacity: glow }}
        className="pointer-events-none absolute left-1/2 top-[10%] -z-10 h-[60%] w-[70%] -translate-x-1/2 rounded-full blur-[120px]"
      >
        <div className="h-full w-full rounded-full bg-[radial-gradient(closest-side,rgba(94,234,212,0.22),transparent)]" />
      </motion.div>

      <motion.div
        ref={ref}
        style={reduced ? undefined : { rotateX, scale, y, transformOrigin: "50% 0%" }}
        className="panel mx-auto max-w-[1180px] overflow-hidden rounded-[22px] will-change-transform"
      >
        {/* Window chrome */}
        <div className="flex items-center gap-2 border-b border-line px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          <div className="ml-4 flex items-center gap-2 font-mono text-[12px] text-ink-3">
            <span className="text-ink-2">acme</span>/<span className="text-ink-2">orders-api</span>/
            <span className="chip bg-ok/10 text-ok">production</span>
          </div>
          <div className="ml-auto hidden items-center gap-2 font-mono text-[11px] text-ink-3 sm:flex">
            <span className="live-dot" /> Live
          </div>
        </div>

        <div className="grid grid-cols-[180px_1fr] max-md:grid-cols-1">
          <aside className="border-r border-line p-3 max-md:hidden">
            {SIDEBAR.map((s, i) => (
              <div
                key={s}
                className={`mb-0.5 rounded-lg px-3 py-2 text-[13px] ${i === 0 ? "bg-white/[0.06] text-ink" : "text-ink-3"}`}
              >
                {s}
              </div>
            ))}
          </aside>

          <div className="min-w-0 p-5">
            <div className="flex flex-wrap items-center gap-2 rounded-xl border border-line bg-black/30 px-3 py-2 font-mono text-[12px]">
              <span className="chip bg-white/[0.05] text-ink-2">env = production</span>
              <span className="chip bg-lens/10 text-lens">body.customer.plan = &quot;enterprise&quot;</span>
              <span className="ml-auto text-ink-3">Last 24 hours</span>
            </div>

            <div className="mt-4 grid grid-cols-4 gap-3 max-sm:grid-cols-2">
              {[
                ["Requests", "1.28M", "+12.4%", "text-ok"],
                ["p95 latency", "182 ms", "−18 ms", "text-ok"],
                ["Error rate", "0.42%", "+0.1 pt", "text-warn"],
                ["LLM spend", "$412.08", "38% /summarize", "text-ink-3"],
              ].map(([k, v, d, c]) => (
                <div key={k} className="rounded-xl border border-line bg-white/[0.015] p-3">
                  <div className="text-[11px] text-ink-3">{k}</div>
                  <div className="mt-1 text-[20px] font-semibold tracking-[-0.03em]">{v}</div>
                  <div className={`font-mono text-[11px] ${c}`}>{d}</div>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-xl border border-line bg-white/[0.015] p-3">
              <div className="mb-2 flex items-center justify-between text-[11px] text-ink-3">
                <span>Requests per minute</span>
                <span className="font-mono text-warn">▲ deploy v2.14.0</span>
              </div>
              <div className="h-[120px]">
                <Chart />
              </div>
            </div>

            <div className="mt-4 overflow-hidden rounded-xl border border-line">
              <div className="grid grid-cols-[64px_1fr_64px_72px_120px] gap-3 border-b border-line bg-white/[0.02] px-3 py-2 font-mono text-[11px] text-ink-3 max-sm:grid-cols-[56px_1fr_52px_64px]">
                <span>Method</span>
                <span>Path</span>
                <span>Status</span>
                <span className="text-right">Latency</span>
                <span className="max-sm:hidden">Consumer</span>
              </div>
              <div className="relative h-[216px] overflow-hidden">
                <AnimatePresence initial={false}>
                  {rows.map((r) => {
                    const s = status(r.status);
                    return (
                      <motion.div
                        key={r.id}
                        layout
                        initial={{ opacity: 0, y: -12, backgroundColor: "rgba(94,234,212,0.10)" }}
                        animate={{ opacity: 1, y: 0, backgroundColor: "rgba(94,234,212,0)" }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        className="grid h-9 grid-cols-[64px_1fr_64px_72px_120px] items-center gap-3 border-b border-line/60 px-3 font-mono text-[12px] max-sm:grid-cols-[56px_1fr_52px_64px]"
                      >
                        <span style={{ color: METHOD[r.method] }}>{r.method}</span>
                        <span className="truncate text-ink-2">{r.path}</span>
                        <span>
                          <span className="chip" style={{ color: s.c, background: s.bg }}>
                            {r.status}
                          </span>
                        </span>
                        <span className={`text-right ${r.ms > 1000 ? "text-warn" : "text-ink-2"}`}>
                          {r.ms >= 1000 ? `${(r.ms / 1000).toFixed(2)} s` : `${r.ms} ms`}
                        </span>
                        <span className="truncate text-ink-3 max-sm:hidden">{r.consumer}</span>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
