import "./releases.css";

import { Chapter } from "@/components/incident";
import { ModulePage } from "@/components/module-page";
import { CommitsView, CompareView, HurtView, ReleasesList, ReportView } from "./screens";

/**
 * /product/releases: every update your app ships, and what changed after it (ADR 0026). The hero
 * is the Releases list with v2.41.1 faulty; then a release against the one before it, the one
 * that hurt and the endpoint it hurt, the commit behind it, and how releases get to apiLens.
 * Same night as the homepage: v2.41.1 at 03:02, the incident at 03:12, #412 by dana.
 */
export function ReleasesPage() {
  return (
    <ModulePage
      slug="releases"
      lede="Every update you ship, and how errors, speed and traffic changed after it. When checkout breaks at 3 a.m., you know which update did it."
      visual={<ReleasesList />}
    >
      <Chapter
        id="after"
        tone="bg-paper-2"
        title={
          <>
            Before and after,
            <br />
            <em>for every update.</em>
          </>
        }
        lede="After 200 requests or 15 minutes, each update is held up against the one before it. Errors, speed and new bugs, side by side."
      >
        <CompareView />
      </Chapter>

      <Chapter
        id="hurt"
        title={
          <>
            When one hurts,
            <br />
            <em>you hear it first.</em>
          </>
        }
        lede="If errors jump after an update, apiLens marks it faulty and opens an incident before a customer writes in. Then it shows which part of your app got worse."
      >
        <HurtView />
      </Chapter>

      <Chapter
        id="commit"
        tone="bg-paper-2"
        title={
          <>
            Down to the change
            <br />
            <em>that caused it.</em>
          </>
        }
        lede="Your deploy sends the commits in each update. When a new error starts, apiLens points at the commit that last touched the code it broke in, so you know what to roll back."
      >
        <CommitsView />
      </Chapter>

      <Chapter
        id="setup"
        title={
          <>
            Your updates
            <br />
            <em>show up on their own.</em>
          </>
        }
        lede="Every SDK puts the version on each request, so an update appears with its first request. One step in your deploy adds its commits."
      >
        <ReportView />
      </Chapter>
    </ModulePage>
  );
}
