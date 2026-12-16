import { AsciiField } from "./ascii-field";

/**
 * H0 · The hero's atmosphere, behind the words: a field of mono characters down each side that
 * leans away from the pointer. Decorative only, so it is hidden from assistive tech.
 */
export function HeroAura() {
  return (
    <>
      <div aria-hidden="true" className="ascii-veil ascii-veil-left">
        <AsciiField side="left" />
      </div>
      <div aria-hidden="true" className="ascii-veil ascii-veil-right">
        <AsciiField side="right" />
      </div>
    </>
  );
}
