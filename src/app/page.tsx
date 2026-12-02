import { Closing } from "@/components/closing";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Install } from "@/components/install";
import { Ledger } from "@/components/ledger";
import { Nav } from "@/components/nav";
import { OpenSource } from "@/components/open-source";
import { Pricing } from "@/components/pricing";
import { Story } from "@/components/story";
import { Ticker } from "@/components/ticker";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Story />
        <Ticker />
        <Ledger />
        <Install />
        <OpenSource />
        <Pricing />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
