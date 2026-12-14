import { Appendices } from "@/components/appendices";
import { Hero, Incident } from "@/components/incident";
import { Nav } from "@/components/nav";
import { Playground } from "@/components/playground";

/** The Incident File, as in the Figma frame "02 · Wireframe — The Incident File". */
export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Incident />
        <Playground />
        <Appendices />
      </main>
    </>
  );
}
