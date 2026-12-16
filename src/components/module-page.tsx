import { PageRails } from "./page-rails";
import "./setup-view.css";
import { DOCS_URL, EARLY_ACCESS_URL } from "@/lib/links";
import { MODULES, getModule, moduleHref } from "@/lib/modules";
import { FrameMarks } from "./frame-marks";
import { PAGE } from "./incident";
import { Nav } from "./nav";
import { RevealObserver } from "./reveal";
import { SiteFooter } from "./site-footer";

/**
 * The frame every product page shares (/product/<slug>): the nav, a centred hero with the module's
 * product screen under it, the page's own sections, the other modules, and the site footer.
 *
 * Pages only bring their words and their screens: `lede` and `visual` for the hero, and sections
 * as children, each a `Chapter` without a `time` (centred, full width, one laptop screen tall).
 */
export function ModulePage({
  slug,
  lede,
  visual,
  children,
}: {
  slug: string;
  /** One or two plain sentences under the headline. */
  lede: string;
  /** The module's product screen, shown under the headline. Keep it under ~400px tall. */
  visual: React.ReactNode;
  children?: React.ReactNode;
}) {
  const m = getModule(slug);
  return (
    <>
      <Nav />
      <main className="calm-logos">
        <PageRails />
        <section id="page" aria-labelledby="module-h" className="relative isolate overflow-hidden bg-paper">
          <div className={`${PAGE} fit relative flex flex-col items-center justify-center gap-[clamp(14px,2.4vh,28px)] pb-[clamp(24px,4vh,64px)] pt-[calc(var(--nav)+clamp(16px,3.4vh,48px))] text-center`}>
            <FrameMarks />
            <p className="hero-in text-[14px] font-medium text-ink/70" style={{ "--d": "0ms" } as React.CSSProperties}>
              {m.name}
            </p>
            <h1 id="module-h" className="serif max-w-[1100px] text-[clamp(40px,min(5.6vw,8.4vh),80px)] leading-[1.04] lg:text-[clamp(36px,min(4.4vw,6.6vh),64px)]">
              {/* two lines on phones, one line on laptops so the product screen gets the room */}
              <span className="hero-line lg:!inline-block">
                <span style={{ "--d": "0ms" } as React.CSSProperties}>{m.title}</span>
              </span>{" "}
              <span className="hero-line lg:!inline-block">
                <em style={{ "--d": "120ms" } as React.CSSProperties}>{m.tail}</em>
              </span>
            </h1>
            <p className="hero-in max-w-[640px] text-balance text-[clamp(16px,min(1.4vw,2.2vh),19px)] leading-[1.5] text-muted" style={{ "--d": "260ms" } as React.CSSProperties}>
              {lede}
            </p>
            <div className="hero-in flex flex-wrap items-center justify-center gap-6" style={{ "--d": "380ms" } as React.CSSProperties}>
              <a href={EARLY_ACCESS_URL} className="btn btn-ink btn-press">
                Get early access <span aria-hidden="true" className="btn-arrow">→</span>
              </a>
              <a href={DOCS_URL} className="btn btn-line btn-press">
                Read the docs
              </a>
            </div>
            <div className="hero-in mt-[clamp(4px,1vh,12px)] w-full max-w-[1100px] text-left sm:px-[clamp(16px,2.6vw,48px)]" style={{ "--d": "520ms" } as React.CSSProperties}>
              {visual}
            </div>
          </div>
        </section>

        {children}

        <MoreModules slug={slug} />
        <SiteFooter />
      </main>
      <RevealObserver />
    </>
  );
}

/** The other modules, as the nav shows them, so a reader can keep going. */
function MoreModules({ slug }: { slug: string }) {
  const rest = MODULES.filter((m) => m.slug !== slug);
  return (
    <section aria-labelledby="more-h" className="bg-paper-2">
      <div className={`${PAGE} relative flex flex-col gap-[clamp(20px,3.6vh,40px)] py-[clamp(48px,9vh,112px)]`}>
        <FrameMarks />
        <h2 id="more-h" className="serif text-center text-[clamp(32px,min(3.6vw,5.4vh),48px)] leading-[1.05]">
          One request, <em>everything about it.</em>
        </h2>
        <ul className="marks relative mx-auto grid w-full sm:w-[calc(100%-2*clamp(16px,2.6vw,48px))] max-w-[1200px] grid-cols-1 border border-rule bg-card sm:grid-cols-2 lg:grid-cols-4">
          {rest.map((m, i) => (
            <li key={m.slug} className={`border-rule ${i ? "border-t" : ""} sm:border-t-0 ${i >= 2 ? "sm:border-t" : ""} ${i % 2 ? "sm:border-l" : ""} ${i >= 4 ? "lg:border-t" : "lg:border-t-0"} ${i % 4 ? "lg:border-l" : "lg:border-l-0"}`}>
              <a href={moduleHref(m.slug)} className="group flex h-full flex-col gap-3 px-6 py-5 transition-colors hover:bg-paper">
                <span className="text-[13.5px] font-medium text-ink/70">{m.name}</span>
                <span className="serif text-[21px] leading-[1.15]">
                  {m.title}
                  <br />
                  <span className="text-muted">{m.tail}</span>
                </span>
                <span className="nav-more mt-auto self-start">See it →</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
