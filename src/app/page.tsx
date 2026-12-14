import { Appendices } from "@/components/appendices";
import { BreakIt } from "@/components/break-it";
import { Incident } from "@/components/incident";
import { Nav } from "@/components/nav";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <BreakIt />
        <Incident />
        <Appendices />
      </main>
    </>
  );
}
