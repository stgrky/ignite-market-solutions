import { Contact } from "@/components/home/Closing";
import { Hero, Problems } from "@/components/home/Opening";
import { ExamplesTeaser, PricingTeaser } from "@/components/home/Teasers";
import { Marquee } from "@/components/site/Marquee";
import { marquee } from "@/lib/content";

/**
 * The home page introduces and routes. Depth lives on /examples, /pricing and
 * /how-it-works. All copy lives in content.ts.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee items={marquee} />
      <Problems />
      <ExamplesTeaser />
      <PricingTeaser />
      <Contact />
    </>
  );
}
