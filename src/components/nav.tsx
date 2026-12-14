import { DOCS_URL, LOGIN_URL, SIGNUP_URL } from "@/lib/links";
import { Lockup } from "./logos";

/** N0 · The fixed top bar: the mark, three links and the one action. */
export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-rule bg-paper/95 backdrop-blur-[6px]">
      <nav
        aria-label="Main"
        className="mx-auto flex h-[calc(var(--nav)-1px)] w-full max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-10 xl:px-[clamp(40px,calc((100vw-1200px)/2),120px)]"
      >
        <a href="#page" className="shrink-0">
          <Lockup height={30} />
        </a>
        <div className="flex shrink-0 items-center gap-7 text-[14px]">
          <a href={DOCS_URL} className="hidden text-muted hover:text-ink md:inline">
            Docs
          </a>
          <a href="#bill" className="hidden text-muted hover:text-ink md:inline">
            Pricing
          </a>
          <a href={LOGIN_URL} className="hidden text-muted hover:text-ink md:inline">
            Sign in
          </a>
          <a href={SIGNUP_URL} className="btn btn-ink">
            Start free
          </a>
        </div>
      </nav>
    </header>
  );
}
