/**
 * Small pieces of GitHub's own UI for the Fixes page: octicons (MIT), the bot label, a check row
 * and a diff, so every GitHub screen on the page reads the same. One demo story throughout:
 * northwind/shop, release v2.41.1 (#431) broke checkout for buyers with no coupon, fix #432.
 */

const ICONS = {
  check:
    "M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z",
  x: "M3.72 3.72a.75.75 0 0 1 1.06 0L8 6.94l3.22-3.22a.749.749 0 0 1 1.275.326.749.749 0 0 1-.215.734L9.06 8l3.22 3.22a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215L8 9.06l-3.22 3.22a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042L6.94 8 3.72 4.78a.75.75 0 0 1 0-1.06Z",
  pr: "M1.5 3.25a2.25 2.25 0 1 1 3 2.122v5.256a2.251 2.251 0 1 1-1.5 0V5.372A2.25 2.25 0 0 1 1.5 3.25Zm5.677-.177L9.573.677A.25.25 0 0 1 10 .854V2.5h1A2.5 2.5 0 0 1 13.5 5v5.628a2.251 2.251 0 1 1-1.5 0V5a1 1 0 0 0-1-1h-1v1.646a.25.25 0 0 1-.427.177L7.177 3.427a.25.25 0 0 1 0-.354ZM3.75 2.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm0 9.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm8.25.75a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0Z",
  lock: "M4 4a4 4 0 0 1 8 0v2h.25c.966 0 1.75.784 1.75 1.75v5.5A1.75 1.75 0 0 1 12.25 15h-8.5A1.75 1.75 0 0 1 2 13.25v-5.5C2 6.784 2.784 6 3.75 6H4Zm8.25 3.5h-8.5a.25.25 0 0 0-.25.25v5.5c0 .138.112.25.25.25h8.5a.25.25 0 0 0 .25-.25v-5.5a.25.25 0 0 0-.25-.25ZM10.5 6V4a2.5 2.5 0 1 0-5 0v2Z",
  dot: "M8 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8Z",
  eye: "M8 2c1.981 0 3.671.992 4.933 2.078 1.27 1.091 2.187 2.345 2.637 3.023a1.62 1.62 0 0 1 0 1.798c-.45.678-1.367 1.932-2.637 3.023C11.67 13.008 9.981 14 8 14c-1.981 0-3.671-.992-4.933-2.078C1.797 10.83.88 9.576.43 8.898a1.62 1.62 0 0 1 0-1.798c.45-.677 1.367-1.931 2.637-3.022C4.33 2.992 6.019 2 8 2ZM1.679 7.932a.12.12 0 0 0 0 .136c.411.622 1.241 1.75 2.366 2.717C5.176 11.758 6.527 12.5 8 12.5c1.473 0 2.825-.742 3.955-1.715 1.124-.967 1.954-2.096 2.366-2.717a.12.12 0 0 0 0-.136c-.412-.621-1.242-1.75-2.366-2.717C10.824 4.242 9.473 3.5 8 3.5c-1.473 0-2.825.742-3.955 1.715-1.124.967-1.954 2.096-2.366 2.717ZM8 10a2 2 0 1 1-.001-3.999A2 2 0 0 1 8 10Z",
} as const;

export function Octicon({ name, size = 16, className }: { name: keyof typeof ICONS; size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} fill="currentColor" aria-hidden="true" className={`shrink-0 ${className ?? ""}`}>
      <path d={ICONS[name]} />
    </svg>
  );
}

/** GitHub's small "bot" label next to an app's name. */
export const Bot = () => <span className="rounded-full border border-[#d0d7de] px-1.5 text-[10.5px] leading-[1.6] text-[#59636e]">bot</span>;

/** A branch name the way GitHub sets it. */
export const Branch = ({ children }: { children: React.ReactNode }) => (
  <code className="rounded-[6px] bg-[#ddf4ff] px-1.5 py-px font-mono text-[11.5px] text-[#0969da]">{children}</code>
);

/** The one change in fix #432, in orders/coupons.py. */
export const DIFF: { k: " " | "-" | "+"; n: number | null; code: string }[] = [
  { k: " ", n: 42, code: "def apply_coupon(cart, code):" },
  { k: " ", n: 43, code: "    coupon = Coupon.find(code)" },
  { k: "+", n: 44, code: "    if coupon is None:" },
  { k: "+", n: 45, code: "        return cart.total" },
  { k: " ", n: 46, code: "    return cart.total * (1 - coupon.percent / 100)" },
];

/** A unified diff, GitHub's colours, line numbers on the left. */
export function Diff({ file, className }: { file: string; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-[6px] border border-[#d0d7de] ${className ?? ""}`}>
      <p className="flex items-center justify-between gap-3 border-b border-[#d0d7de] bg-[#f6f8fa] px-3 py-1.5 font-mono text-[11.5px] text-[#1f2328]">
        <span className="truncate">{file}</span>
        <span className="shrink-0">
          <span className="text-green">+2</span> <span className="text-red">−0</span>
        </span>
      </p>
      <div className="overflow-x-auto bg-white font-mono text-[12px] leading-[1.8] text-[#1f2328]">
        {DIFF.map((l, i) => (
          <div
            key={l.n ?? i}
            className={`fx-line flex min-w-max ${l.k === "+" ? "fx-add bg-[#dafbe1]" : ""}`}
            style={{ "--i": i } as React.CSSProperties}
          >
            <span className={`w-10 shrink-0 select-none pr-2 text-right ${l.k === "+" ? "bg-[#ccffd8] text-[#1f2328]/60" : "text-[#8c959f]"}`}>{l.n}</span>
            <span className={`w-5 shrink-0 select-none text-center ${l.k === "+" ? "text-green" : "text-transparent"}`}>{l.k}</span>
            <span className="whitespace-pre pr-6">{l.code}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
