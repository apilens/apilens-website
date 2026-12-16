import type { Metadata } from "next";
import { AlertsPage } from "@/components/modules/alerts";

export const metadata: Metadata = {
  title: "Alerts and uptime · apiLens",
};

export default function Page() {
  return <AlertsPage />;
}
