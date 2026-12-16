/**
 * "+" on the four corners of the page's content column, for sections that have no chapter rail
 * (the hero and the footer), so every section carries the same proof marks. Place it inside a
 * relatively positioned `PAGE` container; it lines up with the content edges at every width.
 */
export function FrameMarks({ tone = "ink" }: { tone?: "ink" | "paper" }) {
  return <div aria-hidden="true" className={`frame-marks ${tone === "paper" ? "frame-marks--paper" : ""}`} />;
}
