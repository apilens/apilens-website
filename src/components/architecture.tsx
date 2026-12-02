"use client";

import { motion } from "motion/react";
import { GITHUB_URL } from "@/lib/links";
import { Reveal } from "./reveal";

const EASE = [0.16, 1, 0.3, 1] as const;

const SOURCES = ["Python SDK", "Node SDK", "Java SDK", "OpenTelemetry"];
const STORES = ["ClickHouse", "Postgres", "Valkey"];

/**
 * Sources on the left feed one binary in the middle, which writes to the stores
 * on the right. Light travels along each wire (an animated dash).
 */
function Diagram() {
  const W = 760;
  const H = 300;
  const srcY = SOURCES.map((_, i) => 46 + i * 70);
  const stY = STORES.map((_, i) => 80 + i * 70);
  const core = { x: 300, y: 70, w: 170, h: 160 };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="SDKs and OpenTelemetry send to one APILens binary, which stores data in ClickHouse, Postgres and Valkey">
      <defs>
        <linearGradient id="wire" x1="0" x2="1">
          <stop stopColor="rgba(94,234,212,0)" />
          <stop offset="0.5" stopColor="rgba(94,234,212,1)" />
          <stop offset="1" stopColor="rgba(94,234,212,0)" />
        </linearGradient>
      </defs>

      {srcY.map((y, i) => {
        const d = `M150 ${y} C 230 ${y}, 230 ${H / 2}, ${core.x} ${H / 2}`;
        return (
          <g key={`s${i}`}>
            <path d={d} fill="none" stroke="rgba(255,255,255,0.10)" />
            <path d={d} fill="none" stroke="url(#wire)" strokeWidth="1.5" strokeDasharray="40 360" style={{ animation: `beam 3.2s linear ${i * 0.4}s infinite` }} />
          </g>
        );
      })}
      {stY.map((y, i) => {
        const d = `M${core.x + core.w} ${H / 2} C 540 ${H / 2}, 540 ${y}, 610 ${y}`;
        return (
          <g key={`t${i}`}>
            <path d={d} fill="none" stroke="rgba(255,255,255,0.10)" />
            <path d={d} fill="none" stroke="url(#wire)" strokeWidth="1.5" strokeDasharray="40 360" style={{ animation: `beam 3.2s linear ${0.6 + i * 0.4}s infinite` }} />
          </g>
        );
      })}

      {SOURCES.map((s, i) => (
        <g key={s}>
          <rect x="10" y={srcY[i] - 18} width="140" height="36" rx="10" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.12)" />
          <text x="80" y={srcY[i] + 4} textAnchor="middle" fill="var(--ink-2)" fontSize="12.5">
            {s}
          </text>
        </g>
      ))}

      <motion.g initial={{ opacity: 0, scale: 0.94 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 1, ease: EASE }}>
        <rect x={core.x} y={core.y} width={core.w} height={core.h} rx="18" fill="rgba(94,234,212,0.06)" stroke="rgba(94,234,212,0.55)" strokeWidth="1.5" />
        <text x={core.x + core.w / 2} y={core.y + 36} textAnchor="middle" fill="var(--ink)" fontSize="15" fontWeight="600">
          apilens
        </text>
        <text x={core.x + core.w / 2} y={core.y + 56} textAnchor="middle" fill="var(--ink-3)" fontSize="11" fontFamily="var(--font-geist-mono)">
          one Go binary
        </text>
        {["ingest", "query", "alerts", "jobs"].map((r, i) => (
          <g key={r}>
            <rect x={core.x + 18 + (i % 2) * 70} y={core.y + 76 + Math.floor(i / 2) * 36} width="64" height="28" rx="7" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.10)" />
            <text x={core.x + 50 + (i % 2) * 70} y={core.y + 94 + Math.floor(i / 2) * 36} textAnchor="middle" fill="var(--ink-2)" fontSize="11" fontFamily="var(--font-geist-mono)">
              {r}
            </text>
          </g>
        ))}
      </motion.g>

      {STORES.map((s, i) => (
        <g key={s}>
          <rect x="610" y={stY[i] - 18} width="140" height="36" rx="10" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.12)" />
          <text x="680" y={stY[i] + 4} textAnchor="middle" fill="var(--ink-2)" fontSize="12.5">
            {s}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function Architecture() {
  return (
    <section id="open-source" aria-labelledby="oss" className="relative overflow-hidden py-28">
      <div className="hairline-grid absolute inset-0 -z-10 opacity-40 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_20%,transparent_75%)]" />
      <div className="mx-auto max-w-[1180px] px-6">
        <Reveal className="text-center">
          <p className="eyebrow">Open source · MIT</p>
          <h2 id="oss" className="display mx-auto mt-4 max-w-[860px] text-[clamp(36px,5vw,64px)]">
            Your data, your servers, if you want them.
          </h2>
          <p className="lede mx-auto mt-5 max-w-[600px]">
            APILens is one Go binary on open-source storage. Run it with Docker Compose or Helm on your own infrastructure,
            with every feature included and no licence key. Or let us run it for you.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="panel mx-auto mt-14 max-w-[960px] rounded-[22px] p-6 sm:p-10">
          <Diagram />
        </Reveal>

        <Reveal delay={0.15} className="mx-auto mt-10 flex max-w-[960px] flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-3 rounded-xl border border-line bg-black/40 px-4 py-3 font-mono text-[13px]">
            <span className="text-ink-3">$</span>
            <span>docker compose up -d --wait</span>
          </div>
          <div className="flex gap-3">
            <a href={GITHUB_URL} className="btn btn-ghost">
              View the source <span className="arrow">→</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
