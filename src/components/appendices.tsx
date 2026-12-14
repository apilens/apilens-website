import { DOCS_URL, GITHUB_URL, SIGNUP_URL } from "@/lib/links";
import { Bill } from "./bill";
import { Artifact } from "./evidence";
import { Chapter, PAGE } from "./incident";

const RULES = [
  ["Never pushes to main.", "Opens pull requests only, in repos you allow, from a branch you can delete."],
  ["Never sees what you masked.", "Bodies are redacted in the SDK before anything leaves your server, and before any model reads them."],
  ["Never guesses without receipts.", "Every sentence in a PR links to the request, span, log or deploy it came from. No link, no claim."],
  ["Never locks you in.", "Bring your own model key, or run a local model. Self-host the whole thing, MIT."],
  ["Never acts alone on big changes.", "Above a size or risk you set, it writes the diagnosis and stops. You decide."],
];

const FAQ = [
  ["What if the fix is wrong? (You review it; it can’t merge itself.)", "Every change arrives as a pull request for you to review. If it isn’t confident, you get the diagnosis with its evidence and no pull request."],
  ["Which model reads my code? Can I bring my own or run local?", "The one you choose: bring your own model key, or point it at a model you run. Self-hosted, nothing has to leave your network."],
  ["Does my code or data train anything?", "No. Your code and your requests are used to answer your incident, and nothing else."],
  ["What if my repo isn’t on GitHub?", "GitHub comes first. Tell us what you use and we’ll tell you honestly when it’s coming."],
  ["How big a change will it attempt?", "Small, reviewable ones. You set the limit; above it, you get the diagnosis instead of a diff."],
  ["Does it work without the AI part? (Yes: the observability is the base product.)", "Every request with its body, traces, logs, errors and session replay is the base product, open source and self-hostable."],
];

/** Real commits from github.com/apilens/apilens. */
const LOG = [
  ["a162a7fb", "feat(sdk-browser): leave stylesheet images out of a recording, and record canvas on request"],
  ["bd4f48df", "feat(sdk-browser): compress replay segments in a worker, off the main thread"],
  ["ca0811a7", "feat(sdk-python): send application logs at a chosen level, linked to their request"],
  ["3d758403", "feat(sdk-js): ship app logs at a chosen level, linked to their request"],
];

export function Appendices() {
  return (
    <>
      <Chapter
        id="rules"
        time="APPX B"
        step="Guardrails"
        dot="bg-muted"
        title={
          <>
            What it will <em>never</em> do.
          </>
        }
      >
        <ol className="max-w-[936px] border-t border-rule">
          {RULES.map(([h, b], i) => (
            <li key={h} className="grid gap-3 border-b border-rule py-6 md:grid-cols-[auto_380px_minmax(0,1fr)] md:gap-8">
              <span className="font-mono text-[16px] text-red">§{i + 1}</span>
              <p className="serif text-[30px] leading-[1.1]">{h}</p>
              <p className="text-[16px] leading-[1.55] text-muted">{b}</p>
            </li>
          ))}
        </ol>
      </Chapter>

      <Chapter
        id="plugs"
        time="APPX C"
        step="Setup"
        dot="bg-muted"
        tone="bg-paper-2"
        title={
          <>
            Three plugs.
            <br />
            <em>Before your next page.</em>
          </>
        }
      >
        <div className="flex flex-col items-stretch gap-4 lg:flex-row lg:items-center lg:gap-0">
          <Artifact type="Plug 1" refLabel="runtime evidence" title="SDK" className="lg:w-[250px]">
            {"$ pip install apilenss\napp.add_middleware(ApiLensMiddleware)"}
          </Artifact>
          <span aria-hidden="true" className="hidden px-2 font-mono text-[16px] text-green lg:block">
            ──●──
          </span>
          <Artifact type="Plug 2" refLabel="your code" title="GitHub app" className="lg:w-[250px]">
            {"Install on the repos it may open PRs in.\nRead code · open PRs · nothing else"}
          </Artifact>
          <span aria-hidden="true" className="hidden px-2 font-mono text-[16px] text-green lg:block">
            ──●──
          </span>
          <Artifact type="Plug 3" refLabel="your humans" title="Slack / PagerDuty" className="lg:w-[250px]">
            Where it pages you and asks for review.
          </Artifact>
        </div>
        <p className="font-mono text-[14px] text-muted">
          Python · Node · Java · Browser · OpenTelemetry. Two lines of code; the rest is clicks.{" "}
          <a href={DOCS_URL} className="link text-ink">
            Docs →
          </a>
        </p>
      </Chapter>

      <Chapter
        id="bill"
        time="APPX D"
        step="Pricing"
        dot="bg-muted"
        title={
          <>
            A bill you can read
            <br />
            <em>like a receipt.</em>
          </>
        }
      >
        <Bill />
      </Chapter>

      <Chapter
        id="faq"
        time="APPX E"
        step="Questions"
        dot="bg-muted"
        tone="bg-paper-2"
        title={
          <>
            Questions from
            <br />
            <em>the postmortem.</em>
          </>
        }
      >
        <div className="max-w-[936px] border-t border-rule">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group border-b border-rule py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[18px] [&::-webkit-details-marker]:hidden">
                {q}
                <span aria-hidden="true" className="font-mono text-[20px] text-muted transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-[760px] text-[16px] leading-[1.6] text-muted">{a}</p>
            </details>
          ))}
        </div>
      </Chapter>

      <footer className="bg-ink text-paper">
        <div className={`${PAGE} fit flex flex-col justify-center gap-[clamp(20px,4.4vh,56px)] py-[clamp(40px,8vh,120px)]`}>
          <p className="serif text-[clamp(44px,min(6.7vw,10vh),96px)] leading-none">
            The next page is already
            <br className="hidden lg:block" /> queued.
            <br />
            <em>Sleep through it.</em>
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={SIGNUP_URL} className="inline-flex min-h-[48px] items-center rounded-[2px] bg-paper px-[22px] text-[16px] font-medium text-ink hover:bg-paper-2">
              Start free
            </a>
            <a
              href="#detect"
              className="inline-flex min-h-[48px] items-center rounded-[2px] border border-paper px-[22px] text-[16px] font-medium text-paper hover:bg-paper hover:text-ink"
            >
              ▶&nbsp; Replay the incident
            </a>
          </div>
          <div className="flex flex-col gap-1.5 border-t border-[#3a362e] pt-8 font-mono text-[14px]">
            <p className="text-[13px] text-night-muted">$ git log --oneline apilens/apilens</p>
            {LOG.map(([sha, msg]) => (
              <a key={sha} href={`${GITHUB_URL}/commit/${sha}`} className="truncate hover:underline">
                <span className="text-[#e3b341]">{sha}</span>&nbsp; {msg}
              </a>
            ))}
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-2 font-mono text-[13px] text-night-muted">
            {[
              ["Docs", DOCS_URL],
              ["GitHub", GITHUB_URL],
              ["Changelog", `${GITHUB_URL}/commits`],
              ["Security", `${GITHUB_URL}/security`],
              ["Privacy", "/privacy"],
              ["Terms", "/terms"],
            ].map(([l, h]) => (
              <a key={l} href={h} className="hover:text-paper">
                {l}
              </a>
            ))}
            <span>© {new Date().getFullYear()} APILens</span>
          </nav>
        </div>
      </footer>
    </>
  );
}
