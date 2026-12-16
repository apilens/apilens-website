/** The product, one module per page under /product/<slug>. The nav's Product menu and every
 * module page read this list, so names and order stay the same everywhere. */
export type Module = {
  slug: string;
  name: string;
  /** Two-part headline: plain first half, muted second half. */
  title: string;
  tail: string;
};

export const MODULES: Module[] = [
  { slug: "api-monitoring", name: "API monitoring", title: "Every request,", tail: "fast or failing." },
  { slug: "errors", name: "Errors", title: "Every crash,", tail: "with the line behind it." },
  { slug: "logs", name: "Logs", title: "Your logs,", tail: "beside each request." },
  { slug: "request-steps", name: "Request steps", title: "Each step,", tail: "and the slow one." },
  { slug: "real-users", name: "Real users", title: "What users saw,", tail: "played back." },
  { slug: "releases", name: "Releases", title: "Which update", tail: "broke it." },
  { slug: "api-customers", name: "API customers", title: "Who calls you,", tail: "and who is hit." },
  { slug: "alerts", name: "Alerts and uptime", title: "Know first.", tail: "Before your users do." },
  { slug: "fixes", name: "Fixes", title: "A fix,", tail: "ready to review." },
];

export const moduleHref = (slug: string) => `/product/${slug}`;
export const getModule = (slug: string) => MODULES.find((m) => m.slug === slug)!;
