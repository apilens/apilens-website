import type { Metadata } from "next";
import { ReleasesPage } from "@/components/modules/releases";

export const metadata: Metadata = {
  title: "Releases · apiLens",
  description: "Every update your app ships, and how errors, speed and traffic changed after it. When one breaks checkout, apiLens tells you which one and the commit behind it.",
};

export default function Page() {
  return <ReleasesPage />;
}
