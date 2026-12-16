import "./api-customers.css";

import { Chapter } from "@/components/incident";
import { ModulePage } from "@/components/module-page";
import { ConsumersScreen } from "./consumers-screen";
import { Identify } from "./identify";
import { ReachOut } from "./reach-out";
import { WatchGroup } from "./watch-group";
import { WhoIsHit } from "./who-is-hit";

/**
 * /product/api-customers: consumer monitoring. The SDK names who makes each request (an id, a
 * name and a group), so every customer's traffic, errors and speed have a row, and an incident
 * says which customers it hit. One made-up morning runs through every screen (data.ts).
 */
export function ApiCustomersPage() {
  return (
    <ModulePage
      slug="api-customers"
      lede="Tell apiLens who makes each request. See every customer’s traffic, errors and speed, and when something breaks, know exactly which customers it hit."
      visual={<ConsumersScreen />}
    >
      <Chapter
        id="identify"
        tone="bg-paper-2"
        title={
          <>
            Know who calls you, <em>by name.</em>
          </>
        }
        lede="Once your login code knows the user, tell the SDK their id, a name, and a group like their plan or company. Each customer gets a row of their own."
      >
        <Identify />
      </Chapter>

      <Chapter
        id="hit"
        title={
          <>
            When it breaks, <em>see who it hit.</em>
          </>
        }
        lede="Every incident ends with the customers it hit and how many of their requests failed. No guessing from a spike on a chart."
      >
        <WhoIsHit />
      </Chapter>

      <Chapter
        id="groups"
        tone="bg-paper-2"
        title={
          <>
            Group them, <em>watch the big ones.</em>
          </>
        }
        lede="Send each customer’s plan or company as their group. Filter by it, or set an alert that only watches that group and tells the right channel."
      >
        <WatchGroup />
      </Chapter>

      <Chapter
        id="reach-out"
        title={
          <>
            Write to them first, <em>before they write to you.</em>
          </>
        }
        lede="Open a customer and see what failed for them, on which call, and when. Then send them the facts while they are still finding out."
      >
        <ReachOut />
      </Chapter>
    </ModulePage>
  );
}
