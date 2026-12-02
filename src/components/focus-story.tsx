"use client";

import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "motion/react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { Reveal } from "./reveal";

const EASE = [0.16, 1, 0.3, 1] as const;

/* ── Visuals ─────────────────────────────────────────────────────────────── */

function CaptureVisual() {
  const lines = [
    ["POST", "/v1/checkout", "201", "84 ms"],
    ["GET", "/v1/orders/8812", "200", "21 ms"],
    ["POST", "/v1/ai/summarize", "200", "1.24 s"],
    ["POST", "/v1/payments/refund", "502", "3.01 s"],
    ["GET", "/v1/products", "200", "38 ms"],
    ["PUT", "/v1/users/2207", "422", "17 ms"],
    ["GET", "/v1/search?q=lens", "200", "112 ms"],
    ["DELETE", "/v1/sessions/a8f3", "204", "9 ms"],
  ];
  return (
    <div className="flex h-full flex-col gap-4">
      <div className="rounded-xl border border-line bg-black/40 p-4 font-mono text-[13px] leading-6">
        <div className="text-ink-3"># main.py</div>
        <div>
          <span className="text-[#c4b5fd]">from</span> apilens.fastapi <span className="text-[#c4b5fd]">import</span> ApiLensMiddleware
        </div>
        <div className="mt-2">
          app.<span className="text-lens">add_middleware</span>(ApiLensMiddleware, api_key=<span className="text-[#fcd34d]">&quot;apilens_…&quot;</span>)
        </div>
      </div>
      <div className="relative flex-1 overflow-hidden rounded-xl border border-line bg-black/20">
        {lines.map((l, i) => (
          <motion.div
            key={l[1]}
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.15 + i * 0.12 }}
            className="grid grid-cols-[52px_1fr_44px_60px] items-center gap-3 border-b border-line/60 px-4 py-2.5 font-mono text-[12px]"
          >
            <span className="text-[var(--get)]">{l[0]}</span>
            <span className="truncate text-ink-2">{l[1]}</span>
            <span className={l[2].startsWith("5") ? "text-err" : l[2].startsWith("4") ? "text-warn" : "text-ok"}>{l[2]}</span>
            <span className="text-right text-ink-3">{l[3]}</span>
          </motion.div>
        ))}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0a0d12] to-transparent" />
      </div>
    </div>
  );
}

