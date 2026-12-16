import type { Metadata } from "next";
import { FixesPage } from "@/components/modules/fixes";

export const metadata: Metadata = {
  title: "Fixes · apiLens",
};

export default function Page() {
  return <FixesPage />;
}
