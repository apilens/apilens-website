import type { Metadata } from "next";
import { ApiMonitoringPage } from "@/components/modules/api-monitoring";

export const metadata: Metadata = {
  title: "API monitoring · apiLens",
  description: "Every request your app gets, grouped by endpoint, with how long it took and whether it failed because of the caller or your code.",
};

export default function Page() {
  return <ApiMonitoringPage />;
}
