"use client";

import { motion } from "motion/react";
import type { PointerEvent, ReactNode } from "react";
import { Reveal } from "./reveal";

const EASE = [0.16, 1, 0.3, 1] as const;

function track(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

function Card({
  id,
  className = "",
  kicker,
  title,
  body,
  children,
}: {
  id?: string;
  className?: string;
  kicker: string;
  title: string;
  body: string;
  children: ReactNode;
}) {
  return (
    <article id={id} onPointerMove={track} className={`spot flex flex-col p-6 ${className}`}>
      <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-3">{kicker}</p>
      <h3 className="mt-3 text-[21px] font-medium tracking-[-0.03em]">{title}</h3>
      <p className="mt-2 max-w-[440px] text-[14px] leading-6 text-ink-2">{body}</p>
      <div className="mt-6 flex-1">{children}</div>
    </article>
  );
}

function Grow({ pct, color, delay }: { pct: number; color: string; delay: number }) {
  return (
    <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/[0.05]">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${pct}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: EASE, delay }}
        className="h-full rounded-full"
        style={{ background: color }}
      />
    </div>
  );
}

function AiCost() {
  const rows = [
    ["/v1/ai/summarize", 158.2, "4.1M tok"],
    ["/v1/chat", 96.4, "2.6M tok"],
    ["/v1/ai/classify", 41.7, "1.9M tok"],
    ["/v1/embed", 12.3, "8.8M tok"],
  ] as const;
  return (
    <div className="space-y-3.5">
      {rows.map(([p, usd, tok], i) => (
        <div key={p} className="flex items-center gap-4 font-mono text-[12px]">
          <span className="w-[130px] truncate text-ink-2">{p}</span>
          <Grow pct={(usd / 158.2) * 100} color="linear-gradient(90deg,#5eead4,#22d3ee)" delay={i * 0.1} />
          <span className="w-[64px] text-right text-ink">${usd.toFixed(2)}</span>
          <span className="w-[64px] text-right text-ink-3 max-sm:hidden">{tok}</span>
        </div>
      ))}
    </div>
  );
}

function NeverSampled() {
  // 12 × 6 requests, sampled at 10%: most fade out, every error stays.
  const cells = Array.from({ length: 72 }, (_, i) => ({ err: [7, 22, 31, 50, 63].includes(i), kept: i % 10 === 3 }));
  return (
    <div>
      <div className="grid grid-cols-12 gap-1.5">
        {cells.map((c, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 1 }}
            whileInView={{ opacity: c.err ? 1 : c.kept ? 0.9 : 0.12 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 + (i % 12) * 0.03 }}
            className="aspect-square rounded-[4px]"
            style={{ background: c.err ? "var(--err)" : "var(--lens)", boxShadow: c.err ? "0 0 12px rgba(251,113,133,0.6)" : undefined }}
          />
        ))}
      </div>
      <div className="mt-4 flex justify-between font-mono text-[11px] text-ink-3">
        <span>sample rate 10%</span>
        <span className="text-err">errors kept 5 / 5</span>
      </div>
    </div>
  );
}

function Consumers() {
  return (
    <div className="divide-y divide-line rounded-xl border border-line font-mono text-[12px]">
      {[
        ["partner-shopx", "412k", "0.1%"],
        ["mobile-ios", "388k", "0.3%"],
        ["acme-web", "301k", "2.4%"],
      ].map(([n, r, e]) => (
        <div key={n} className="flex items-center justify-between px-3 py-2.5">
          <span className="text-ink-2">{n}</span>
          <span className="text-ink-3">{r}</span>
          <span className={e === "2.4%" ? "text-warn" : "text-ok"}>{e}</span>
        </div>
      ))}
    </div>
  );
}

function Resources() {
  const lines = [
    { name: "orders-api-7c9f · pod", d: "M0 30 C20 28 30 22 50 24 S80 30 100 18 S140 10 160 14 S190 22 200 20", c: "var(--lens)" },
    { name: "orders-api-2b1d · pod", d: "M0 34 C20 32 40 34 60 30 S100 26 120 28 S170 34 200 30", c: "#a5b4fc" },
    { name: "orders-api-91aa · pod", d: "M0 26 C30 24 50 12 70 8 S110 6 130 10 S180 4 200 2", c: "var(--warn)" },
  ];
  return (
    <div className="space-y-3">
      {lines.map((l, i) => (
        <div key={l.name} className="flex items-center gap-3">
          <span className="w-[150px] truncate font-mono text-[11px] text-ink-3">{l.name}</span>
          <svg viewBox="0 0 200 40" className="h-8 flex-1" preserveAspectRatio="none" aria-hidden="true">
            <motion.path
              d={l.d}
              fill="none"
              stroke={l.c}
              strokeWidth="1.5"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.6, ease: EASE, delay: i * 0.15 }}
            />
          </svg>
        </div>
      ))}
      <p className="font-mono text-[11px] text-warn">91aa: memory at 94% of limit, OOM likely</p>
    </div>
  );
}

