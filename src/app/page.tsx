import { Contact, Faq, Referral } from "@/components/home/Closing";
import { Shop, System } from "@/components/home/Collection";
import { Hero, Manifesto, Problems } from "@/components/home/Opening";
import { Pricing } from "@/components/home/Pricing";
import { Value } from "@/components/home/Value";
import { Marquee } from "@/components/site/Marquee";
import { ProcessSection } from "@/components/site/ProcessSection";
import { marquee, process } from "@/lib/content";

/**
 * The order here is the order of `nav` in content.ts. Move a section and that
 * list has to be re-sorted to match. All copy lives in content.ts; each
 * section's layout lives in components/home.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee items={marquee} />
      <Problems />
      <Manifesto />
      <System />
      <Shop />
      <Value />
      <ProcessSection process={process} />
      <Pricing />
      <Faq />
      <Referral />
      <Contact />
    </>
  );
}
