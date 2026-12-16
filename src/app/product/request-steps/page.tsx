import type { Metadata } from "next";
import { RequestStepsPage } from "@/components/modules/request-steps";

export const metadata: Metadata = {
  title: "Request steps · apiLens",
  description: "Every step one request took, each database query and each call to another API, on one timeline, so the slow one is plain to see.",
};

export default function Page() {
  return <RequestStepsPage />;
}
