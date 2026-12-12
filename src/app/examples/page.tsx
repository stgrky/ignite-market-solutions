import type { Metadata } from "next";

import { Contact } from "@/components/home/Closing";
import { Shop, System } from "@/components/home/Collection";
import { PageIntro } from "@/components/site/PageIntro";
import { pageIntros } from "@/lib/content";

export const metadata: Metadata = {
  title: "Therapist website examples and templates",
  description:
    "Real therapist website examples you can click through. Pick a finished design for your practice and have it tailored to you.",
  alternates: { canonical: "/examples" },
};

export default function ExamplesPage() {
  return (
    <>
      <PageIntro {...pageIntros.examples} />
      <Shop bare />
      <System />
      <Contact />
    </>
  );
}
