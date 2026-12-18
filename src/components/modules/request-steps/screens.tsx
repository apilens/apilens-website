import { Eagle, Logo } from "@/components/logos";
import { PlayOnView } from "@/components/play-on-view";
import { type Step, Waterfall } from "./waterfall";

/**
 * The product screens of /product/request-steps, coded after the real apiLens trace page
 * (apps/ui components/traces/trace-view.tsx and waterfall.tsx on main-sandbox): breadcrumbs,
 * the trace's numbers, the tabs, then the waterfall. Same northwind/shop data as the rest of
 * the site. Motion lives in request-steps.css.
 */

/** The window every screen sits in: a ruled frame with "+" marks, the apiLens bar on top. */
function Frame({ crumbs, right, children }: { crumbs: React.ReactNode; right?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="marks">
      <div className="rs-frame">
        <div className="rs-bar-top">
          <Eagle size={18} />
          <span className="rs-crumbs">{crumbs}</span>
          {right && <span className="rs-bar-right">{right}</span>}
        </div>
        {children}
      </div>
    </div>
  );
}

/** Breadcrumbs as the trace page has them, spaced instead of slashed. */
function Crumbs({ path, id }: { path: string; id: string }) {
  return (
    <>
      <span className="hidden sm:inline">Traces</span>
      <span className="rs-crumb-sep hidden sm:inline" aria-hidden="true" />
      <span className="text-ink/80">{path}</span>
      <span className="rs-crumb-sep hidden md:inline" aria-hidden="true" />
      <span className="hidden font-mono text-[11.5px] md:inline">{id}</span>
    </>
  );
}

