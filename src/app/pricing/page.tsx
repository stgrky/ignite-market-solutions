import type { Metadata } from "next";

import { Contact, Faq, Referral } from "@/components/home/Closing";
import { Pricing } from "@/components/home/Pricing";
import { PageIntro } from "@/components/site/PageIntro";
import { pageIntros } from "@/lib/content";

export const metadata: Metadata = {
  title: "Therapist website cost and pricing",
  description:
    "What a therapist website costs: builds from $330, a from-scratch design for $650, and hosting at $120 a year.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <>
      <PageIntro {...pageIntros.pricing} />
      <Pricing bare />
      <Faq />
      <Referral />
      <Contact />
    </>
  );
}
