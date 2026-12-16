import type { Metadata } from "next";
import { LogsPage } from "@/components/modules/logs";

export const metadata: Metadata = {
  title: "Logs · apiLens",
  description: "Your app's logs, each tied to the request that wrote it. Search them, see the call beside the line, and get told when errors start.",
};

export default function Page() {
  return <LogsPage />;
}
