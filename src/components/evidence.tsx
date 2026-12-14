export type DiffLine = { kind: "-" | "+" | " "; code: string };

/** IF/Artifact: a document with a typed header bar, 2 px corners and a 1 px ink rule. */
export function Artifact({
  type,
  refLabel,
  title,
  children,
  className,
  style,
}: {
  type: string;
  refLabel?: string;
  title: string;
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div className={`overflow-hidden rounded-[2px] border border-ink bg-card ${className ?? ""}`} style={style}>
      <div className="flex items-center justify-between gap-2.5 border-b border-ink bg-paper-2 px-3.5 py-[9px]">
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.06em]">{type}</span>
        {refLabel && <span className="truncate font-mono text-[11px] text-muted">{refLabel}</span>}
      </div>
      <div className="flex flex-col gap-2 p-4">
        <p className="text-[15px] font-medium leading-snug">{title}</p>
        {children && <div className="whitespace-pre-line font-mono text-[13px] leading-[1.6] text-muted">{children}</div>}
      </div>
    </div>
  );
}

/** IF/Diff line: removed lines on red, added on green, context plain. */
export function Diff({ lines, className }: { lines: DiffLine[]; className?: string }) {
  return (
    <div className={`overflow-x-auto font-mono text-[13px] leading-[1.6] ${className ?? ""}`}>
      {lines.map((l, i) => (
        <div key={i} className={`flex min-w-max gap-3 px-3 py-1 ${l.kind === "-" ? "bg-red-bg" : l.kind === "+" ? "bg-green-bg" : ""}`}>
          <span aria-hidden="true" className={l.kind === "-" ? "text-red" : l.kind === "+" ? "text-green" : "text-muted"}>
            {l.kind === "-" ? "−" : l.kind}
          </span>
          <span className="whitespace-pre">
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
