import type { Metadata } from "next";
import { ErrorsPage } from "@/components/modules/errors";

export const metadata: Metadata = {
  title: "Errors · apiLens",
  description: "Every crash your app throws, grouped into one issue per bug, with the exact line that failed and the request that set it off. Crashes are never sampled away.",
};

export default function Page() {
  return <ErrorsPage />;
}
