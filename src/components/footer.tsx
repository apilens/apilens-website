import { CONTACT_URL, DOCS_URL, GITHUB_URL, LOGIN_URL, SIGNUP_URL } from "@/lib/links";
import { Wordmark } from "./brand";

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

export function Footer() {
  return (
    <footer data-tone="night" className="night">
      <div className="wrap grid grid-cols-2 gap-x-10 gap-y-12 py-16 md:grid-cols-[1.5fr_repeat(3,1fr)]">
        <div className="col-span-2 md:col-span-1">
          <Wordmark on="dark" height={18} />
          <p className="mt-5 max-w-[260px] text-[15px] leading-[1.5] text-snow-2">Open-source API observability. Nothing gets past it.</p>
        </div>
        {COLS.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <h3 className="text-[14px] font-medium">{c.title}</h3>
            <ul className="mt-4 space-y-2.5">
              {c.links.map(([label, href]) => (
                <li key={label}>
                  <a href={href} className="text-[15px] text-snow-2 transition-colors hover:text-snow">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="wrap flex flex-wrap justify-between gap-3 border-t border-night-line py-6 font-mono text-[12px] text-snow-2">
        <span>© {new Date().getFullYear()} APILens</span>
        <span>MIT licensed</span>
      </div>
    </footer>
  );
}
