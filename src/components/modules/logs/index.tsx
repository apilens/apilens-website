import "./logs.css";

import { Chapter } from "@/components/incident";
import { ModulePage } from "@/components/module-page";
import { AlertView } from "./alert-view";
import { KeepView } from "./keep-view";
import { LogsScreen } from "./logs-screen";
import { RequestView } from "./request-view";
import { SearchView } from "./search-view";

/**
 * /product/logs: what your app writes, sent by the SDK (Python, Node.js, Java) and tied to the
 * request that wrote it (ADR 0025). Hero: the Logs page with one error opened on its request.
 * Then: search in plain words, the request beside the line, an alert on error logs, and what is
 * kept. One checkout (cart c_8812, a payment timeout at 03:12) runs through every screen.
 */
export function LogsPage() {
  return (
    <ModulePage
      slug="logs"
      lede="Every line your app writes, tied to the request that wrote it. Open an error and the call it came from is right there."
      visual={<LogsScreen />}
    >
      <Chapter
        id="search"
        tone="bg-paper-2"
        title={
          <>
            Find any line, <em>with what you remember.</em>
          </>
        }
        lede="A customer pastes their cart number into a ticket. Type it in. apiLens looks in every message and every detail attached to it, and tells you how many lines match."
      >
        <SearchView />
      </Chapter>

      <Chapter
        id="request"
        tone="bg-paper"
        title={
          <>
            Each line, <em>next to its request.</em>
          </>
        }
        lede="Open an error and see the call it was written in: what the customer sent, what you answered, and every other line that call wrote on its way to failing."
      >
        <RequestView />
      </Chapter>

      <Chapter
        id="alerts"
        tone="bg-paper-2"
        title={
          <>
            Hear about errors <em>before your customers do.</em>
          </>
        }
        lede="Set a rule on error or warning lines, for the whole app or one endpoint. When it trips, your team hears it in Slack, Teams or email."
      >
        <AlertView />
      </Chapter>

      <Chapter
        id="keep"
        tone="bg-paper"
        title={
          <>
            Keep what you need, <em>nothing you don’t.</em>
          </>
        }
        lede="Start with errors, add more when you want it, and take any search with you as a file."
      >
        <KeepView />
      </Chapter>
    </ModulePage>
  );
}