function SearchVisual() {
  const q = 'body.customer.plan = "enterprise" and status >= 500';
  const [n, setN] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setN((v) => (v >= q.length ? v : v + 1)), 32);
    return () => clearInterval(t);
  }, []);
  const done = n >= q.length;
  return (
    <div className="flex h-full flex-col gap-4">
      <div className="flex items-center gap-3 rounded-xl border border-lens/30 bg-black/40 px-4 py-3 font-mono text-[13px] shadow-[0_0_0_4px_rgba(94,234,212,0.06)]">
        <span className="text-ink-3">⌕</span>
        <span className="text-ink">
          {q.slice(0, n)}
          <span className="caret" />
        </span>
      </div>
      <div className="flex items-baseline justify-between px-1">
        <motion.span
          key={done ? "done" : "all"}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[28px] font-semibold tracking-[-0.03em]"
        >
          {done ? "37" : "1,284,113"}
          <span className="ml-2 text-[13px] font-normal text-ink-3">requests</span>
        </motion.span>
        <span className="font-mono text-[11px] text-ink-3">bloom-indexed · 41 ms</span>
      </div>
      <div className="flex-1 overflow-hidden rounded-xl border border-line">
        {["/v1/payments/refund", "/v1/checkout", "/v1/payments/refund", "/v1/invoices/export"].map((p, i) => (
          <motion.div
            key={`${p}-${i}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: done ? 1 : 0.15 }}
            transition={{ duration: 0.5, delay: done ? i * 0.08 : 0 }}
            className="border-b border-line/60 px-4 py-2.5 font-mono text-[12px]"
          >
            <div className="flex justify-between">
              <span className="text-ink-2">POST {p}</span>
              <span className="text-err">{i === 3 ? 500 : 502}</span>
            </div>
            <div className="mt-1 truncate text-[11px] text-ink-3">
              {"{"} &quot;customer&quot;: {"{"} &quot;id&quot;: &quot;cus_{8812 + i * 97}&quot;, <span className="rounded bg-lens/15 px-1 text-lens">&quot;plan&quot;: &quot;enterprise&quot;</span> {"}"} … {"}"}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function TraceVisual() {
  const spans = [
    { name: "POST /v1/checkout", svc: "orders-api", start: 0, dur: 100, c: "var(--lens)" },
    { name: "SELECT orders", svc: "postgres", start: 6, dur: 12, c: "#a5b4fc" },
    { name: "Reserve stock", svc: "inventory · gRPC", start: 20, dur: 22, c: "#a5b4fc" },
    { name: "POST /charge", svc: "payments-api", start: 44, dur: 52, c: "var(--err)" },
    { name: "POST /v1/payment_intents", svc: "stripe", start: 48, dur: 46, c: "var(--err)" },
    { name: "Publish order.created", svc: "kafka", start: 96, dur: 3, c: "#a5b4fc" },
  ];
  return (
    <div className="flex h-full flex-col rounded-xl border border-line bg-black/25 p-4">
      <div className="mb-3 flex justify-between font-mono text-[11px] text-ink-3">
        <span>trace 4bf92f3577b34da6</span>
        <span>3.12 s · 6 spans · 4 services</span>
      </div>
      <div className="flex-1 space-y-2.5">
        {spans.map((s, i) => (
          <div key={s.name} className="grid grid-cols-[150px_1fr] items-center gap-3">
            <div className="truncate text-[12px]" style={{ paddingLeft: i === 0 ? 0 : i === 4 ? 24 : 12 }}>
              <div className="truncate text-ink">{s.name}</div>
              <div className="truncate font-mono text-[10px] text-ink-3">{s.svc}</div>
            </div>
            <div className="relative h-6 rounded bg-white/[0.03]">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.2 + i * 0.12 }}
                className="absolute inset-y-1 origin-left rounded"
                style={{ left: `${s.start}%`, width: `${s.dur}%`, background: s.c, opacity: 0.85 }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FixVisual() {
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="rounded-xl border border-err/30 bg-err/[0.05] p-4">
        <div className="flex items-center gap-2">
          <span className="chip bg-err/15 text-err">New issue</span>
          <span className="font-mono text-[11px] text-ink-3">first seen 4 min after deploy v2.14.0</span>
        </div>
        <div className="mt-3 text-[17px] font-medium tracking-[-0.02em]">TimeoutError: upstream payments timed out after 3000 ms</div>
        <div className="mt-2 flex gap-4 font-mono text-[11px] text-ink-3">
          <span>214 events</span>
          <span>37 enterprise customers</span>
          <span>POST /v1/payments/refund</span>
        </div>
      </div>
      <div className="flex-1 overflow-hidden rounded-xl border border-line bg-black/40 font-mono text-[12px] leading-6">
        {[
          ["84", "    async def refund(self, charge_id: str) -> Refund:"],
          ["85", "        body = {\"charge\": charge_id}"],
          ["86", "        async with self.http.post("],
          ["87", "            \"/v1/refunds\", json=body,"],
          ["88", "            timeout=3.0,  # was 30.0 before v2.14.0"],
          ["89", "        ) as resp:"],
        ].map(([n, code]) => (
          <motion.div
            key={n}
            initial={false}
            animate={n === "88" ? { backgroundColor: "rgba(251,113,133,0.14)" } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex gap-4 px-4"
          >
            <span className="w-6 text-right text-ink-3">{n}</span>
            <span className={n === "88" ? "text-ink" : "text-ink-2"}>{code}</span>
          </motion.div>
        ))}
        <div className="px-4 pt-2 text-[11px] text-ink-3">payments/client.py · locals: charge_id=&quot;ch_3Q…&quot;, timeout=3.0</div>
      </div>
    </div>
  );
}

const STEPS: { key: string; title: string; body: string; visual: ReactNode }[] = [
  {
    key: "capture",
    title: "Capture every request",
    body: "One middleware for FastAPI, Django, Express, Spring and more, or any OpenTelemetry exporter. Method, route, status, latency, consumer, headers and bodies, sent from a background thread that never blocks your handler.",
    visual: <CaptureVisual />,
  },
  {
    key: "search",
    title: "Search any field, even inside bodies",
    body: "Every JSON field becomes searchable without a schema: body.customer.plan, response.error.code, query.page. Fields are indexed with bloom filters in ClickHouse, so search stays fast as your traffic grows.",
    visual: <SearchVisual />,
  },
  {
    key: "trace",
    title: "Follow it through every service",
    body: "Each request carries its distributed trace. See where the time went, which downstream call failed, and the database query that ran slow, on one waterfall.",
    visual: <TraceVisual />,
  },
  {
    key: "fix",
    title: "See the error, the line, the deploy",
    body: "Exceptions group into issues with the stack trace, the line, and the deploy that introduced them. Errors are never sampled, so the one that matters is always there.",
    visual: <FixVisual />,
  },
];

/* ── Section ─────────────────────────────────────────────────────────────── */

export function FocusStory() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.min(STEPS.length - 1, Math.floor(v * STEPS.length))));

  return (
    <section aria-labelledby="how" className="relative">
      <div className="mx-auto max-w-[1180px] px-6 pt-24">
        <Reveal>
          <p className="eyebrow">How it works</p>
          <h2 id="how" className="display mt-4 max-w-[760px] text-[clamp(36px,5vw,64px)]">
            From a blur of traffic to the exact line that broke.
          </h2>
        </Reveal>
      </div>

      {/* Wide screens: one pinned stage, four steps scrolled through. */}
      <div ref={ref} className="relative hidden h-[400vh] md:block">
        <div className="sticky top-0 flex h-[100svh] items-center">
          <div className="mx-auto grid w-full max-w-[1180px] grid-cols-[1fr_1.25fr] gap-14 px-6">
            <div className="flex">
              <div className="relative mr-8 w-px bg-line">
                <motion.div style={{ scaleY: bar }} className="absolute inset-0 origin-top bg-gradient-to-b from-lens to-lens-2" />
              </div>
              <ol className="flex flex-col justify-center gap-7">
                {STEPS.map((s, i) => (
                  <li key={s.key}>
                    <div className="flex items-baseline gap-4">
                      <span className={`font-mono text-[12px] transition-colors duration-500 ${i === active ? "text-lens" : "text-ink-3"}`}>
                        0{i + 1}
                      </span>
                      <h3
                        className={`text-[clamp(20px,2vw,26px)] font-medium tracking-[-0.03em] transition-colors duration-500 ${
                          i === active ? "text-ink" : "text-ink-3"
                        }`}
                      >
                        {s.title}
                      </h3>
                    </div>
                    <motion.div
                      initial={false}
                      animate={{ height: i === active ? "auto" : 0, opacity: i === active ? 1 : 0 }}
                      transition={{ duration: 0.6, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="lede max-w-[420px] pl-9 pt-3 !text-[15px]">{s.body}</p>
                    </motion.div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="panel relative h-[min(560px,70svh)] overflow-hidden rounded-[22px] p-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={STEPS[active].key}
                  initial={reduced ? false : { opacity: 0, filter: "blur(14px)", scale: 1.04 }}
                  animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
                  exit={reduced ? undefined : { opacity: 0, filter: "blur(10px)", scale: 0.98 }}
                  transition={{ duration: 0.55, ease: EASE }}
                  className="h-full"
                >
                  {STEPS[active].visual}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Narrow screens: the steps one after another. */}
      <div className="space-y-16 px-6 py-16 md:hidden">
        {STEPS.map((s, i) => (
          <Reveal key={s.key}>
            <span className="font-mono text-[12px] text-lens">0{i + 1}</span>
            <h3 className="mt-2 text-[24px] font-medium tracking-[-0.03em]">{s.title}</h3>
            <p className="lede mt-3 !text-[15px]">{s.body}</p>
            <div className="panel mt-6 h-[420px] overflow-hidden rounded-[18px] p-4">{s.visual}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
