import type { Metadata } from "next";

import { Contact } from "@/components/home/Closing";
import { Manifesto } from "@/components/home/Opening";
import { Value } from "@/components/home/Value";
import { ProcessSection } from "@/components/site/ProcessSection";
import { PageIntro } from "@/components/site/PageIntro";
import { pageIntros, process } from "@/lib/content";

export const metadata: Metadata = {
  title: "How the website build works",
  description:
    "How a therapy practice website gets built: the steps, the timeline, what you get and what you own.",
  alternates: { canonical: "/how-it-works" },
};

export default function HowItWorksPage() {
  return (
    <>
      <PageIntro {...pageIntros.howItWorks} />
      <ProcessSection process={process} bare />
      <Value />
      <Manifesto />
      <Contact />
    </>
  );
}
