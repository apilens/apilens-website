import { Architecture } from "@/components/architecture";
import { Bento } from "@/components/bento";
import { FinalCta } from "@/components/final-cta";
import { FocusStory } from "@/components/focus-story";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Install } from "@/components/install";
import { Marquee } from "@/components/marquee";
import { Nav } from "@/components/nav";
import { Pricing } from "@/components/pricing";
import { ProductShot } from "@/components/product-shot";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <ProductShot />
        <Marquee />
        <FocusStory />
        <Bento />
        <Install />
        <Architecture />
        <Pricing />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
