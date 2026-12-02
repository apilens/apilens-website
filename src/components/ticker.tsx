const ROWS = [
  ["GET /v1/products/{id} 200 38 ms", "POST /v1/checkout 201 412 ms", "GET /v1/search 200 96 ms", "POST /v1/auth/token 401 12 ms", "GET /v1/orders/{id} 200 64 ms", "PUT /v1/cart/items 200 51 ms"],
  ["POST /v1/payments/{id}/capture 500 2,841 ms", "GET /v1/inventory 200 23 ms", "DELETE /v1/sessions/{id} 204 9 ms", "POST /v1/orders 422 31 ms", "GET /v1/customers/{id} 200 47 ms", "PATCH /v1/orders/{id} 200 88 ms"],
];

/** Two lines of request log running past each other, the failures picked out. */
export function Ticker() {
  return (
    <div aria-hidden="true" className="overflow-hidden border-y border-mist py-[clamp(28px,5vw,64px)]">
      {ROWS.map((row, i) => (
        <div
          key={i}
          className="flow head flex w-max gap-[1.2em] whitespace-nowrap pr-[1.2em] text-[clamp(40px,7.2vw,112px)] leading-[1.12]"
          style={{ animationDuration: i === 0 ? "46s" : "58s", animationDirection: i === 0 ? "reverse" : "normal" }}
        >
          {[...row, ...row].map((r, j) => {
            const bad = / [45]\d\d /.test(r);
            return (
              <span key={j} className={bad ? "italic text-indigo-ink" : "text-ink"}>
                {r}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
}
