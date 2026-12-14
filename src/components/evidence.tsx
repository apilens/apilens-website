export type DiffLine = { kind: "-" | "+" | " "; code: string };

/** IF/Diff line: removed lines on red, added on green, context plain. */
/** `wrap` lets prose lines wrap on narrow screens instead of scrolling sideways. */
export function Diff({ lines, className, wrap = false }: { lines: DiffLine[]; className?: string; wrap?: boolean }) {
  return (
    <div className={`overflow-x-auto font-mono text-[13px] leading-[1.6] ${className ?? ""}`}>
      {lines.map((l, i) => (
        <div key={i} className={`flex gap-3 px-3 py-1 ${wrap ? "" : "min-w-max"} ${l.kind === "-" ? "bg-red-bg" : l.kind === "+" ? "bg-green-bg" : ""}`}>
          <span aria-hidden="true" className={l.kind === "-" ? "text-red" : l.kind === "+" ? "text-green" : "text-muted"}>
            {l.kind === "-" ? "−" : l.kind}
          </span>
          <span className={wrap ? "whitespace-pre-wrap" : "whitespace-pre"}>
            <span className="sr-only">{l.kind === "-" ? "removed: " : l.kind === "+" ? "added: " : ""}</span>
            {l.code}
          </span>
        </div>
      ))}
    </div>
  );
}

/** A green chip naming the evidence a claim came from. */
export function Receipt({ children }: { children: React.ReactNode }) {
  return <span className="inline-flex rounded-[2px] bg-green-bg px-2 py-[3px] font-mono text-[12px] text-green">↗ {children}</span>;
}
