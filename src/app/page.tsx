import { Contact } from "@/components/sections/Contact";
import {
  BeforeAfter,
  CaseStudy,
  DesignRow,
  Facts,
  Founder,
  Hero,
  PricingTeaser,
  StepsTeaser,
} from "@/components/sections/Home";
import { safeFetch } from "@/sanity/client";
import { aboutPageQuery } from "@/sanity/queries";
import type { AboutPage } from "@/sanity/types";

export const revalidate = 3600;

/**
 * The home page introduces and routes. Depth lives on /examples, /pricing and
 * /how-it-works. All copy lives in content.ts.
 */
export default async function HomePage() {
  const about = await safeFetch<AboutPage | null>(aboutPageQuery, {}, null);

  return (
    <>
      <Hero />
      <Facts />
      <DesignRow />
      <CaseStudy />
      <BeforeAfter />
      <StepsTeaser />
      <PricingTeaser />
      <Founder portrait={about?.portrait} />
      <Contact />
    </>
  );
}
