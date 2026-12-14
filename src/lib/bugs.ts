/** One line of a diff: removed, added, or unchanged context. */
export type DiffLine = { kind: "-" | "+" | " "; code: string };

/** A piece of evidence APILens pins to the incident. */
export type Evidence = { type: string; ref: string; title: string; body: string };

/** A row of the live request log in the shop's APILens view. */
export type LogRow = { status: number; method: string; path: string; ms?: number };

export type Bug = {
  id: string;
  name: string;
  symptom: string;
  /** The capability this bug shows off. */
  shows: string;
  /** What the shopper sees once it bites. */
  shopError: string;
  /** Which part of the shop breaks. */
  breaks: "checkout" | "reports" | "everything" | "pay";
  /** The metric the traffic strip reports. */
  metric: { ok: string; bad: string; fixed: string };
  commit: string;
  badDiff: DiffLine[];
  alert: string;
  log: LogRow[];
  evidence: Evidence[];
  pr: { title: string; why: string; diff: DiffLine[]; test: string };
};

export const BUGS: Bug[] = [
  {
    id: "lock",
    name: "Lock the row too early",
    symptom: "Checkout hangs, then fails",
    shows: "trace + deploy",
    shopError: "Something went wrong. Try again.",
    breaks: "checkout",
    metric: { ok: "checkout 5xx 0%", bad: "checkout 5xx 14%", fixed: "checkout 5xx 0.1% ↓" },
    commit: "reserve stock earlier",
    badDiff: [
      { kind: "-", code: "charge = payment.capture(cart)" },
      { kind: "+", code: "rows = select_for_update(cart.skus)" },
      { kind: " ", code: "charge = payment.capture(cart)" },
    ],
    alert: "POST /v1/checkout 5xx 14% · p95 5.0 s",
    log: [
      { status: 200, method: "GET", path: "/v1/products" },
      { status: 500, method: "POST", path: "/v1/checkout", ms: 5021 },
      { status: 200, method: "GET", path: "/v1/cart" },
      { status: 500, method: "POST", path: "/v1/checkout", ms: 5013 },
      { status: 500, method: "POST", path: "/v1/checkout", ms: 5030 },
    ],
    evidence: [
      { type: "Session", ref: "replay", title: "Shopper clicked Place order", body: "spinner for 5 s, then an error" },
      { type: "Request", ref: "req_8f2a", title: "POST /v1/checkout → 500", body: "body.cart.items = 2 · consumer web" },
      { type: "Trace", ref: "span 9c1e", title: "SELECT … FOR UPDATE · 5 006 ms", body: "row lock held while payment.capture() runs" },
      { type: "Deploy", ref: "your commit", title: "Shipped 40 s before the first 500", body: "“reserve stock earlier”" },
    ],
    pr: {
      title: "fix(checkout): take the inventory lock after payment capture",
      why: "The lock on inventory is now taken before payment.capture(), which takes seconds. Concurrent checkouts of the same item wait on it and time out. Take the lock after capture and check stock again.",
      diff: [
        { kind: "-", code: "rows = select_for_update(cart.skus)" },
        { kind: " ", code: "charge = payment.capture(cart)" },
        { kind: "+", code: "rows = select_for_update(cart.skus)" },
        { kind: "+", code: "if not in_stock(rows, cart): return refund(charge)" },
      ],
      test: "test_checkout_req_8f2a: replays the captured request with 8 concurrent buyers",
    },
  },
  {
    id: "null",
    name: "Forget a null check",
    symptom: "An empty cart crashes checkout",
    shows: "errors + request body",
    shopError: "Oops. We couldn’t place your order.",
    breaks: "checkout",
    metric: { ok: "checkout 5xx 0%", bad: "checkout 5xx 6%", fixed: "checkout 5xx 0% ↓" },
    commit: "simplify cart totals",
    badDiff: [
      { kind: "-", code: "if not cart or not cart.items: raise EmptyCart()" },
      { kind: " ", code: "total = sum(i.price for i in cart.items)" },
    ],
    alert: "POST /v1/checkout 5xx 6% · AttributeError",
    log: [
      { status: 200, method: "POST", path: "/v1/checkout", ms: 182 },
      { status: 500, method: "POST", path: "/v1/checkout", ms: 41 },
      { status: 200, method: "GET", path: "/v1/products" },
      { status: 500, method: "POST", path: "/v1/checkout", ms: 38 },
      { status: 200, method: "POST", path: "/v1/checkout", ms: 175 },
    ],
    evidence: [
      { type: "Session", ref: "replay", title: "Removed the last item, then Place order", body: "the button showed an error" },
      { type: "Request", ref: "req_31c0", title: "POST /v1/checkout → 500", body: "body.cart.items = [] · consumer web" },
      { type: "Error", ref: "issue", title: "AttributeError: 'NoneType' has no 'items'", body: "checkout/totals.py:14 · every failure, one issue" },
      { type: "Deploy", ref: "your commit", title: "The guard was removed", body: "“simplify cart totals”" },
    ],
    pr: {
      title: "fix(checkout): answer 422 for an empty cart instead of crashing",
      why: "Since the guard was removed, an empty or missing cart reaches the totals code and raises. Put the guard back and answer 422 with a reason the shop can show.",
      diff: [
        { kind: "+", code: "if not cart or not cart.items:" },
        { kind: "+", code: '    raise HTTPException(422, "cart is empty")' },
        { kind: " ", code: "total = sum(i.price for i in cart.items)" },
      ],
      test: "test_checkout_req_31c0: the captured empty-cart request now gets a 422",
    },
  },
  {
    id: "n1",
    name: "N+1 on reports",
    symptom: "The reports page crawls",
    shows: "trace dependencies",
    shopError: "Loading your orders…",
    breaks: "reports",
    metric: { ok: "reports p95 180 ms", bad: "reports p95 4.1 s", fixed: "reports p95 160 ms ↓" },
    commit: "show line items on reports",
    badDiff: [
      { kind: " ", code: "orders = Order.objects.filter(shop=shop)[:25]" },
      { kind: "+", code: "rows = [(o, o.items.all()) for o in orders]" },
    ],
    alert: "GET /v1/reports/orders p95 180 ms → 4.1 s",
    log: [
      { status: 200, method: "GET", path: "/v1/reports/orders", ms: 4102 },
      { status: 200, method: "GET", path: "/v1/products" },
      { status: 200, method: "GET", path: "/v1/reports/orders", ms: 3988 },
      { status: 200, method: "GET", path: "/v1/cart" },
      { status: 200, method: "GET", path: "/v1/reports/orders", ms: 4230 },
    ],
    evidence: [
      { type: "Session", ref: "replay", title: "Opened Reports, waited 4 s", body: "clicked Refresh twice" },
      { type: "Request", ref: "req_5d7e", title: "GET /v1/reports/orders → 200 in 4.1 s", body: "slow, not failing: no error alert would fire" },
      { type: "Trace", ref: "span 22b4", title: "26 × SELECT order_items · N+1", body: "1 query for orders, then 1 per order" },
      { type: "Deploy", ref: "your commit", title: "Started with the line-items change", body: "“show line items on reports”" },
    ],
    pr: {
      title: "perf(reports): load line items in one query",
      why: "Each order loads its items with its own query: 26 queries per page. Prefetch the items so the page runs 2 queries whatever the number of orders.",
      diff: [
        { kind: "-", code: "rows = [(o, o.items.all()) for o in orders]" },
        { kind: "+", code: 'orders = orders.prefetch_related("items")' },
        { kind: "+", code: "rows = [(o, o.items.all()) for o in orders]" },
      ],
      test: "test_reports_req_5d7e: the captured request runs in ≤ 2 queries",
    },
  },
  {
    id: "leak",
    name: "Leak memory per request",
    symptom: "Memory climbs until the pod dies",
    shows: "runtime + logs",
    shopError: "503 · Service unavailable",
    breaks: "everything",
    metric: { ok: "memory 180 MiB", bad: "memory 512 MiB · OOM", fixed: "memory 190 MiB ↓" },
    commit: "cache product responses",
    badDiff: [
      { kind: "+", code: "_cache[request.url] = response.body" },
      { kind: " ", code: "return response" },
    ],
    alert: "products-api restarted 3× · 503s during restarts",
    log: [
      { status: 200, method: "GET", path: "/v1/products", ms: 31 },
      { status: 503, method: "GET", path: "/v1/products" },
      { status: 503, method: "GET", path: "/v1/cart" },
      { status: 200, method: "GET", path: "/v1/products", ms: 29 },
      { status: 503, method: "POST", path: "/v1/checkout" },
    ],
    evidence: [
      { type: "Runtime", ref: "pod 7f3", title: "Memory 180 → 512 MiB in 6 min", body: "killed at the limit (OOM), 3 times" },
      { type: "Log", ref: "ERROR", title: "Worker exited: out of memory", body: "every restart, right after a traffic peak" },
      { type: "Request", ref: "req_0b19", title: "GET /v1/products → 503", body: "only during restarts" },
      { type: "Deploy", ref: "your commit", title: "The cache has no size limit", body: "“cache product responses”" },
    ],
    pr: {
      title: "fix(products): bound the response cache",
      why: "Every distinct URL (including query strings) is kept forever, so memory grows with traffic until the pod is killed. Replace the dict with an LRU of 1 000 entries and a 5-minute TTL.",
      diff: [
        { kind: "-", code: "_cache[request.url] = response.body" },
        { kind: "+", code: "_cache = TTLCache(maxsize=1000, ttl=300)" },
        { kind: "+", code: "_cache[request.url] = response.body" },
      ],
      test: "test_products_cache: 50 000 captured URLs keep memory flat",
    },
  },
  {
    id: "slow",
    name: "Slow third party",
    symptom: "The Pay button waits 6 seconds",
    shows: "outbound calls",
    shopError: "Payment is taking longer than usual…",
    breaks: "pay",
    metric: { ok: "capture p95 420 ms", bad: "capture p95 6.1 s · 504s", fixed: "capture p95 450 ms ↓" },
    commit: "use the new payments client",
    badDiff: [
      { kind: "-", code: "client = Payments(timeout=2.0)" },
      { kind: "+", code: "client = Payments()" },
    ],
    alert: "POST /v1/payments/{id}/capture p95 6.1 s · 504 3%",
    log: [
      { status: 200, method: "POST", path: "/v1/payments/{id}/capture", ms: 6110 },
      { status: 504, method: "POST", path: "/v1/payments/{id}/capture", ms: 10000 },
      { status: 200, method: "GET", path: "/v1/cart" },
      { status: 200, method: "POST", path: "/v1/payments/{id}/capture", ms: 5870 },
      { status: 504, method: "POST", path: "/v1/payments/{id}/capture", ms: 10000 },
    ],
    evidence: [
      { type: "Session", ref: "replay", title: "Shopper clicked Pay twice", body: "the first click waited 6 s" },
      { type: "Request", ref: "req_9a44", title: "POST /v1/payments/{id}/capture → 504", body: "twice for the same order" },
      { type: "Trace", ref: "span 6e02", title: "POST api.payments.example · 6 000 ms", body: "outbound call, no timeout, no retry budget" },
      { type: "Deploy", ref: "your commit", title: "The timeout was dropped", body: "“use the new payments client”" },
    ],
    pr: {
      title: "fix(payments): time out the capture call and make retries safe",
      why: "The new client has no timeout, so a slow provider holds the request until the gateway gives up. Restore a 2 s timeout and send an idempotency key so the second click can’t charge twice.",
      diff: [
        { kind: "-", code: "client = Payments()" },
        { kind: "+", code: "client = Payments(timeout=2.0, retries=1)" },
        { kind: "+", code: "client.capture(order, idempotency_key=order.id)" },
      ],
      test: "test_capture_req_9a44: a slow provider answers 503 + Retry-After in 2 s",
    },
  },
  {
    id: "mobile",
    name: "Break the mobile JS",
    symptom: "Phones can’t tap Pay",
    shows: "session replay + JS errors",
    shopError: "(nothing happens on tap)",
    breaks: "pay",
    metric: { ok: "mobile orders 31%", bad: "mobile orders 0%", fixed: "mobile orders 30% ↑" },
    commit: "pointer position for the pay animation",
    badDiff: [
      { kind: "-", code: "button.addEventListener('pointerup', pay)" },
      { kind: "+", code: "button.addEventListener('click', e => ripple(e.clientX) && pay())" },
    ],
    alert: "POST /v1/checkout from mobile: 38/s → 0/s",
    log: [
      { status: 200, method: "POST", path: "/v1/checkout · desktop", ms: 180 },
      { status: 200, method: "GET", path: "/v1/cart · mobile" },
      { status: 200, method: "POST", path: "/v1/checkout · desktop", ms: 176 },
      { status: 200, method: "GET", path: "/v1/cart · mobile" },
      { status: 200, method: "GET", path: "/v1/products · mobile" },
    ],
    evidence: [
      { type: "Session", ref: "replay", title: "Tapped Pay 3 times on an iPhone", body: "nothing happened, then left" },
      { type: "JS error", ref: "browser", title: "TypeError: e.clientX is undefined", body: "pay.js:12 · Safari iOS only" },
      { type: "Request", ref: "missing", title: "POST /v1/checkout never sent", body: "0 from mobile since the deploy, desktop unchanged" },
      { type: "Deploy", ref: "your commit", title: "The handler now needs a mouse", body: "“pointer position for the pay animation”" },
    ],
    pr: {
      title: "fix(web): let touch taps reach pay()",
      why: "ripple() returns undefined when the event has no mouse position, so pay() never runs on touch devices. Pay first, and draw the ripple only when a position exists.",
      diff: [
        { kind: "-", code: "button.addEventListener('click', e => ripple(e.clientX) && pay())" },
        { kind: "+", code: "button.addEventListener('click', e => { pay(); ripple(e.clientX) })" },
      ],
      test: "pay.test.ts: replays the recorded iPhone tap from the session",
    },
  },
];
