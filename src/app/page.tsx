import { Appendices } from "@/components/appendices";
import { Hero, Incident, Overview } from "@/components/incident";
import { Nav } from "@/components/nav";

/** The Incident File, as in the Figma frame "02 · Wireframe — The Incident File". */
export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Overview />
        <Incident />
        <Appendices />
      </main>
    </>
  );
}
