import "./errors.css";
import { Chapter } from "@/components/incident";
import { ModulePage } from "@/components/module-page";
import { IssueHero } from "./issue-hero";
import { IssueList } from "./issue-list";
import { LocalValues } from "./local-values";
import { NeverSampled } from "./never-sampled";
import { RequestEvent } from "./request-event";

/**
 * /product/errors: every crash grouped into one issue per bug, with the line that failed and the
 * request that set it off; never sampled away; secrets hidden before they leave your server. All
 * screens follow one example bug (data.ts) and the real Errors screens in apps/ui.
 */
export function ErrorsPage() {
  return (
    <ModulePage
      slug="errors"
      lede="apiLens shows the exact line that failed and the request that set it off. Each bug becomes one issue, however many times it happens."
      visual={<IssueHero />}
    >
      <Chapter
        id="grouped"
        tone="bg-paper-2"
        title={
          <>
            Hundreds of crashes,
            <br />
            <em>one thing to fix.</em>
          </>
        }
        lede="The same bug can hit 512 checkouts in under an hour. You see one issue, not 512 lines of logs: crashes are grouped by the error and the line it came from, with a count of how often and for how many people."
      >
        <IssueList />
      </Chapter>

      <Chapter
        id="request"
        tone="bg-paper"
        title={
          <>
            The crash,
            <br />
            <em>and the request behind it.</em>
          </>
        }
        lede="Every crash comes with the request that caused it: who sent it, what they sent and what your app answered. You see why it broke without trying to make it happen again."
      >
        <RequestEvent />
      </Chapter>

      <Chapter
        id="kept"
        tone="bg-paper-2"
        title={
          <>
            Every crash is kept.
            <br />
            <em>Not a sample.</em>
          </>
        }
        lede="To save space you can keep full details for only some normal requests. Crashes are never thinned out. If your app loses its connection, it keeps trying to send them for five minutes."
      >
        <NeverSampled />
      </Chapter>

      <Chapter
        id="private"
        tone="bg-paper"
        title={
          <>
            The values behind the crash.
            <br />
            <em>Never the secrets.</em>
          </>
        }
        lede="Turn on one setting in a Python app and the failing line shows what each variable held. Passwords, tokens and keys are hidden on your own server, before anything is sent."
      >
        <LocalValues />
        <p className="text-center font-mono text-[11.5px] text-muted/70">Off by default. Python apps only.</p>
      </Chapter>
    </ModulePage>
  );
}
