import { FrameMarks } from "../frame-marks";
import { PAGE } from "../incident";
import { ConsumersScreen } from "../modules/api-customers/consumers-screen";
import { TrafficScreen } from "../modules/api-monitoring/traffic-screen";
import { LogsScreen } from "../modules/logs/logs-screen";
import { HeroReplay } from "../modules/real-users/hero-replay";
import { ReleasesList } from "../modules/releases/screens";
import { HeroTrace } from "../modules/request-steps/screens";
import "../modules/api-customers/api-customers.css";
import "../modules/api-monitoring/api-monitoring.css";
import "../modules/logs/logs.css";
import "../modules/real-users/real-users.css";
import "../modules/releases/releases.css";
import "../modules/request-steps/request-steps.css";
import "../setup-view.css";
import { GlimpseTabs } from "./glimpse-tabs";

/**
 * The rest of the product on the home page, one glimpse at a time: each product page's main
 * screen, with a link to the full page. Only the products the story above does not already show
 * (errors, fixes and alerts have their own sections there). On laptops the section pins and the
 * screens pass by on scroll (see glimpse-tabs.tsx); elsewhere it is plain tabs.
 */
export function ProductGlimpse() {
  return (
    <section id="products" aria-labelledby="products-h" className="bg-paper-2">
      <div className={`${PAGE} relative`}>
        <FrameMarks />
        <div className="calm-logos mx-auto w-full max-w-[1200px] py-12 sm:px-[clamp(16px,2.6vw,48px)]">
          <GlimpseTabs
            items={[
              { slug: "api-monitoring", panel: <TrafficScreen tall /> },
              { slug: "logs", panel: <LogsScreen tall /> },
              { slug: "request-steps", panel: <HeroTrace tall /> },
              { slug: "real-users", panel: <HeroReplay tall /> },
              { slug: "releases", panel: <ReleasesList tall /> },
              { slug: "api-customers", panel: <ConsumersScreen tall /> },
            ]}
          />
        </div>
      </div>
    </section>
  );
}
