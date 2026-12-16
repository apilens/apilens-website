"use client";

import "./setup-view.css";

import { useState } from "react";
import { DOCS_URL } from "@/lib/links";
import { Logo, type LogoName } from "./logos";
import { PlayOnView } from "./play-on-view";

/**
 * APPX B · Setup. One thing to look at: your own file, with the two lines you add in green, and a
 * status bar that turns from "waiting" to your first request, so you see it work.
 *
 * The snippets are the real quick starts from the SDK READMEs (packages/sdk-*), one per framework.
 * Plays once in view (setup-view.css): the two lines arrive → waiting → first request seen.
 */

type Framework = {
  id: string;
  label: string;
  logo: LogoName;
  file: string;
  /** The install command, or null while the package isn't on its registry yet (sent on joining). */
  install: string | null;
  /** [code, added?] */
  lines: [string, boolean?][];
};

type Lang = { id: string; label: string; logo: LogoName; frameworks: Framework[] };

const KEY = '"apilens_xxx"';
const PY_CLIENT = `ApiLensClient(ApiLensConfig(api_key=${KEY}))`;

const LANGS: Lang[] = [
  {
    id: "python",
    label: "Python",
    logo: "python",
    frameworks: [
      {
        id: "fastapi",
        label: "FastAPI",
        logo: "fastapi",
        file: "main.py",
        install: "pip install 'apilenss[fastapi]'",
        lines: [
          ["from fastapi import FastAPI"],
          ["from apilens.fastapi import ApiLensMiddleware", true],
          [""],
          ["app = FastAPI()"],
          [`app.add_middleware(ApiLensMiddleware, api_key=${KEY}, app_id="checkout")`, true],
        ],
      },
      {
        id: "django",
        label: "Django",
        logo: "django",
        file: "settings.py",
        install: "pip install 'apilenss[django]'",
        lines: [
          ["MIDDLEWARE = ["],
          ["    # ... your middleware ..."],
          ['    "apilens.django.ApiLensDjangoMiddleware",', true],
          ["]"],
          [""],
          [`APILENS_API_KEY = ${KEY}`, true],
        ],
      },
      {
        id: "flask",
        label: "Flask",
        logo: "flask",
        file: "app.py",
        install: "pip install 'apilenss[flask]'",
        lines: [
          ["from flask import Flask"],
          ["from apilens import ApiLensClient, ApiLensConfig", true],
          ["from apilens.flask import instrument_app", true],
          ["app = Flask(__name__)"],
          [`client = ${PY_CLIENT}`, true],
          ['instrument_app(app, client, app_id="checkout")', true],
        ],
      },
      {
        id: "starlette",
        label: "Starlette",
        logo: "starlette",
        file: "app.py",
        install: "pip install 'apilenss[starlette]'",
        lines: [
          ["from starlette.applications import Starlette"],
          ["from apilens import ApiLensClient, ApiLensConfig", true],
          ["from apilens.starlette import instrument_app", true],
          ["app = Starlette()"],
          [`client = ${PY_CLIENT}`, true],
          ['instrument_app(app, client, app_id="checkout")', true],
        ],
      },
      {
        id: "litestar",
        label: "Litestar",
        logo: "litestar",
        file: "app.py",
        install: "pip install 'apilenss[litestar]'",
        lines: [
          ["from litestar import Litestar"],
          ["from apilens import ApiLensClient, ApiLensConfig, ApiLensPlugin", true],
          [`client = ${PY_CLIENT}`, true],
          ["app = Litestar("],
          ['    plugins=[ApiLensPlugin(client=client, app_id="checkout")],', true],
          [")"],
        ],
      },
    ],
  },
  {
    id: "node",
    label: "Node.js",
    logo: "node",
    frameworks: [
      {
        id: "express",
        label: "Express",
        logo: "express",
        file: "app.js",
        install: null,
        lines: [
          ['import express from "express";'],
          ['import { useApiLens } from "apilens-js-sdk/express";', true],
          [""],
          ["const app = express();"],
          [`useApiLens(app, { apiKey: ${KEY}, appId: "checkout" });`, true],
        ],
      },
      {
        id: "fastify",
        label: "Fastify",
        logo: "fastify",
        file: "app.js",
        install: null,
        lines: [
          ['import Fastify from "fastify";'],
          ['import { apiLensFastify } from "apilens-js-sdk/fastify";', true],
          [""],
          ["const app = Fastify();"],
          [`await app.register(apiLensFastify, { apiKey: ${KEY}, appId: "checkout" });`, true],
        ],
      },
      {
        id: "nestjs",
        label: "NestJS",
        logo: "nestjs",
        file: "app.module.ts",
        install: null,
        lines: [
          ['import { Module } from "@nestjs/common";'],
          ['import { ApiLensModule } from "apilens-js-sdk/nestjs";', true],
          ["@Module({"],
          [`  imports: [ApiLensModule.forRoot({ apiKey: ${KEY}, appId: "checkout" })],`, true],
          ["})"],
          ["export class AppModule {}"],
        ],
      },
      {
        id: "koa",
        label: "Koa",
        logo: "koa",
        file: "app.js",
        install: null,
        lines: [
          ['import Koa from "koa";'],
          ['import { apiLensKoa } from "apilens-js-sdk/koa";', true],
          [""],
          ["const app = new Koa();"],
          [`app.use(apiLensKoa({ apiKey: ${KEY}, appId: "checkout" }));`, true],
        ],
      },
      {
        id: "hono",
        label: "Hono",
        logo: "hono",
        file: "app.ts",
        install: null,
        lines: [
          ['import { Hono } from "hono";'],
          ['import { instrumentHono } from "apilens-js-sdk/hono";', true],
          [""],
          ["const app = new Hono();"],
          [`instrumentHono(app, { apiKey: ${KEY}, appId: "checkout" });`, true],
        ],
      },
    ],
  },
  {
    id: "java",
    label: "Java",
    logo: "java",
    frameworks: [
      {
        id: "spring",
        label: "Spring Boot",
        logo: "springboot",
        file: "application.properties",
        install: null,
        lines: [
          ["spring.application.name=checkout"],
          ["server.port=8080"],
          [""],
          ["apilens.api-key=${APILENS_API_KEY}", true],
          ["apilens.app-id=checkout", true],
        ],
      },
    ],
  },
];

