"use client";

import { useState } from "react";
import { DOCS_URL } from "@/lib/links";
import { Mark, Note } from "./annotate";
import { Typed } from "./typed";

type Tab = { key: string; label: string; install: string; file: string; code: string };

const TABS: Tab[] = [
  {
    key: "fastapi",
    label: "FastAPI",
    install: "pip install 'apilenss[fastapi]'",
    file: "main.py",
    code: `from fastapi import FastAPI
from apilens.fastapi import ApiLensMiddleware

app = FastAPI()
app.add_middleware(ApiLensMiddleware, api_key="apilens_…", app_id="checkout-api")`,
  },
  {
    key: "django",
    label: "Django",
    install: "pip install 'apilenss[django]'",
    file: "settings.py",
    code: `MIDDLEWARE = [
    "apilens.django.ApiLensMiddleware",
    # …your middleware
]
APILENS_API_KEY = "apilens_…"`,
  },
  {
    key: "express",
    label: "Express",
    install: "npm install apilens-js-sdk",
    file: "server.ts",
    code: `import express from "express";
import { useApiLens } from "apilens-js-sdk/express";

const app = express();
useApiLens(app, { apiKey: "apilens_…", appId: "catalog-api" });`,
  },
  {
    key: "spring",
    label: "Spring Boot",
    install: "implementation 'ai.apilens:apilens-java-sdk'",
    file: "application.properties",
    code: `apilens.api-key=\${APILENS_API_KEY}
apilens.app-id=accounts-api`,
  },
  {
    key: "otel",
    label: "OpenTelemetry",
    install: "# no SDK needed",
    file: ".env",
    code: `OTEL_EXPORTER_OTLP_ENDPOINT=https://ingest.apilens.ai/otlp
OTEL_EXPORTER_OTLP_HEADERS=x-api-key=apilens_…`,
  },
];

function tint(text: string) {
  // Strings and comments only: enough to read as code, quiet enough to stay on brand.
  return text.split(/("[^"\n]*"?|#[^\n]*)/g).map((part, i) =>
    part.startsWith('"') ? (
      <span key={i} className="text-indigo-light">
        {part}
      </span>
    ) : part.startsWith("#") ? (
      <span key={i} className="text-snow-2">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

/** The whole integration, typed out in front of you. */
export function Install() {
  const [key, setKey] = useState(TABS[0].key);
  const [copied, setCopied] = useState(false);
  const [typed, setTyped] = useState(false);
  const tab = TABS.find((t) => t.key === key) ?? TABS[0];
  const lines = tab.code.split("\n").length;

  return (
    <section id="install" aria-labelledby="install-h" className="bg-paper-2">
      <div className="wrap grid items-start gap-x-16 gap-y-12 py-[clamp(80px,11vw,170px)] lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="label">Install</p>
          <h2 id="install-h" className="head mt-5 text-[clamp(40px,5.4vw,84px)]">
            Two lines. Then it <em>watches.</em>
          </h2>
          <p className="body-lg mt-6 max-w-[440px]">
            Add the middleware and deploy. Routes, consumers, traces and errors are picked up from your framework; there is nothing to
            annotate and no agent to run.
          </p>
          <a href={DOCS_URL} className="link mt-7 inline-block text-[16px] font-medium">
            Every framework in the docs →
          </a>
        </div>

        <div className="relative">
          <div role="tablist" aria-label="Framework" className="flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
            {TABS.map((t) => (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={t.key === key}
                onClick={() => {
                  setKey(t.key);
                  setTyped(false);
                  setCopied(false);
                }}
                className={`border-b pb-1.5 transition-colors ${t.key === key ? "border-ink text-ink" : "border-transparent text-slate hover:text-ink"}`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="night mt-6 overflow-hidden rounded-[14px] font-mono text-[13px] leading-[1.75] sm:text-[14px]">
            <div className="flex items-center justify-between border-b border-night-line px-5 py-3 text-snow-2">
              <span>
                <span className="select-none text-indigo-light">$ </span>
                {tab.install}
              </span>
              <button
                type="button"
                onClick={() => {
                  void navigator.clipboard?.writeText(tab.code);
                  setCopied(true);
                }}
                className="ml-4 shrink-0 text-[12px] transition-colors hover:text-snow"
              >
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
            <div className="flex overflow-x-auto px-5 py-5">
              <span aria-hidden="true" className="mr-5 select-none text-right text-[#4a4a55]">
                {Array.from({ length: lines }, (_, i) => (
                  <span key={i} className="block">
                    {i + 1}
                  </span>
                ))}
              </span>
              <pre className="m-0 min-h-[8.75em] font-mono">
                <code>
                  <Typed key={tab.key} lines={[tab.code]} speed={13} render={tint} onDone={() => setTyped(true)} />
                </code>
              </pre>
            </div>
            <div className="border-t border-night-line px-5 py-2.5 text-[12px] text-snow-2">{tab.file}</div>
          </div>

          {typed && (
            <div className="hidden xl:block">
              <Mark shape="arrow" flip="x" style={{ right: -92, bottom: 62, width: 84, height: 64 }} delay={0.1} />
              <Note style={{ right: -150, bottom: 132, fontSize: 30 }} delay={0.7} rotate={4}>
                that is all of it
              </Note>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
