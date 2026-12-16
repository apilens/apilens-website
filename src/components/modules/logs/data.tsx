import { Eagle } from "@/components/logos";

/**
 * The one checkout the whole Logs page follows: cart c_8812 on northwind's shop, whose payment
 * timed out at 03:12. Every screen on the page shows the same lines, so the story holds together.
 */

export type Level = "debug" | "info" | "warn" | "error";

export type Line = {
  at: string;
  level: Level;
  msg: string;
  logger: string;
  req: string;
};

/** The error the page is about. */
export const ERROR: Line = { at: "03:12:04.231", level: "error", msg: "payment provider timed out after 5000 ms", logger: "payments.charge", req: "POST /api/checkout" };

/** The lines that one checkout request wrote, oldest first. */
export const TRACE: Line[] = [
  { at: "03:11:58.874", level: "info", msg: "cart c_8812 loaded for cus_4821", logger: "carts", req: "POST /api/checkout" },
  { at: "03:11:59.112", level: "info", msg: "cart c_8812 reserved 2 items", logger: "inventory.reserve", req: "POST /api/checkout" },
  { at: "03:11:59.140", level: "info", msg: "charging cart c_8812, 129.00 USD", logger: "payments.charge", req: "POST /api/checkout" },
  { at: "03:12:00.611", level: "warn", msg: "provider slow, retrying cart c_8812, attempt 2 of 3", logger: "payments.charge", req: "POST /api/checkout" },
  { at: "03:12:02.702", level: "warn", msg: "provider slow, retrying cart c_8812, attempt 3 of 3", logger: "payments.charge", req: "POST /api/checkout" },
  ERROR,
];

/** The newest logs of the app around the error, as the Logs page lists them (newest first). */
export const RECENT: Line[] = [
  { at: "03:12:05.018", level: "info", msg: "order o_77310 created", logger: "orders", req: "POST /api/orders" },
  ERROR,
  { at: "03:12:03.390", level: "debug", msg: "cache hit for product p_1142", logger: "catalog", req: "GET /api/products/{id}" },
  TRACE[4],
  { at: "03:12:01.957", level: "info", msg: "user signed in", logger: "auth", req: "POST /api/sessions" },
  TRACE[3],
  { at: "03:11:59.880", level: "info", msg: "order o_77309 created", logger: "orders", req: "POST /api/orders" },
  TRACE[2],
];

const WORD: Record<Level, string> = { debug: "Debug", info: "Info", warn: "Warn", error: "Error" };

/** A log's level as the app shows it: a dot and a word, so it never rests on colour alone. */
export function LevelTag({ level }: { level: Level }) {
  return (
    <span className={`lg-lvl lg-lvl--${level}`}>
      <i aria-hidden="true" />
      {WORD[level]}
    </span>
  );
}

/**
 * An apiLens window as the Logs screens sit in it: the eagle and the page on the left, the
 * page's own controls on the right.
 */
export function AppFrame({ title, right, children, className = "" }: { title: React.ReactNode; right?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <div className={`lg-frame overflow-hidden rounded-[6px] border border-[#cfcabf] bg-card shadow-[0_24px_50px_-30px_rgba(22,20,15,0.4)] ${className}`}>
      <div className="flex min-h-[38px] items-center gap-3 border-b border-rule bg-paper-2 px-3 py-1.5">
        <Eagle size={16} />
        <span className="flex min-w-0 items-center gap-4 text-[12.5px]">{title}</span>
        {right && <span className="ml-auto flex shrink-0 items-center gap-2 text-[12px] text-muted">{right}</span>}
      </div>
      {children}
    </div>
  );
}

/** The range picker of the Logs page: last hour, 6 hours, 24 hours, 7 days. */
export function Ranges() {
  return (
    <span className="hidden overflow-hidden rounded-[4px] border border-rule bg-card font-mono text-[11px] md:flex">
      {["1h", "6h", "24h", "7d"].map((r, i) => (
        <span key={r} className={`px-2 py-[3px] ${i ? "border-l border-rule" : ""} ${i === 0 ? "bg-paper-2 text-ink" : "text-muted"}`}>
          {r}
        </span>
      ))}
    </span>
  );
}
