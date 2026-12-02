const ITEMS = [
  "Metrics never sampled",
  "Errors never sampled",
  "Search inside request bodies",
  "LLM cost per endpoint",
  "Distributed traces",
  "OpenTelemetry native",
  "MIT licensed",
  "Self-host in one command",
  "Python · Node · Java",
];

/** A slow ticker of the product's promises, faded at both edges. */
export function Marquee() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div
      className="relative overflow-hidden border-y border-line py-5"
      style={{ maskImage: "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)" }}
    >
      <div className="marquee-track flex w-max gap-12">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-12 whitespace-nowrap text-[15px] tracking-[-0.01em] text-ink-2">
            {t}
            <span className="h-1 w-1 rounded-full bg-lens/60" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}
