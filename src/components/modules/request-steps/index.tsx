import "./request-steps.css";
import { Chapter } from "@/components/incident";
import { Logo } from "@/components/logos";
import { ModulePage } from "@/components/module-page";
import { AcrossView, FindingView, HeroTrace, OtelView, RecordedView } from "./screens";

/**
 * /product/request-steps: every step one request took (database queries, calls to other APIs and
 * services), on one timeline, so the slow one is plain to see. Built on what ships on
 * main-sandbox: the trace page and its waterfall (ADR 0012), the performance findings marked on
 * their step (ADR 0018), the Services tab, the SDKs' automatic spans and the OTLP receiver.
 */
export function RequestStepsPage() {
  return (
    <ModulePage
      slug="request-steps"
      lede="See every step one request took: each database query, each call to another API, and how long each one made your user wait. Engineers call this a trace."
      visual={<HeroTrace />}
    >
      <Chapter
        id="recorded"
        tone="bg-paper-2"
        title={
          <>
            Every step, recorded.
            <br />
            <em>Nothing to add.</em>
          </>
        }
        lede="Once the SDK is in, each database query and each outgoing call is saved as a step on its own. The values inside are swapped for a question mark before anything leaves your server."
      >
        <RecordedView />
        <div className="rs-note">
          <span className="flex items-center gap-2">
            <Logo name="python" size={15} />
            <Logo name="node" size={15} />
            <Logo name="java" size={15} />
            <span>Python, Node.js and Java, with SQL databases and the usual HTTP clients.</span>
          </span>
          <span>Every failed request, and every one slower than a second, keeps all its steps.</span>
        </div>
      </Chapter>

      <Chapter
        id="slow-step"
        tone="bg-paper"
        title={
          <>
            The slow step
            <br />
            <em>gets a name.</em>
          </>
        }
        lede="apiLens reads the steps for you and marks three things that quietly eat time: the same query run in a loop, one query that takes over a second, and the same outside call made again and again."
      >
        <FindingView />
      </Chapter>

      <Chapter
        id="services"
        tone="bg-paper-2"
        title={
          <>
            One request,
            <br />
            <em>across your services.</em>
          </>
        }
        lede="When your shop calls your payments service, the request carries its id along. Both sides land on one timeline, and you see which service the time went to."
      >
        <AcrossView />
      </Chapter>

      <Chapter
        id="opentelemetry"
        tone="bg-paper"
        title={
          <>
            Already on OpenTelemetry?
            <br />
            <em>Point it here.</em>
          </>
        }
        lede="If your app already sends OpenTelemetry data, change where it goes. Your steps show up here next to everything else, with no new code."
      >
        <OtelView />
        <p className="rs-note">Any language with an OpenTelemetry exporter works, Go, .NET and Ruby included.</p>
      </Chapter>
    </ModulePage>
  );
}
