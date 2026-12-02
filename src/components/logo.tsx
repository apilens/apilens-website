/** The APILens mark: an aperture (three rings) with the focal point lit. */
export function LogoMark({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <circle cx="16" cy="16" r="14.5" stroke="url(#lm-a)" strokeWidth="1.5" />
      <circle cx="16" cy="16" r="9.5" stroke="rgba(255,255,255,0.55)" strokeWidth="1.5" />
      <circle cx="16" cy="16" r="4" fill="url(#lm-b)" />
      <defs>
        <linearGradient id="lm-a" x1="4" y1="4" x2="28" y2="28">
          <stop stopColor="#ffffff" />
          <stop offset="1" stopColor="#5eead4" />
        </linearGradient>
        <radialGradient id="lm-b" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(15 15) scale(5)">
          <stop stopColor="#ffffff" />
          <stop offset="1" stopColor="#5eead4" />
        </radialGradient>
      </defs>
    </svg>
  );
}

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark />
      <span className="text-[17px] font-semibold tracking-[-0.03em] text-ink">APILens</span>
    </span>
  );
}
