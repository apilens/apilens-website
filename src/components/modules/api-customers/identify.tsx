"use client";

import { useState } from "react";
import { Logo, type LogoName } from "@/components/logos";
import { PlayOnView } from "@/components/play-on-view";

/**
 * Section 1, know who calls you: your own file with the one line that names the caller, and the
 * request it tags, as apiLens's request detail shows it. The snippets follow the app's own
 * "identify consumers" snippets (apps/ui lib/consumer-setup.ts on main-sandbox) for the three
 * SDKs that have one: Python (set_consumer), Express (setConsumer) and Spring
 * (ApiLensConsumers.setConsumer). Plays once in view: the line flows in, then the request's
 * customer fills in.
 */

type Sdk = { id: string; label: string; logo: LogoName; file: string; lines: [string, boolean?][] };

const SDKS: Sdk[] = [
  {
    id: "python",
    label: "FastAPI",
    logo: "python",
    file: "main.py",
    lines: [
      ["from apilens.fastapi import set_consumer"],
      [""],
      ["# after your login code knows the user"],
      ["async def identify(request: Request, user=Depends(current_user)):"],
      ["    set_consumer(request, identifier=user.id, name=user.name, group=user.plan)", true],
      [""],
      ["app = FastAPI(dependencies=[Depends(identify)])"],
    ],
  },
  {
    id: "express",
    label: "Express",
    logo: "node",
    file: "app.js",
    lines: [
      ['import { setConsumer } from "apilens-js-sdk";'],
      [""],
      ["// after your login middleware knows the user"],
      ["app.use((req, res, next) => {"],
      ["  setConsumer(req, { id: req.user.id, name: req.user.name, group: req.user.plan });", true],
      ["  next();"],
      ["});"],
    ],
  },
  {
    id: "spring",
    label: "Spring",
    logo: "springboot",
    file: "OrderController.java",
    lines: [
      ["import ai.apilens.ApiLensConsumers;"],
      [""],
      ["// once your login code knows the user"],
      ['@PostMapping("/api/orders")'],
      ["Order create(@RequestBody Cart cart, @AuthenticationPrincipal User user) {"],
      ["  ApiLensConsumers.setConsumer(user.getId(), user.getName(), user.getPlan());", true],
      ["  return orders.place(cart);"],
      ["}"],
    ],
  },
];

/** The request it tags, as the request detail lists it. */
const FIELDS: [string, string, boolean?][] = [
  ["Request", "POST /api/orders"],
  ["Status", "201 in 142 ms"],
  ["Consumer", "Northwind Traders", true],
  ["Consumer id", "northwind"],
  ["Group", "Enterprise"],
];

export function Identify() {
  const [sdk, setSdk] = useState(SDKS[0]);
  return (
    <PlayOnView className="ac-identify grid grid-cols-1 items-stretch gap-5 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
      <div className="marks">
        <div className="flex h-full flex-col overflow-hidden rounded-[2px] border border-rule bg-card">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule bg-paper px-4 py-2">
            <span className="font-mono text-[11.5px] text-muted">{sdk.file}</span>
            <div role="tablist" aria-label="Framework" className="flex gap-4">
              {SDKS.map((s) => (
                <button
                  key={s.id}
                  role="tab"
                  type="button"
                  aria-selected={s.id === sdk.id}
                  onClick={() => setSdk(s)}
                  className={`-mb-[9px] flex items-center gap-1.5 border-b-2 pb-[7px] text-[13px] transition-colors ${
                    s.id === sdk.id ? "border-ink text-ink" : "border-transparent text-muted hover:text-ink"
                  }`}
                >
                  <Logo name={s.logo} size={13} />
                  {s.label}
                </button>
              ))}
            </div>
          </div>
          <pre key={sdk.id} className="flex-1 overflow-x-auto py-3 font-mono text-[12.5px] leading-[1.9]">
            {sdk.lines.map(([code, add], i) => (
              <div key={i} className={`flex min-w-max ${add ? "ac-add" : ""}`}>
                <span className="w-9 shrink-0 select-none pr-3 text-right text-[#b3ad9f]">{i + 1}</span>
                <span className="w-4 shrink-0 select-none text-green">{add ? "+" : ""}</span>
                <span className={`whitespace-pre pr-5 ${add ? "text-ink" : code.trimStart().startsWith("#") || code.trimStart().startsWith("//") ? "text-muted/70" : "text-muted"}`}>
                  {code || " "}
                </span>
              </div>
            ))}
          </pre>
        </div>
      </div>

      <div className="marks">
        <div className="flex h-full flex-col rounded-[2px] border border-rule bg-card">
          <p className="border-b border-rule bg-paper px-4 py-2 text-[12.5px] text-muted">Every request after that</p>
          <dl className="flex flex-1 flex-col justify-center gap-[clamp(6px,1.2vh,12px)] px-5 py-4 text-[14px]">
            {FIELDS.map(([k, v, hot], i) => (
              <div key={k} className={`ac-field grid grid-cols-[110px_minmax(0,1fr)] items-baseline gap-3 ${i >= 2 ? "ac-who" : ""}`} style={{ "--i": i - 2 } as React.CSSProperties}>
                <dt className="text-[13px] text-muted">{k}</dt>
                <dd className={`truncate ${hot ? "text-[17px] font-medium text-ink" : i < 2 ? "font-mono text-[13px] text-ink/60" : "text-ink/70"}`}>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </PlayOnView>
  );
}
