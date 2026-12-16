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

export type LogoName = keyof typeof LOGOS | "slack" | "starlette" | "litestar" | "gmail";

export function Logo({ name, size = 16, mono, className }: { name: LogoName; size?: number; mono?: string; className?: string }) {
  if (name === "slack") return <Slack size={size} className={className} />;
  if (name === "gmail") return <Gmail size={size} className={className} />;
  if (name === "starlette") return <Starlette size={size} className={className} />;
  if (name === "litestar") return <Litestar size={size} className={className} />;
  const icon = LOGOS[name];
  return (
    <svg role="img" aria-label={icon.title} viewBox="0 0 24 24" width={size} height={size} className={`shrink-0 ${className ?? ""}`} fill={mono ?? `#${icon.hex}`}>
      <path d={icon.path} />
    </svg>
  );
}

/** Gmail's mark in its own five colours (the 2020 "M"), drawn as Google ships it, not the flat
 *  one-colour icon. Exported for views that list app icons directly. */
export function Gmail({ size, className }: { size: number; className?: string }) {
  return (
    <svg role="img" aria-label="Gmail" viewBox="52 42 88 66" width={size} height={Math.round((size * 66) / 88)} className={`shrink-0 ${className ?? ""}`}>
      <path fill="#4285f4" d="M58 108h14V74L52 59v43c0 3.32 2.69 6 6 6" />
      <path fill="#34a853" d="M120 108h14c3.32 0 6-2.69 6-6V59l-20 15" />
      <path fill="#fbbc04" d="M120 48v26l20-15v-8c0-7.42-8.47-11.65-14.4-7.2" />
      <path fill="#ea4335" d="M72 74V48l24 18 24-18v26L96 92" />
      <path fill="#c5221f" d="M52 51v8l20 15V48l-5.6-4.2c-5.94-4.45-14.4-.22-14.4 7.2" />
    </svg>
  );
}

/** Starlette's star (from encode/starlette docs/img/starlette.svg, the wordmark left out). */
function Starlette({ size, className }: { size: number; className?: string }) {
  return (
    <svg role="img" aria-label="Starlette" viewBox="617.5 172 148.5 148.5" width={size} height={size} className={`shrink-0 ${className ?? ""}`}>
      <path fill="#ffdc65" d="m760.74 252.477-36.46-16.889-2.623-40.096c-.184-2.808-3.636-4.034-5.549-1.971l-27.329 29.456-38.944-9.895c-2.727-.693-4.96 2.212-3.59 4.669l19.57 35.094-21.446 33.98c-1.502 2.379.571 5.401 3.331 4.857l39.424-7.767 25.69 30.896c1.799 2.163 5.313 1.126 5.649-1.667l4.796-39.895 37.323-14.885c2.611-1.042 2.711-4.704.158-5.887z" />
      <path fill="#fff182" d="m680.765 179.618c.974 3.352 2.326 16.744 3.054 24.528.115 1.224-1.54 1.704-2.099.61-3.555-6.962-9.587-18.995-10.561-22.347-.771-2.653.755-5.428 3.408-6.198 2.652-.771 5.427.755 6.198 3.407z" />
      <path fill="#fff182" d="m757.849 207c-2.87 1.987-12.368 11.525-17.843 17.105-.861.877.12 2.294 1.244 1.797 7.15-3.159 19.421-8.691 22.292-10.678 2.271-1.572 2.838-4.688 1.266-6.959s-4.687-2.837-6.959-1.265z" />
      <path fill="#fff182" d="m760.413 296.075c-2.765-2.131-14.738-8.281-21.717-11.802-1.097-.554-2.149.812-1.334 1.731 5.183 5.852 14.181 15.863 16.946 17.994 2.188 1.686 5.328 1.279 7.015-.909 1.685-2.188 1.278-5.328-.91-7.014z" />
      <path fill="#fff182" d="m622.585 247.116c3.49.091 16.66 2.872 24.296 4.543 1.2.263 1.155 1.985-.057 2.185-7.713 1.271-21.01 3.363-24.5 3.272-2.761-.072-4.941-2.369-4.869-5.13.072-2.762 2.368-4.942 5.13-4.87z" />
      <path fill="#fdc850" d="m722.61 210.073-.954-14.581c-.184-2.808-3.636-4.034-5.55-1.971l-27.329 29.456-38.944-9.895c-2.727-.693-4.96 2.212-3.59 4.669l19.57 35.094-21.446 33.98c-1.502 2.379.571 5.401 3.331 4.857l5.247-1.034c23.439-43.46 55.4-70.122 69.665-80.575z" />
    </svg>
  );
}

