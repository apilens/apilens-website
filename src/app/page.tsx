import { PageRails } from "@/components/page-rails";
import { Appendices } from "@/components/appendices";
import { ProductGlimpse } from "@/components/glimpse/product-glimpse";
import { Hero, Incident, Overview } from "@/components/incident";
import { Nav } from "@/components/nav";
import { RevealObserver } from "@/components/reveal";

/** The Incident File, as in the Figma frame "02 · Wireframe — The Incident File". */
export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <PageRails />
        <Hero />
        <Incident />
        <Overview />
        <ProductGlimpse />
        <Appendices />
      </main>
      <RevealObserver />
    </>
  );
}
