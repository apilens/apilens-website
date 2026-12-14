import { CONTACT_URL, DOCS_URL, GITHUB_URL, LOGIN_URL, SIGNUP_URL } from "@/lib/links";
import { Bill } from "./bill";
import { Artifact } from "./evidence";

/** After the incident: the appendices, on the same spine. */
function Appendix({
  id,
  label,
  step,
  tone = "bg-paper",
  title,
  children,
}: {
  id: string;
  label: string;
  step: string;
  tone?: string;
  title: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className={tone}>
      <div className="wrap grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[200px_minmax(0,1fr)]">
        <div className="pt-16 lg:pt-[120px]">
          <p className="flex items-center gap-2.5 font-mono text-[20px] font-medium">
            <i className="block h-3 w-3 rounded-full bg-muted" />
            {label}
          </p>
          <p className="kicker mt-1.5 text-[11px] text-muted">{step}</p>
        </div>
        <div className="pb-16 pt-6 lg:border-l lg:border-rule lg:py-[120px] lg:pl-16">
          <h2 id={`${id}-h`} className="serif text-[clamp(44px,5.4vw,76px)]">
            {title}
          </h2>
          <div className="mt-10">{children}</div>
        </div>
      </div>
    </section>
  );
}

const RULES = [
  ["Never pushes to main.", "It opens pull requests only, in repositories you allow, from a branch you can delete."],
  ["Never sees what you masked.", "Bodies are masked in the SDK before anything leaves your server, so no model ever reads them."],
  ["Never guesses without receipts.", "Every sentence in a pull request links to the request, span, log or deploy it came from. No link, no claim."],
  ["Never locks you in.", "Bring your own model key or run your own model. Self-host the whole thing: it’s MIT licensed."],
  ["Never acts alone on big changes.", "Above a size or risk you set, it writes the diagnosis and stops there. You decide what happens next."],
];

const FAQ = [
  ["What if the fix is wrong?", "You review every pull request, and it can’t merge on its own. If it isn’t confident, it sends the diagnosis with its evidence and no pull request at all."],
  ["Which model reads my code?", "The one you choose: bring your own model key, or point it at a model you run. Self-hosted, nothing has to leave your network."],
  ["Does my code or data train anything?", "No. Your code and your requests are used to answer your incident, and nothing else."],
  ["What if my repo isn’t on GitHub?", "GitHub comes first. Tell us what you use and we’ll tell you honestly when it’s coming."],
  ["How big a change will it attempt?", "Small, reviewable ones. You set the limit; above it, you get the diagnosis instead of a diff."],
  ["Does APILens work without the AI part?", "Yes. Every request with its body, traces, logs, errors and session replay is the base product, open source and self-hostable."],
  ["Is “Break it” a real sandbox?", "Today it’s a simulation that runs in your browser, built from what a real run looks like. Nothing is deployed and nothing about you is sent anywhere."],
];

/** Real commits from github.com/apilens/apilens. */
const LOG = [
  ["a162a7fb", "feat(sdk-browser): leave stylesheet images out of a recording, and record canvas on request"],
  ["bd4f48df", "feat(sdk-browser): compress replay segments in a worker, off the main thread"],
  ["ca0811a7", "feat(sdk-python): send application logs at a chosen level, linked to their request"],
  ["3d758403", "feat(sdk-js): ship app logs at a chosen level, linked to their request"],
  ["a7492f70", "feat(sdk-java): ship app logs at a chosen level, linked to their request"],
];

