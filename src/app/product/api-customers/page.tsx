import type { Metadata } from "next";
import { ApiCustomersPage } from "@/components/modules/api-customers";

export const metadata: Metadata = {
  title: "API customers · apiLens",
  description: "See every customer of your API by name: their traffic, errors and speed, and which customers an incident hit.",
};

export default function Page() {
  return <ApiCustomersPage />;
}