/** The trace's numbers, as the header's stats row shows them. */
function Stats({ items }: { items: [string, string][] }) {
  return (
    <dl className="rs-stats">
      {items.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function Tabs({ tabs }: { tabs: [string, number?][] }) {
  return (
    <div className="rs-tabs" aria-hidden="true">
      {tabs.map(([t, n], i) => (
        <span key={t} className={`rs-tab ${i === 0 ? "is-on" : ""}`}>
          {t}
          {n ? <span className="rs-tab-n">{n}</span> : null}
        </span>
      ))}
    </div>
  );
}

/* ── Hero: one checkout, one slow step ───────────────────────────────────────────────────── */

const CHECKOUT: Step[] = [
  { op: "http.server", desc: "POST /api/checkout", start: 0, end: 2310, depth: 0, count: 6 },
  { op: "db", desc: "SELECT * FROM carts WHERE id = ?", start: 8, end: 22, depth: 1 },
  { op: "db", desc: "SELECT price FROM products WHERE sku IN (?)", start: 25, end: 34, depth: 1 },
  { op: "http.client", desc: "POST api.stripe.com/v1/payment_intents", start: 38, end: 286, depth: 1 },
  { op: "db", desc: "UPDATE inventory SET stock = stock - ? WHERE sku = ?", start: 292, end: 2134, depth: 1, hot: true, chip: "Slow query" },
  { op: "db", desc: "INSERT INTO orders (cart_id, total) VALUES (?, ?)", start: 2138, end: 2150, depth: 1 },
  { op: "http.client", desc: "POST api.postmarkapp.com/email", start: 2154, end: 2300, depth: 1 },
];

/**
 * Hero: the trace of one slow checkout. Seven steps; six are quick and light, one database
 * update holds the request for 1.84 s, drawn in ink with the "Slow query" chip the app puts on it.
 * Replays on load: the bars grow in request time, so the slow one is the one still drawing.
 */
export function HeroTrace({ tall = false }: { tall?: boolean } = {}) {
  return (
    <Frame
      crumbs={<Crumbs path="POST /api/checkout" id="4bf92f35…a3ce929d" />}
      right={
        <span className="flex items-center gap-4">
          <span className="hidden sm:inline">production</span>
          <span className="rs-total">
            <span className="hidden sm:inline">Root duration </span>
            <b>2.31 s</b>
          </span>
        </span>
      }
    >
      {tall ? (
        <div className="rs-tall">
          <div className="rs-head">
            <Stats
              items={[
                ["Root duration", "2.31 s"],
                ["Spans", "7"],
                ["Status", "200"],
                ["Release", "v2.41.1"],
                ["Started", "Dec 16, 03:02:41"],
              ]}
            />
            <Tabs tabs={[["Waterfall"], ["Logs", 3], ["Performance issues", 1], ["Attributes"]]} />
          </div>
          <Waterfall steps={CHECKOUT} total={2310} ticks={[0, 500, 1000, 1500, 2000]} play="load" delay={1.0} clock={1.9} />
          <SlowStep />
        </div>
      ) : (
        <Waterfall steps={CHECKOUT} total={2310} ticks={[0, 500, 1000, 1500, 2000]} play="load" delay={1.0} clock={1.9} />
      )}
    </Frame>
  );
}

/** p95 of the slow step, every 30 min over the last 24 h (ms); v2.41.1 ships at index 38. */
const STEP_P95 = [
  58, 61, 57, 60, 63, 59, 56, 62, 60, 58, 64, 61, 59, 57, 60, 62, 58, 61, 63, 60, 57, 59, 62, 60, 58, 61, 64, 59, 60, 62, 57, 61, 59,
  63, 60, 58, 62, 60, 1690, 1810, 1760, 1840, 1795, 1820, 1770, 1850, 1805, 1830,
];
const SHIP_AT = 38;

/** The selected step's panel, as the trace page opens it: its attributes, then its p95 over a day. */
function SlowStep() {
  const W = 400;
  const H = 74;
  const max = 2000;
  const step = W / (STEP_P95.length - 1);
  const pt = (v: number, i: number) => `${(i * step).toFixed(1)},${(H - (v / max) * H).toFixed(1)}`;
  const before = STEP_P95.slice(0, SHIP_AT + 1).map(pt).join(" ");
  const after = STEP_P95.slice(SHIP_AT - 1)
    .map((v, k) => pt(v, k + SHIP_AT - 1))
    .join(" ");
  const shipX = (SHIP_AT - 0.5) * step;
  return (
    <div className="rs-sel">
      <div className="rs-sel-attrs">
        <p className="rs-sel-h">
          <span className="rs-op">db</span>
          <code>UPDATE inventory SET stock = stock - ? WHERE sku = ?</code>
          <span className="rs-chip">Slow query</span>
        </p>
        <dl>
          {[
            ["db.system", "postgresql"],
            ["db.name", "northwind"],
            ["db.rows_affected", "2"],
            ["lock wait", "1.79 s"],
            ["duration", "1.84 s"],
            ["code.function", "reserve_stock"],
          ].map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="rs-sel-chart">
        <p className="rs-sel-h">
          This step, p95 over 24 h
          <span className="rs-sel-now">
            1.83 s <span>was 60 ms</span>
          </span>
        </p>
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
          <line x1="0" x2={W} y1={H - 0.5} y2={H - 0.5} className="rs-sel-base" />
          <line x1={shipX} x2={shipX} y1="0" y2={H} className="rs-sel-ship" />
          <polyline points={before} className="rs-sel-line" />
          <polyline points={after} className="rs-sel-line is-after" />
        </svg>
        <p className="rs-sel-axis">
          <span>Dec 15, 08:00</span>
          <span className="rs-sel-mark" style={{ left: `${(shipX / W) * 100}%` }}>
            v2.41.1 · 03:02
          </span>
          <span>now</span>
        </p>
      </div>
    </div>
  );
}

/* ── Every step, recorded ───────────────────────────────────────────────────────────────── */

type Ran = { op: string; parts: (string | { v: string })[]; kept: string; ms: string; hot?: boolean };

/** What the server really ran (values and all), and the step apiLens keeps for it. */
const RAN: Ran[] = [
  { op: "db", parts: ["SELECT * FROM carts WHERE id = ", { v: "'c_8812'" }], kept: "SELECT * FROM carts WHERE id = ?", ms: "14 ms" },
  { op: "http.client", parts: ["POST https://api.stripe.com/v1/payment_intents"], kept: "POST api.stripe.com/v1/payment_intents", ms: "248 ms" },
  {
    op: "db",
    parts: ["UPDATE inventory SET stock = stock - ", { v: "2" }, " WHERE sku = ", { v: "'NW-1042'" }],
    kept: "UPDATE inventory SET stock = stock - ? WHERE sku = ?",
    ms: "1.84 s",
    hot: true,
  },
  { op: "db", parts: ["INSERT INTO orders (cart_id, total) VALUES (", { v: "'c_8812'" }, ", ", { v: "84.50" }, ")"], kept: "INSERT INTO orders (cart_id, total) VALUES (?, ?)", ms: "12 ms" },
];

/** The kept statement with each "?" marked, the one thing this screen is about. */
function Marked({ text }: { text: string }) {
  const bits = text.split("?");
  return (
    <>
      {bits.map((b, i) => (
        <span key={i}>
          {b}
          {i < bits.length - 1 && <b className="rs-q">?</b>}
        </span>
      ))}
    </>
  );
}

/**
 * Every step, recorded: left, what the checkout really ran against the database and Stripe, with
 * its values; right, the steps apiLens keeps, the values swapped for "?" (the SDKs' SQL
 * obfuscation: packages/sdk-python client/db_spans.py, sdk-typescript db.ts, sdk-java
 * SqlObfuscator). Plays once in view: each line runs, then its step arrives beside it.
 */
export function RecordedView() {
  return (
    <PlayOnView className="rs-ran">
      <div className="marks">
        <div className="rs-frame rs-ran-grid">
          <div className="rs-ran-head">
            <p className="rs-ran-h">What your server ran</p>
            <p className="rs-ran-h rs-ran-h--kept">
              <Eagle size={16} /> What apiLens keeps
            </p>
          </div>
          {RAN.map((r, i) => (
            <div key={i} className={`rs-ran-row ${r.hot ? "is-hot" : ""}`} style={{ "--i": i } as React.CSSProperties}>
              <code className="rs-ran-src">
                {r.parts.map((p, k) => (typeof p === "string" ? <span key={k}>{p}</span> : <span key={k} className="rs-v">{p.v}</span>))}
              </code>
              <div className="rs-ran-kept">
                <span className="rs-op">{r.op}</span>
                <code className="rs-ran-stmt">
                  <Marked text={r.kept} />
                </code>
                <span className="rs-ran-ms">{r.ms}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PlayOnView>
  );
}

/* ── The slow step gets a name ──────────────────────────────────────────────────────────── */

const ORDERS: Step[] = [
  { op: "http.server", desc: "GET /api/orders", start: 0, end: 486, depth: 0, count: 27 },
  { op: "db", desc: "SELECT * FROM orders WHERE customer_id = ?", start: 4, end: 16, depth: 1 },
  { op: "db", desc: "SELECT * FROM products WHERE id = ?", start: 20, end: 356, depth: 1, count: 24, group: 24, ms: 312, hot: true, chip: "N+1 query" },
  { op: "db", desc: "SELECT * FROM shipments WHERE order_id IN (?)", start: 360, end: 375, depth: 1 },
  { op: "http.client", desc: "GET api.shipengine.com/v1/tracking", start: 380, end: 478, depth: 1 },
];

/**
 * The slow step gets a name: the orders page runs one product query per order, 24 in a row. The
 * app folds them into one autogrouped row and marks it "N+1 query" (ADR 0018, detector
 * n_plus_one_query: 10 or more like calls, 50 ms or more in all), with the finding's own words
 * under the waterfall, as the trace's "Performance issues" tab reads it.
 */
export function FindingView() {
  return (
    <PlayOnView className="rs-find">
      <Frame crumbs={<Crumbs path="GET /api/orders" id="9d1c07e2…51b8f0aa" />} right={<span className="hidden sm:inline">production</span>}>
        <div className="rs-head">
          <Stats
            items={[
              ["Root duration", "486 ms"],
              ["Spans", "28"],
              ["Errors", "0"],
            ]}
          />
          <Tabs tabs={[["Waterfall"], ["Logs", 1], ["Performance issues", 1]]} />
        </div>
        <Waterfall steps={ORDERS} total={486} ticks={[0, 100, 200, 300, 400]} play="view" delay={0.15} clock={1.6} />
        <div className="rs-finding">
          <p>
            <span className="rs-finding-k">N+1 query</span>
            <span className="rs-finding-t">24 calls of SELECT * FROM products WHERE id = ? took 312 ms in this trace.</span>
          </p>
          <span className="rs-finding-link">Open issue</span>
        </div>
      </Frame>
    </PlayOnView>
  );
}

/* ── Across services ────────────────────────────────────────────────────────────────────── */

const ACROSS: Step[] = [
  { op: "http.server", desc: "POST /api/checkout", svc: "shop-api", start: 0, end: 2080, depth: 0, count: 6 },
  { op: "db", desc: "SELECT * FROM carts WHERE id = ?", svc: "shop-api", start: 6, end: 19, depth: 1 },
  { op: "http.client", desc: "POST payments.internal/charge", svc: "shop-api", start: 24, end: 1640, depth: 1, count: 3 },
  { op: "http.server", desc: "POST /charge", svc: "payments", start: 31, end: 1633, depth: 2, count: 2 },
  { op: "db", desc: "SELECT * FROM cards WHERE customer_id = ?", svc: "payments", start: 37, end: 49, depth: 3 },
  { op: "http.client", desc: "POST api.stripe.com/v1/payment_intents", svc: "payments", start: 54, end: 1612, depth: 3, hot: true },
  { op: "db", desc: "INSERT INTO orders (cart_id, total) VALUES (?, ?)", svc: "shop-api", start: 1646, end: 1660, depth: 1 },
];

/** The trace page's Services tab: own time is a span's duration less its children's. */
const SERVICES: { svc: string; spans: number; own: string; share: string; hot?: boolean }[] = [
  { svc: "payments", spans: 3, own: "1.60 s", share: "77%", hot: true },
  { svc: "shop-api", spans: 4, own: "478 ms", share: "23%" },
];

/**
 * One request across two services: shop-api calls payments, which calls Stripe; one waterfall
 * holds both (the SDKs pass `traceparent` on outgoing calls and pick it up on incoming ones).
 * Under it, the Services tab's table, where payments' 77% of the time is the one number in ink.
 */
export function AcrossView() {
  return (
    <PlayOnView className="rs-across">
      <Frame crumbs={<Crumbs path="POST /api/checkout" id="e07a6b19…0c4d22f3" />} right={<span className="hidden sm:inline">2 services</span>}>
        <Waterfall steps={ACROSS} total={2080} ticks={[0, 500, 1000, 1500, 2000]} play="view" delay={0.15} clock={1.7} split="52%" />
        <div className="rs-svc-table">
          <p className="rs-svc-title">Services</p>
          <table>
            <thead>
              <tr>
                <th scope="col">Service</th>
                <th scope="col">Spans</th>
                <th scope="col">Failed</th>
                <th scope="col">Own time</th>
                <th scope="col">Share</th>
              </tr>
            </thead>
            <tbody>
              {SERVICES.map((s) => (
                <tr key={s.svc} className={s.hot ? "is-hot" : ""}>
                  <td>{s.svc}</td>
                  <td>{s.spans}</td>
                  <td>0</td>
                  <td>{s.own}</td>
                  <td className="rs-share">
                    <span className="rs-share-bar" style={{ "--w": s.share } as React.CSSProperties} />
                    {s.share}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Frame>
    </PlayOnView>
  );
}

/* ── OpenTelemetry ──────────────────────────────────────────────────────────────────────── */

/** What the OTLP receiver reads from each resource (internal/ingest/otlp.go). */
const MAPS: [string, string, string][] = [
  ["service.name", "checkout", "the app"],
  ["service.version", "v2.41.1", "the release"],
  ["deployment.environment", "production", "the environment"],
];

/**
 * Works with OpenTelemetry: the app's .env, where pointing the exporter at apiLens is the change
 * (two lines, as a diff), and beside it what apiLens reads from the resource attributes it
 * already sends. The receiver is OTLP over HTTP at /otlp, keyed by X-API-Key (otlp.go).
 */
export function OtelView() {
  return (
    <PlayOnView className="rs-otel">
      <div className="marks">
        <div className="rs-frame rs-otel-grid">
          <div className="rs-otel-file">
            <p className="rs-otel-name">
              <Logo name="otel" size={15} />
              <span>.env</span>
            </p>
            <div className="rs-diff font-mono">
              <p className="rs-ctx">OTEL_SERVICE_NAME=checkout</p>
              <p className="rs-del">
                <span aria-hidden="true">−</span>OTEL_EXPORTER_OTLP_ENDPOINT=http://localhost:4318
              </p>
              <p className="rs-add" style={{ "--i": 0 } as React.CSSProperties}>
                <span aria-hidden="true">+</span>OTEL_EXPORTER_OTLP_ENDPOINT=<b>https://ingest.apilens.ai/otlp</b>
              </p>
              <p className="rs-add" style={{ "--i": 1 } as React.CSSProperties}>
                <span aria-hidden="true">+</span>OTEL_EXPORTER_OTLP_HEADERS=x-api-key=apilens_xxx
              </p>
            </div>
          </div>
          <div className="rs-otel-map">
            <p className="rs-otel-h">What apiLens reads from what you send</p>
            <ul>
              {MAPS.map(([k, v, to], i) => (
                <li key={k} style={{ "--i": i } as React.CSSProperties}>
                  <code>
                    {k} <span className="text-ink/50">=</span> {v}
                  </code>
                  <span>{to}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </PlayOnView>
  );
}