/** Litestar's shooting-star badge (litestar-org/branding, "Badge - Blue and Yellow"). */
function Litestar({ size, className }: { size: number; className?: string }) {
  return (
    <svg role="img" aria-label="Litestar" viewBox="15.9 15.9 343.5 343.5" width={size} height={size} className={`shrink-0 ${className ?? ""}`}>
      <path fill="#edb641" d="M 147.625 240.3125 C 161.5 233.984375 173.554688 227.011719 183.425781 220.550781 C 202.304688 208.203125 226.4375 185.242188 227.761719 183.410156 L 218.917969 177.503906 L 211.257812 172.386719 L 235.503906 171.441406 L 243.296875 171.136719 L 245.414062 163.640625 L 252.007812 140.304688 L 260.402344 163.054688 L 263.097656 170.363281 L 270.890625 170.058594 L 295.136719 169.113281 L 276.078125 184.117188 L 269.953125 188.9375 L 272.652344 196.25 L 281.046875 218.996094 L 260.871094 205.523438 L 254.390625 201.195312 L 248.265625 206.015625 L 229.207031 221.023438 L 232.480469 209.425781 L 235.796875 197.691406 L 236.207031 196.234375 C 213.003906 213.585938 180.546875 230.304688 161.140625 236.488281 C 156.6875 237.90625 152.183594 239.179688 147.625 240.3125 Z M 101.992188 258.078125 C 136.382812 256.734375 177.355469 248 217.675781 222.363281 L 209.90625 249.867188 L 254.910156 214.4375 L 302.539062 246.246094 L 282.71875 192.539062 L 327.71875 157.109375 L 270.46875 159.34375 L 250.648438 105.636719 L 235.085938 160.726562 L 177.835938 162.964844 L 210.980469 185.097656 C 189.164062 204.921875 134.445312 247.195312 61.957031 250.03125 C 47.300781 250.601562 31.914062 249.558594 15.933594 246.394531 C 15.933594 246.394531 52.011719 260.035156 101.992188 258.078125 " />
      <path fill="#edb641" d="M 250.789062 78.96875 C 190.78125 78.96875 142.140625 127.570312 142.140625 187.519531 C 142.140625 198.875 143.886719 209.816406 147.121094 220.101562 C 151.847656 217.75 156.363281 215.316406 160.660156 212.84375 C 158.394531 204.789062 157.183594 196.296875 157.183594 187.519531 C 157.183594 135.871094 199.089844 93.996094 250.789062 93.996094 C 302.484375 93.996094 344.390625 135.871094 344.390625 187.519531 C 344.390625 239.171875 302.484375 281.042969 250.789062 281.042969 C 222.75 281.042969 197.597656 268.722656 180.441406 249.210938 C 175.453125 251.152344 170.402344 252.917969 165.289062 254.511719 C 185.183594 279.816406 216.082031 296.070312 250.789062 296.070312 C 310.792969 296.070312 359.433594 247.472656 359.433594 187.519531 C 359.433594 127.570312 310.792969 78.96875 250.789062 78.96875 " />
      <path fill="#edb641" d="M 92.292969 173.023438 L 98.289062 191.460938 L 117.691406 191.460938 L 101.992188 202.855469 L 107.988281 221.292969 L 92.292969 209.898438 L 76.59375 221.292969 L 82.589844 202.855469 L 66.894531 191.460938 L 86.296875 191.460938 L 92.292969 173.023438 " />
      <path fill="#edb641" d="M 120.214844 112.25 L 125.390625 128.167969 L 142.140625 128.167969 L 128.589844 138 L 133.765625 153.917969 L 120.214844 144.082031 L 106.664062 153.917969 L 111.839844 138 L 98.289062 128.167969 L 115.039062 128.167969 L 120.214844 112.25 " />
      <path fill="#edb641" d="M 34.695312 209.136719 L 37.71875 218.421875 L 47.492188 218.421875 L 39.585938 224.160156 L 42.605469 233.449219 L 34.695312 227.707031 L 26.792969 233.449219 L 29.8125 224.160156 L 21.90625 218.421875 L 31.679688 218.421875 L 34.695312 209.136719 " />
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
