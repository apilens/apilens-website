import "./api-monitoring.css";

import { Chapter } from "@/components/incident";
import { ModulePage } from "@/components/module-page";
import { SetupView } from "@/components/setup-view";
import { GroupingView } from "./grouping-view";
import { RequestView } from "./request-view";
import { SpeedView } from "./speed-view";
import { TrafficScreen } from "./traffic-screen";

/**
 * /product/api-monitoring: every request your app gets, how fast it was and whether it failed.
 * The hero is the Traffic page with one endpoint going red; then the four things a reader needs:
 * each route counted once, fast or slow told in plain words, the one failed request opened up,
 * and the two lines that send it all. Every screen is drawn from the real app on main-sandbox.
 */
export function ApiMonitoringPage() {
  return (
    <ModulePage
      slug="api-monitoring"
      lede="See every request your app gets: how long it took, and whether it failed because of the caller or because of your code."
      visual={<TrafficScreen />}
    >
      <Chapter
        id="endpoints"
        tone="bg-paper-2"
        title={
          <>
            Every endpoint,
            <br />
            <em>counted once.</em>
          </>
        }
        lede="/api/products/123 and /api/products/324 run the same code, so apiLens counts them as one endpoint. You see each route once, with how busy it is and how often it fails."
      >
        <GroupingView />
      </Chapter>

      <Chapter
        id="speed"
        tone="bg-paper"
        title={
          <>
            Fast for most,
            <br />
            <em>slow for some.</em>
          </>
        }
        lede="An average hides the slow ones. apiLens shows how long a typical request takes, and how long the slowest 1 in 20 wait. Those are the customers who give up."
      >
        <SpeedView />
      </Chapter>

      <Chapter
        id="request"
        tone="bg-paper-2"
        title={
          <>
            The one that failed,
            <br />
            <em>opened up.</em>
          </>
        }
        lede="Narrow it to what went wrong, then click a request. You see who sent it, what came back, and the line of your code that raised the error."
      >
        <RequestView />
      </Chapter>

      <Chapter
        id="setup"
        tone="bg-paper"
        title={
          <>
            A few lines of code.
            <br />
            <em>Every request after that.</em>
          </>
        }
        lede="Add the package to your app. It sends each request in the background, so your app never waits on it."
      >
        <SetupView />
      </Chapter>
    </ModulePage>
  );
}
