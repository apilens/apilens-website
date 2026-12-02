"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { DOCS_URL } from "@/lib/links";
import { Reveal } from "./reveal";

type Tab = { key: string; label: string; install: string; file: string; code: string[] };

const TABS: Tab[] = [
  {
    key: "fastapi",
    label: "FastAPI",
    install: "pip install 'apilenss[fastapi]'",
    file: "main.py",
    code: [
      "from fastapi import FastAPI",
      "from apilens.fastapi import ApiLensMiddleware",
      "",
      "app = FastAPI()",
      'app.add_middleware(ApiLensMiddleware, api_key="apilens_…", app_id="orders-api")',
    ],
  },
  {
    key: "django",
    label: "Django",
    install: "pip install 'apilenss[django]'",
    file: "settings.py",
    code: [
      "MIDDLEWARE = [",
      '    "apilens.django.ApiLensMiddleware",',
      "    # …your middleware",
      "]",
      'APILENS_API_KEY = "apilens_…"',
    ],
  },
  {
    key: "express",
    label: "Express",
    install: "npm install apilens-js-sdk",
    file: "server.ts",
    code: [
      'import express from "express";',
      'import { useApiLens } from "apilens-js-sdk/express";',
      "",
      "const app = express();",
      'useApiLens(app, { apiKey: "apilens_…", appId: "orders-api" });',
    ],
  },
  {
    key: "spring",
    label: "Spring Boot",
    install: "implementation 'ai.apilens:apilens-java-sdk'",
    file: "application.properties",
    code: ["apilens.api-key=${APILENS_API_KEY}", "apilens.app-id=orders-api"],
  },
  {
    key: "otel",
    label: "OpenTelemetry",
    install: "# no SDK needed",
    file: ".env",
    code: ["OTEL_EXPORTER_OTLP_ENDPOINT=https://ingest.apilens.ai/otlp", "OTEL_EXPORTER_OTLP_HEADERS=x-api-key=apilens_…"],
  },
];

function tint(line: string) {
  // Light-touch highlighting: strings, keywords, comments.
  if (line.trim().startsWith("#")) return <span className="text-ink-3">{line}</span>;
  const parts = line.split(/("[^"]*")/g);
  return parts.map((p, i) =>
    p.startsWith('"') ? (
      <span key={i} className="text-[#fcd34d]">
        {p}
      </span>
    ) : (
      <span key={i}>
        {p.split(/\b(from|import|const)\b/g).map((w, j) =>
          ["from", "import", "const"].includes(w) ? (
            <span key={j} className="text-[#c4b5fd]">
              {w}
            </span>
          ) : (
            w
          ),
        )}
      </span>
    ),
  );
}

export function Install() {
  const [tab, setTab] = useState(TABS[0]);
  const [copied, setCopied] = useState(false);

  return (
    <section aria-labelledby="install" className="mx-auto grid max-w-[1180px] grid-cols-[1fr_1.3fr] items-center gap-16 px-6 py-28 max-lg:grid-cols-1">
      <Reveal>
        <p className="eyebrow">Two minutes to first request</p>
        <h2 id="install" className="display mt-4 text-[clamp(36px,4.6vw,58px)]">
          One line in your app. No agent, no sidecar.
        </h2>
        <p className="lede mt-5 max-w-[460px]">
          Add the middleware, deploy, and requests appear in seconds. Capture runs on a background thread with a bounded queue,
          so APILens can never slow down or break your API.
        </p>
        <a href={DOCS_URL} className="btn btn-ghost mt-8">
          Read the quickstart <span className="arrow">→</span>
        </a>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="panel overflow-hidden rounded-[20px]">
          <div role="tablist" aria-label="Framework" className="flex gap-1 overflow-x-auto border-b border-line p-2">
            {TABS.map((t) => (
              <button
                key={t.key}
                role="tab"
                aria-selected={t.key === tab.key}
                onClick={() => setTab(t)}
                className={`relative whitespace-nowrap rounded-lg px-3.5 py-2 text-[13px] transition-colors ${
                  t.key === tab.key ? "text-ink" : "text-ink-3 hover:text-ink-2"
                }`}
              >
                {t.key === tab.key ? (
                  <motion.span layoutId="tab-pill" className="absolute inset-0 rounded-lg bg-white/[0.07]" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
                ) : null}
                <span className="relative">{t.label}</span>
              </button>
            ))}
          </div>
          <div className="border-b border-line px-5 py-3 font-mono text-[12.5px]">
            <div className="flex items-center justify-between gap-3">
              <span className="truncate">
                <span className="text-ink-3">$ </span>
                {tab.install}
              </span>
              <button
                onClick={() => {
                  navigator.clipboard?.writeText(tab.install).then(() => {
                    setCopied(true);
                    setTimeout(() => setCopied(false), 1400);
                  });
                }}
                className="shrink-0 rounded-md border border-line-2 px-2 py-1 text-[11px] text-ink-2 hover:text-ink"
              >
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </div>
          <div className="relative min-h-[220px] px-5 py-4 font-mono text-[13px] leading-7">
            <div className="mb-2 text-[11px] text-ink-3">{tab.file}</div>
            <AnimatePresence mode="wait">
              <motion.pre
                key={tab.key}
                initial={{ opacity: 0, y: 8, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -6, filter: "blur(6px)" }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-x-auto whitespace-pre text-ink"
              >
                {tab.code.map((l, i) => (
                  <div key={i}>{l ? tint(l) : " "}</div>
                ))}
              </motion.pre>
            </AnimatePresence>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
