import { CONTACT_URL, DOCS_URL, GITHUB_URL, LOGIN_URL, SIGNUP_URL } from "@/lib/links";
import { Logo } from "./logo";

const COLS = [
  {
    title: "Product",
    links: [
      ["How it works", "#product"],
      ["AI calls", "#ai"],
      ["Pricing", "#pricing"],
      ["Sign in", LOGIN_URL],
      ["Start free", SIGNUP_URL],
    ],
  },
  {
    title: "Developers",
    links: [
      ["Documentation", DOCS_URL],
      ["GitHub", GITHUB_URL],
      ["Self-hosting", "#open-source"],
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
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-[1180px] grid-cols-[1.4fr_repeat(3,1fr)] gap-10 px-6 py-16 max-md:grid-cols-2">
        <div className="max-md:col-span-2">
          <Logo />
          <p className="mt-4 max-w-[280px] text-[14px] leading-6 text-ink-3">Open-source API observability. Every request, in focus.</p>
        </div>
        {COLS.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <h3 className="text-[13px] font-medium text-ink">{c.title}</h3>
            <ul className="mt-4 space-y-2.5">
              {c.links.map(([label, href]) => (
                <li key={label}>
                  <a href={href} className="text-[14px] text-ink-3 transition-colors hover:text-ink">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="mx-auto flex max-w-[1180px] flex-wrap justify-between gap-4 border-t border-line px-6 py-6 text-[12px] text-ink-3">
        <span>© {new Date().getFullYear()} APILens</span>
        <span className="font-mono">MIT licensed · Made for people who read their logs</span>
      </div>
    </footer>
  );
}
