import Image from "next/image";
import type { SimpleIcon } from "simple-icons";
import {
  siAnthropic,
  siDjango,
  siExpress,
  siFastapi,
  siFastify,
  siFlask,
  siGithub,
  siGooglegemini,
  siHono,
  siJavascript,
  siKoa,
  siNestjs,
  siSpringboot,
  siGithubactions,
  siNodedotjs,
  siOpenjdk,
  siOpentelemetry,
  siPagerduty,
  siPostgresql,
  siPython,
  siSafari,
  siStripe,
} from "simple-icons";

/** Third-party marks in their own colours (simple-icons, CC0). */
export const LOGOS = {
  anthropic: siAnthropic,
  gemini: siGooglegemini,
  django: siDjango,
  express: siExpress,
  fastapi: siFastapi,
  fastify: siFastify,
  flask: siFlask,
  hono: siHono,
  js: siJavascript,
  koa: siKoa,
  nestjs: siNestjs,
  springboot: siSpringboot,
  github: siGithub,
  actions: siGithubactions,
  node: siNodedotjs,
  java: siOpenjdk,
  otel: siOpentelemetry,
  pagerduty: siPagerduty,
  postgres: siPostgresql,
  python: siPython,
  safari: siSafari,
  stripe: siStripe,
} satisfies Record<string, SimpleIcon>;

export type LogoName = keyof typeof LOGOS | "slack";

export function Logo({ name, size = 16, mono, className }: { name: LogoName; size?: number; mono?: string; className?: string }) {
  if (name === "slack") return <Slack size={size} className={className} />;
  const icon = LOGOS[name];
  return (
    <svg role="img" aria-label={icon.title} viewBox="0 0 24 24" width={size} height={size} className={`shrink-0 ${className ?? ""}`} fill={mono ?? `#${icon.hex}`}>
      <path d={icon.path} />
    </svg>
  );
}

/** Slack's four-colour mark (not in simple-icons). */
function Slack({ size, className }: { size: number; className?: string }) {
  return (
    <svg role="img" aria-label="Slack" viewBox="0 0 54 54" width={size} height={size} className={`shrink-0 ${className ?? ""}`}>
      <path
        fill="#36C5F0"
        d="M19.712.133a5.381 5.381 0 0 0-5.376 5.387 5.381 5.381 0 0 0 5.376 5.386h5.376V5.52A5.381 5.381 0 0 0 19.712.133m0 14.365H5.376A5.381 5.381 0 0 0 0 19.884a5.381 5.381 0 0 0 5.376 5.387h14.336a5.381 5.381 0 0 0 5.376-5.387 5.381 5.381 0 0 0-5.376-5.386"
      />
      <path
        fill="#2EB67D"
        d="M53.76 19.884a5.381 5.381 0 0 0-5.376-5.386 5.381 5.381 0 0 0-5.376 5.386v5.387h5.376a5.381 5.381 0 0 0 5.376-5.387m-14.336 0V5.52A5.381 5.381 0 0 0 34.048.133a5.381 5.381 0 0 0-5.376 5.387v14.364a5.381 5.381 0 0 0 5.376 5.387 5.381 5.381 0 0 0 5.376-5.387"
      />
      <path
        fill="#ECB22E"
        d="M34.048 54a5.381 5.381 0 0 0 5.376-5.387 5.381 5.381 0 0 0-5.376-5.386h-5.376v5.386A5.381 5.381 0 0 0 34.048 54m0-14.365h14.336a5.381 5.381 0 0 0 5.376-5.386 5.381 5.381 0 0 0-5.376-5.387H34.048a5.381 5.381 0 0 0-5.376 5.387 5.381 5.381 0 0 0 5.376 5.386"
      />
      <path
        fill="#E01E5A"
        d="M0 34.249a5.381 5.381 0 0 0 5.376 5.386 5.381 5.381 0 0 0 5.376-5.386v-5.387H5.376A5.381 5.381 0 0 0 0 34.25m14.336-.001v14.364A5.381 5.381 0 0 0 19.712 54a5.381 5.381 0 0 0 5.376-5.387V34.25a5.381 5.381 0 0 0-5.376-5.387 5.381 5.381 0 0 0-5.376 5.387"
      />
    </svg>
  );
}

/** The APILens eagle, light or dark artwork. */
export function Eagle({ size = 28, onDark = false, className }: { size?: number; onDark?: boolean; className?: string }) {
  return (
    <Image
      src={`/brand/eagle-${onDark ? "dark" : "light"}-128.png`}
      width={size}
      height={size}
      alt=""
      aria-hidden="true"
      unoptimized
      style={{ width: size, height: size }}
      className={`shrink-0 ${className ?? ""}`}
    />
  );
}

/** The word "APILens" as in the product: Chakra Petch Bold, "Lens" in the eagle eye's indigo (`.brand-word`). */
export function Wordmark({ onDark = false, size, label }: { onDark?: boolean; size: number; label?: boolean }) {
  return (
    <span {...(label ? { role: "img", "aria-label": "APILens" } : { "aria-hidden": true })} className={`brand-word ${onDark ? "brand-word--on-dark" : ""}`} style={{ fontSize: size }}>
      API<span className="brand-word__lens">Lens</span>
    </span>
  );
}

/** Eagle + word, as in the product's lockup: the word at 0.64 of the eagle, 0.43 of it apart. */
export function Lockup({ onDark = false, height = 28 }: { onDark?: boolean; height?: number }) {
  return (
    <span role="img" aria-label="APILens" className="inline-flex items-center" style={{ gap: Math.round(height * 0.43) }}>
      <Eagle size={height} onDark={onDark} />
      <Wordmark onDark={onDark} size={Math.round(height * 0.64)} />
    </span>
  );
}

/** A person's initials in a coloured disc. */
export function Avatar({ name, tone = "#57606a", size = 20 }: { name: string; tone?: string; size?: number }) {
  return (
    <span
      aria-hidden="true"
      className="inline-flex shrink-0 items-center justify-center rounded-full font-sans font-semibold text-white"
      style={{ width: size, height: size, background: tone, fontSize: Math.round(size * 0.45) }}
    >
      {name.slice(0, 1).toUpperCase()}
    </span>
  );
}
