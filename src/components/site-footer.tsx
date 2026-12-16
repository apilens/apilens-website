import { CONTACT_URL, DOCS_URL, EARLY_ACCESS_URL } from "@/lib/links";
import { DotWordmark } from "./dot-wordmark";
import { PAGE } from "./incident";

/** The footer's columns: the page's own parts, then only docs pages that are live. */
const FOOTER: [string, [string, string][]][] = [
  ["Product", [["How it works", "/#how"], ["Setup", "/#plugs"], ["Our promises", "/#rules"], ["Questions", "/#faq"]]],
  ["Pricing", [["Plans", "/#bill"], ["Compare plans", "/#compare"], ["Get early access", EARLY_ACCESS_URL]]],
  [
    "Docs",
    [
      ["Introduction", `${DOCS_URL}/getting-started/introduction`],
      ["Quickstart", `${DOCS_URL}/getting-started/quickstart`],
      ["Python setup", `${DOCS_URL}/sdk/python-setup`],
      ["Ingest API", `${DOCS_URL}/ingest/ingest-api`],
    ],
  ],
  ["Company", [["Contact", CONTACT_URL], ["Privacy", "/privacy"], ["Terms", "/terms"]]],
];

/**
 * The site's footer, after openscale.so: the closing call to action, link columns between hairlines,
 * one quiet row, then the eagle and the word in specks. On the page's own paper, so it is light in light
 * mode and dark in dark mode. Shared by the home page and every product page.
 */
export function SiteFooter() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-rule bg-paper text-ink">
      <div className={`${PAGE} relative flex flex-col gap-[clamp(32px,5vh,56px)] pt-[clamp(48px,8vh,96px)] pb-[clamp(4px,1vh,12px)]`}>
        {/* the closing call to action, centred like the hero */}
        <div className="flex flex-col items-center gap-[clamp(20px,3.6vh,32px)] text-center">
          <p className="serif text-[clamp(40px,min(5.6vw,9vh),80px)] leading-none">
            Set it up before
            <br />
            <em>something breaks.</em>
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <a href={EARLY_ACCESS_URL} className="btn btn-ink btn-press">
              Get early access <span aria-hidden="true" className="btn-arrow">→</span>
            </a>
            <a href={DOCS_URL} className="btn btn-line btn-press">
              Read the docs
            </a>
          </div>
        </div>

        {/* after openscale.so: one framed box, link columns between hairlines, the quiet row last */}
        <div className="border border-rule">
          <nav aria-label="Footer" className="grid grid-cols-2 lg:grid-cols-4">
            {FOOTER.map(([heading, links]) => (
              <div key={heading} className="foot-col px-5 py-7 sm:px-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink">{heading}</p>
                <ul className="mt-4 flex flex-col gap-2.5 text-[14px]">
                  {links.map(([label, href]) => (
                    <li key={label}>
                      <a href={href} className="text-muted transition-colors hover:text-ink">
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-rule px-5 py-4 text-[13px] text-muted sm:px-6">
            <span>© {new Date().getFullYear()} apiLens. All rights reserved.</span>
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-ink">
              <span className="text-muted">{"//"}</span> Monitoring and observability that fixes things <span className="text-muted">{"//"}</span>
            </span>
          </div>
        </div>

        {/* the sign-off: the eagle and the word in specks that gather in view and part under the mouse */}
        <DotWordmark className="-mx-1 -mt-[clamp(4px,1vh,16px)] -mb-2" />
      </div>
    </footer>
  );
}
