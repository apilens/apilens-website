import { CONTACT_URL, DOCS_URL, GITHUB_URL, LOGIN_URL, SIGNUP_URL } from "@/lib/links";

const COLS = [
  {
    title: "Product",
    links: [
      ["How it works", "/#product"],
      ["Install", "/#install"],
      ["Pricing", "/#pricing"],
      ["Sign in", LOGIN_URL],
      ["Start free", SIGNUP_URL],
    ],
  },
  {
    title: "Developers",
    links: [
      ["Documentation", DOCS_URL],
      ["GitHub", GITHUB_URL],
      ["Self-hosting", "/#open-source"],
    ],
  },
  {
    title: "Company",
    links: [
      ["Contact", CONTACT_URL],
      ["Privacy", "/privacy"],
      ["Terms", "/terms"],
    ],
  },
];

/** No block of its own: the footer sits on the closing section's paper, and ends on the name. */
export function Footer() {
  return (
    <footer className="overflow-hidden bg-paper-2">
      <div className="wrap relative z-10 grid grid-cols-2 gap-x-10 gap-y-12 border-t border-mist py-14 md:grid-cols-[1.5fr_repeat(3,1fr)]">
        <div className="col-span-2 md:col-span-1">
          <p className="max-w-[260px] text-[15px] leading-[1.5] text-slate">Open-source API observability. Nothing gets past it.</p>
          <p className="mt-5 font-mono text-[12px] text-slate">© {new Date().getFullYear()} APILens · MIT licensed</p>
        </div>
        {COLS.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <h3 className="text-[14px] font-medium">{c.title}</h3>
            <ul className="mt-4 space-y-2.5">
              {c.links.map(([label, href]) => (
                <li key={label}>
                  <a href={href} className="text-[15px] text-slate transition-colors hover:text-ink">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div aria-hidden="true" className="wrap -mt-5 pb-[clamp(18px,2.6vw,40px)]">
        <div className="bigname">
          <span>APILens</span>
          <span className="live">APILens</span>
        </div>
      </div>
    </footer>
  );
}