export function Appendices() {
  return (
    <>
      <div className="bg-night py-6 text-center">
        <p className="kicker text-paper">— End of incident inc-2291 · appendices follow —</p>
      </div>

      <Appendix
        id="rules"
        label="APPX A"
        step="Rules of engagement"
        title={
          <>
            What it will <em>never</em> do.
          </>
        }
      >
        <ol className="border-t border-rule">
          {RULES.map(([h, b], i) => (
            <li key={h} className="grid gap-3 border-b border-rule py-7 md:grid-cols-[48px_minmax(0,380px)_1fr] md:gap-8">
              <span className="font-mono text-[16px] text-red">§{i + 1}</span>
              <p className="serif text-[clamp(26px,2.4vw,32px)] leading-[1.1]">{h}</p>
              <p className="max-w-[460px] text-[16px] leading-[1.55] text-muted">{b}</p>
            </li>
          ))}
        </ol>
      </Appendix>

      <Appendix
        id="plugs"
        label="APPX B"
        step="Setup"
        tone="bg-paper-2"
        title={
          <>
            Three plugs. <em>Before your next page.</em>
          </>
        }
      >
        <div className="grid items-center gap-4 lg:grid-cols-[1fr_auto_1fr_auto_1fr]">
          <Artifact type="Plug 1" refLabel="runtime evidence" title="SDK">
            $ pip install apilenss
            <br />
            app.add_middleware(ApiLensMiddleware)
          </Artifact>
          <span aria-hidden="true" className="hidden font-mono text-green lg:block">
            ──●──
          </span>
          <Artifact type="Plug 2" refLabel="your code" title="GitHub app">
            installed on the repos it may open pull requests in · read code, open PRs, nothing else
          </Artifact>
          <span aria-hidden="true" className="hidden font-mono text-green lg:block">
            ──●──
          </span>
          <Artifact type="Plug 3" refLabel="your humans" title="Slack or PagerDuty">
            where it pages you and asks for a review
          </Artifact>
        </div>
        <p className="mt-6 font-mono text-[13px] text-muted">
          Python · Node · Java · Browser · OpenTelemetry. Two lines of code; the rest is clicks.{" "}
          <a href={DOCS_URL} className="link text-ink">
            Every framework in the docs →
          </a>
        </p>
        <p className="mt-3 font-mono text-[13px] text-muted">
          Self-host:{" "}
          <a href={GITHUB_URL} className="link text-ink">
            $ docker compose up -d
          </a>{" "}
          · one binary, Postgres and ClickHouse, MIT
        </p>
      </Appendix>

      <Appendix
        id="bill"
        label="APPX C"
        step="Pricing"
        title={
          <>
            A bill you can read <em>like a receipt.</em>
          </>
        }
      >
        <Bill />
      </Appendix>

      <Appendix
        id="faq"
        label="APPX D"
        step="Questions"
        tone="bg-paper-2"
        title={
          <>
            Questions from <em>the postmortem.</em>
          </>
        }
      >
        <div className="border-t border-rule">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group border-b border-rule py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[18px] [&::-webkit-details-marker]:hidden">
                {q}
                <span aria-hidden="true" className="font-mono text-[20px] text-muted transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-[720px] text-[16px] leading-[1.6] text-muted">{a}</p>
            </details>
          ))}
        </div>
      </Appendix>

      <footer className="bg-night text-paper">
        <div className="wrap pb-14 pt-[clamp(90px,11vw,150px)]">
          <p className="serif max-w-[1100px] text-[clamp(52px,7.4vw,112px)]">
            The next page is already queued. <em>Sleep through it.</em>
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={SIGNUP_URL} className="btn border-paper bg-paper text-ink hover:bg-paper-2">
              Start free
            </a>
            <a href="#break-it" className="btn border-paper text-paper hover:bg-paper hover:text-ink">
              Break the shop again
            </a>
          </div>

          <div className="mt-16 border-t border-[#3a362e] pt-8 font-mono text-[13px] leading-[1.9]">
            <p className="text-night-muted">$ git log --oneline apilens/apilens</p>
            {LOG.map(([sha, msg]) => (
              <a key={sha} href={`${GITHUB_URL}/commit/${sha}`} className="block truncate hover:underline">
                <span className="text-[#e3b341]">{sha}</span> {msg}
              </a>
            ))}
          </div>

          <nav aria-label="Footer" className="mt-12 flex flex-wrap gap-x-8 gap-y-2 font-mono text-[13px] text-night-muted">
            {[
              ["Docs", DOCS_URL],
              ["GitHub", GITHUB_URL],
              ["Sign in", LOGIN_URL],
              ["Contact", CONTACT_URL],
              ["Privacy", "/privacy"],
              ["Terms", "/terms"],
            ].map(([l, h]) => (
              <a key={l} href={h} className="hover:text-paper">
                {l}
              </a>
            ))}
            <span>© {new Date().getFullYear()} APILens · MIT licensed</span>
          </nav>
        </div>
      </footer>
    </>
  );
}
