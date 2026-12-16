import type { Metadata } from "next";
import { RealUsersPage } from "@/components/modules/real-users";

export const metadata: Metadata = {
  title: "Real users · apiLens",
  description: "Replay what a customer did on your site, click by click, next to the API calls the page made. See how fast each page is for real people, with what they type kept private.",
};

export default function Page() {
  return <RealUsersPage />;
}
