import { Eagle } from "@/components/logos";

/**
 * The frame every API monitoring screen sits in: the "+" marks on an unclipped wrapper, a 4 px
 * ruled window like the Incident File's, and one quiet top bar naming the project and the page,
 * as the app's shell does (northwind shop, then Traffic or Explore).
 */
export function Screen({
  page,
  right,
  className = "",
  children,
}: {
  /** The page's name in the top bar. */
  page: string;
  /** Anything at the end of the top bar (the range, Live). */
  right?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`marks ${className}`}>
      <div className="overflow-hidden rounded-[4px] border border-[#cfcabf] bg-card shadow-[0_30px_60px_-34px_rgba(22,20,15,0.45),0_1px_2px_rgba(22,20,15,0.06)]">
        <div className="flex items-center gap-2.5 border-b border-rule bg-paper px-4 py-2">
          <Eagle size={16} />
          <span className="hidden text-[12.5px] text-muted sm:inline">northwind shop</span>
          <span className="text-[12.5px] font-medium text-ink">{page}</span>
          {right && <span className="ml-auto flex items-center gap-3 text-[12px] text-muted">{right}</span>}
        </div>
        {children}
      </div>
    </div>
  );
}

/** A filter as the app's filter bar shows it: the field, then its value. */
export function Pill({ field, value, mono = false }: { field: string; value: string; mono?: boolean }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[3px] border border-rule bg-card px-2 py-[2px] text-[12px]">
      <span className="text-muted">{field}</span>
      <span className={`text-ink ${mono ? "font-mono text-[11.5px]" : ""}`}>{value}</span>
    </span>
  );
}

/** Live, as the Traffic toolbar shows it while the page reads itself again every 30 s. */
export function Live() {
  return (
    <span className="flex items-center gap-1.5 text-ink/80">
      <i className="am-live block h-1.5 w-1.5 rounded-full bg-green" />
      Live
    </span>
  );
}
