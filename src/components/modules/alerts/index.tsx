import "./alerts.css";
import { ModulePage } from "@/components/module-page";
import { Detectors } from "./detectors";
import { Grouping } from "./grouping";
import { AlertsHero } from "./hero";
import { Rule } from "./rule";
import { Uptime } from "./uptime";

/**
 * /product/alerts: Alerts and uptime. The hero is the Slack message that wakes you beside the
 * incident it opened; then why you hear first (the built-in Detectors), how a rule reads, why one
 * problem sends one message, and the all clear once your health check passes again.
 */
export function AlertsPage() {
  return (
    <ModulePage slug="alerts" lede="When checkout starts failing, one Slack message tells you what broke and for how many people, and links straight to the incident." visual={<AlertsHero />}>
      <Detectors />
      <Rule />
      <Grouping />
      <Uptime />
    </ModulePage>
  );
}