function Deploys() {
  return (
    <svg viewBox="0 0 300 90" className="h-[110px] w-full" aria-hidden="true">
      <motion.path
        d="M0 60 L40 58 L80 61 L120 57 L150 59 L160 30 L190 26 L220 28 L230 58 L260 60 L300 58"
        fill="none"
        stroke="var(--lens)"
        strokeWidth="1.5"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.8, ease: EASE }}
      />
      {[
        [155, "v2.14.0"],
        [226, "v2.14.1"],
      ].map(([x, v]) => (
        <g key={v as string}>
          <line x1={x} x2={x} y1="8" y2="82" stroke="rgba(245,184,75,0.6)" strokeDasharray="3 3" />
          <text x={(x as number) + 4} y="14" fill="var(--warn)" fontSize="9" fontFamily="var(--font-geist-mono)">
            {v}
          </text>
        </g>
      ))}
    </svg>
  );
}

function Alerts() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: EASE, delay: 0.3 }}
      className="rounded-xl border border-warn/30 bg-warn/[0.05] p-4"
    >
      <div className="flex items-center gap-2 font-mono text-[11px] text-warn">
        <span className="h-1.5 w-1.5 rounded-full bg-warn" /> Firing · 6 min
      </div>
      <p className="mt-2 text-[14px] text-ink">p95 latency above 500 ms on POST /v1/checkout</p>
      <p className="mt-1 font-mono text-[11px] text-ink-3">production · orders-api · 612 ms now</p>
    </motion.div>
  );
}

export function Bento() {
  return (
    <section aria-labelledby="features" className="mx-auto max-w-[1180px] px-6 py-28">
      <Reveal>
        <p className="eyebrow">Everything about your API</p>
        <h2 id="features" className="display mt-4 max-w-[820px] text-[clamp(36px,5vw,64px)]">
          Not just whether it is up. Who calls it, what it costs, and what changed.
        </h2>
      </Reveal>

      <div className="mt-14 grid grid-cols-6 gap-4 max-lg:grid-cols-2 max-sm:grid-cols-1">
        <Reveal className="col-span-4 max-lg:col-span-2 max-sm:col-span-1">
          <Card
            id="ai"
            className="h-full"
            kicker="AI calls"
            title="What every LLM call costs, by endpoint and customer"
            body="Tokens in and out, latency and cost per model, attributed to the endpoint and the consumer that triggered it. Never sampled."
          >
            <AiCost />
          </Card>
        </Reveal>
        <Reveal className="col-span-2 max-lg:col-span-1 max-sm:col-span-1" delay={0.08}>
          <Card
            className="h-full"
            kicker="Sampling"
            title="Sample traffic, never errors"
            body="Lower your bill by sampling successful requests. Every error is still kept in full, and every metric stays exact."
          >
            <NeverSampled />
          </Card>
        </Reveal>
        <Reveal className="col-span-2 max-lg:col-span-1 max-sm:col-span-1">
          <Card className="h-full" kicker="Consumers" title="Know who calls what" body="Every request is tied to the customer or key that sent it, with their own error rate and latency.">
            <Consumers />
          </Card>
        </Reveal>
        <Reveal className="col-span-2 max-lg:col-span-1 max-sm:col-span-1" delay={0.08}>
          <Card className="h-full" kicker="Runtime" title="CPU and memory per instance" body="Each process reports its resources, so a slow endpoint and a starving pod show up side by side.">
            <Resources />
          </Card>
        </Reveal>
        <Reveal className="col-span-2 max-lg:col-span-2 max-sm:col-span-1" delay={0.16}>
          <Card className="h-full" kicker="Deploys" title="See what every release changed" body="Deploys are marked on every chart. Spot the version that moved latency or errors.">
            <Deploys />
          </Card>
        </Reveal>
        <Reveal className="col-span-3 max-lg:col-span-1 max-sm:col-span-1">
          <Card
            className="h-full"
            kicker="Alerts"
            title="Alerts on the numbers customers feel"
            body="Error rate and latency percentiles per endpoint and environment, with the requests behind each alert one click away."
          >
            <Alerts />
          </Card>
        </Reveal>
        <Reveal className="col-span-3 max-lg:col-span-1 max-sm:col-span-1" delay={0.08}>
          <Card
            className="h-full"
            kicker="OpenTelemetry"
            title="Already on OpenTelemetry? Keep it."
            body="Point any OTLP exporter at APILens and your traces, logs and services show up next to SDK traffic. No rewrite, no lock-in."
          >
            <div className="overflow-x-auto whitespace-nowrap rounded-xl border border-line bg-black/40 p-4 font-mono text-[12px] leading-6">
              <div className="text-ink-3"># any language, any framework</div>
              <div>
                <span className="text-lens">OTEL_EXPORTER_OTLP_ENDPOINT</span>=https://ingest.apilens.ai/otlp
              </div>
              <div>
                <span className="text-lens">OTEL_EXPORTER_OTLP_HEADERS</span>=x-api-key=apilens_…
              </div>
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