const CopyIcon = () => (
  <svg viewBox="0 0 16 16" width="13" height="13" fill="currentColor" aria-hidden="true">
    <path d="M0 6.75C0 5.784.784 5 1.75 5h1.5a.75.75 0 0 1 0 1.5h-1.5a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-1.5a.75.75 0 0 1 1.5 0v1.5A1.75 1.75 0 0 1 9.25 16h-7.5A1.75 1.75 0 0 1 0 14.25Z" />
    <path d="M5 1.75C5 .784 5.784 0 6.75 0h7.5C15.216 0 16 .784 16 1.75v7.5A1.75 1.75 0 0 1 14.25 11h-7.5A1.75 1.75 0 0 1 5 9.25Zm1.75-.25a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-7.5a.25.25 0 0 0-.25-.25Z" />
  </svg>
);

const COUNT = ["", "one line", "two lines", "three lines", "four lines"];

/** One numbered step: the number and a short label on the left, the thing to do on the right. */
function Step({ n, label, children, last }: { n: number; label: string; children: React.ReactNode; last?: boolean }) {
  return (
    <li className={`grid gap-3 px-5 py-5 sm:grid-cols-[148px_minmax(0,1fr)] sm:gap-6 sm:px-6 lg:py-[clamp(8px,1.5vh,14px)] ${last ? "pb-6" : ""}`}>
      <div className="flex items-center gap-2.5 sm:items-start sm:pt-[7px]">
        <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full border border-[#d0d7de] bg-[#f6f8fa] font-mono text-[11px] text-[#1f2328]">{n}</span>
        <span className="text-[14px] font-medium text-[#1f2328]">{label}</span>
      </div>
      <div className="min-w-0">{children}</div>
    </li>
  );
}

/**
 * Light card, three numbered steps, one at a time. The user rejected the dark editor twice
 * (2026-12-16): keep it light, keep language and framework on two rows, keep the steps.
 */
export function SetupView() {
  const [lang, setLang] = useState(LANGS[0]);
  // The framework picked per language, so switching languages back and forth keeps your choice.
  const [picked, setPicked] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);
  const fw = lang.frameworks.find((f) => f.id === picked[lang.id]) ?? lang.frameworks[0];
  const added = fw.lines.filter((l) => l[1]).length;

  const copy = async () => {
    try {
      if (!fw.install) return;
      await navigator.clipboard.writeText(fw.install);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      /* clipboard blocked: the command is still on screen to select */
    }
  };

  return (
    <div className="calm-logos mx-auto flex w-full max-w-[880px] flex-col gap-5 lg:gap-3">
      {/* one frame, one rule under the tabs; nothing inside carries a border of its own */}
      <PlayOnView className="setup-view overflow-hidden rounded-[6px] border border-[#d0d7de] bg-white text-[#1f2328] shadow-[0_18px_40px_-30px_rgba(31,35,40,0.25)]">
        {/* pick your language, then your framework */}
        <div className="border-b border-[#d0d7de] bg-[#f6f8fa]">
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 pt-3 sm:px-6">
            <span className="text-[13px] text-[#59636e]">Pick your stack</span>
            <div role="tablist" aria-label="Language" className="flex gap-1 rounded-[6px] border border-[#d0d7de] bg-[#eff2f5] p-[3px]">
              {LANGS.map((l) => (
                <button
                  key={l.id}
                  role="tab"
                  type="button"
                  aria-selected={l.id === lang.id}
                  onClick={() => setLang(l)}
                  className={`flex items-center gap-1.5 rounded-[5px] px-2.5 py-1 text-[13px] transition-colors ${
                    l.id === lang.id ? "bg-white text-[#1f2328] shadow-[0_1px_2px_rgba(31,35,40,0.12)]" : "text-[#59636e] hover:text-[#1f2328]"
                  }`}
                >
                  <Logo name={l.logo} size={13} />
                  {l.label}
                </button>
              ))}
            </div>
          </div>
          <div role="tablist" aria-label="Framework" className="mt-2 flex gap-5 overflow-x-auto px-5 sm:px-6">
            {lang.frameworks.map((f) => (
              <button
                key={f.id}
                role="tab"
                type="button"
                aria-selected={f.id === fw.id}
                onClick={() => setPicked((p) => ({ ...p, [lang.id]: f.id }))}
                className={`-mb-px flex shrink-0 items-center gap-1.5 border-b-2 py-2 text-[13px] lg:py-1.5 transition-colors ${
                  f.id === fw.id ? "border-[#fd8c73] font-medium text-[#1f2328]" : "border-transparent text-[#59636e] hover:text-[#1f2328]"
                }`}
              >
                <Logo name={f.logo} size={14} />
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <ol>
          <Step n={1} label="Add the package">
            {fw.install ? (
              <div className="flex items-center gap-3 rounded-[6px] border border-[#d0d7de] bg-[#f6f8fa] px-3 py-2 font-mono text-[13px]">
                <span className="select-none text-[#59636e]">$</span>
                <span className="min-w-0 flex-1 truncate">{fw.install}</span>
                <button type="button" onClick={copy} className="flex shrink-0 items-center gap-1.5 text-[11px] text-[#59636e] hover:text-[#1f2328]">
                  <CopyIcon /> {copied ? "Copied" : "Copy"}
                </button>
              </div>
            ) : (
              <p className="py-2 text-[14px] text-muted">We send you the {lang.label} package when you join.</p>
            )}
          </Step>

          <Step n={2} label={`Paste ${COUNT[added] ?? `${added} lines`}`}>
            <div className="overflow-hidden rounded-[6px] border border-[#d0d7de] bg-white">
              <div className="border-b border-[#d0d7de] bg-[#f6f8fa] px-3 py-1.5 font-mono text-[11.5px] text-[#59636e]">{fw.file}</div>
              <pre key={`${lang.id}-${fw.id}`} className="overflow-x-auto py-2 font-mono text-[12.5px] leading-[1.85] lg:py-1 lg:leading-[1.65]">
                {fw.lines.map(([code, add], i) => (
                  <div key={i} className={`flex min-w-max ${add ? "su-add" : ""}`} style={add ? ({ "--i": fw.lines.filter((l, j) => l[1] && j < i).length } as React.CSSProperties) : undefined}>
                    <span className="w-8 shrink-0 select-none pr-2 text-right text-[#8c959f]">{i + 1}</span>
                    <span className="w-4 shrink-0 select-none text-[#1a7f37]">{add ? "+" : ""}</span>
                    <span className={`whitespace-pre pr-4 ${add ? "text-[#1f2328]" : "text-[#59636e]"}`}>{code || " "}</span>
                  </div>
                ))}
              </pre>
            </div>
          </Step>

          <Step n={3} label="Run your app" last>
            <div className="grid text-[14px]">
              <p aria-hidden="true" className="su-wait col-start-1 row-start-1 flex items-center gap-2 py-1.5 text-muted">
                <i className="su-dot block h-2 w-2 rounded-full bg-amber" /> Waiting for your first request…
              </p>
              <p className="su-seen col-start-1 row-start-1 flex flex-wrap items-center gap-x-3 gap-y-1 py-1.5">
                <i className="block h-2 w-2 rounded-full bg-green" />
                <span className="font-medium text-green">First request seen</span>
                <span className="whitespace-nowrap text-muted">
                  <span className="font-mono text-[13px] text-ink">POST /api/checkout</span>&ensp;200 in 142 ms
                </span>
              </p>
            </div>
          </Step>
        </ol>
      </PlayOnView>

      {/* later, if you like: one quiet line */}
      <div className="flex flex-col gap-2.5 text-[14px] text-muted sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-7">
        <span>Later, if you like</span>
        <span className="inline-flex items-center gap-2 text-ink">
          <Logo name="github" size={15} /> Connect GitHub for fixes
        </span>
        <span className="inline-flex items-center gap-2 text-ink">
          <Logo name="slack" size={15} /> Send alerts to your team’s chat
        </span>
        <a href={DOCS_URL} className="link text-ink sm:ml-auto">
          Other frameworks and OpenTelemetry
        </a>
      </div>
    </div>
  );
}
