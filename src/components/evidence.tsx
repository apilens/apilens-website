import type { DiffLine } from "@/lib/bugs";

/** A piece of evidence: a document with a typed header, sharp corners and an ink rule. */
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
      <div className="flex items-center justify-between gap-3 border-b border-ink bg-paper-2 px-3.5 py-2">
        <span className="kicker text-[11px]">{type}</span>
        {refLabel && <span className="truncate font-mono text-[11px] text-muted">{refLabel}</span>}
      </div>
      <div className="px-4 py-3.5">
        <p className="text-[15px] font-medium leading-snug">{title}</p>
        {children && <div className="mt-1.5 font-mono text-[13px] leading-[1.6] text-muted">{children}</div>}
      </div>
    </div>
  );
}

/** Lines of a diff, coloured the way a diff is: red removed, green added. */
export function Diff({ lines, className }: { lines: DiffLine[]; className?: string }) {
  return (
    <div className={`overflow-x-auto rounded-[2px] border border-rule bg-card font-mono text-[13px] leading-[1.7] ${className ?? ""}`}>
      {lines.map((l, i) => (
        <div
          key={i}
          className={`flex gap-3 whitespace-pre px-3 ${l.kind === "-" ? "bg-red-bg" : l.kind === "+" ? "bg-green-bg" : ""}`}
        >
          <span aria-hidden="true" className={l.kind === "-" ? "text-red" : l.kind === "+" ? "text-green" : "text-muted"}>
            {l.kind === "-" ? "−" : l.kind}
          </span>
          <span>
            <span className="sr-only">{l.kind === "-" ? "removed: " : l.kind === "+" ? "added: " : ""}</span>
            {l.code}
          </span>
        </div>
      ))}
    </div>
  );
}

/** A link-looking chip that names the evidence a claim came from. */
export function Receipt({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-[2px] bg-green-bg px-2 py-0.5 font-mono text-[12px] text-green">
      ↗ {children}
    </span>
  );
}
