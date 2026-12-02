import Image from "next/image";

/** The supplied wordmark file for the background it sits on (never restyled). */
export function Wordmark({ on = "light", height = 18 }: { on?: "light" | "dark"; height?: number }) {
  // Artwork is 9241 x 1434.
  const width = Math.round((height * 9241) / 1434);
  return (
    // eslint-disable-next-line @next/next/no-img-element -- a 3 KB SVG; the image optimiser adds nothing
    <img src={`/brand/apilens-wordmark-${on}.svg`} alt="APILens" width={width} height={height} />
  );
}

/** The eagle sketch for the background it sits on. Below 48 px use the favicon instead. */
export function Eagle({
  on = "light",
  size,
  priority,
  className,
}: {
  on?: "light" | "dark";
  size: number;
  priority?: boolean;
  className?: string;
}) {
  return (
    <Image
      src={`/brand/eagle-${on}.png`}
      alt=""
      width={1200}
      height={1200}
      sizes={`${size}px`}
      priority={priority}
      draggable={false}
      className={className}
    />
  );
}

/** Where the eye sits in the eagle artwork, as fractions of its box. */
export const EYE = { x: 0.405, y: 0.352 };
