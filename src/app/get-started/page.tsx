import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/Container";
import { IntakeForm } from "@/components/site/IntakeForm";
import { WaysToStart } from "@/components/site/WaysToStart";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Get started",
  description:
    "A short form so your website can be built around your practice — and so our call can be fifteen minutes rather than an hour.",
  alternates: { canonical: "/get-started" },
};

export default function GetStartedPage() {
  return (
    <section className="pb-20 pt-12 md:pb-32 md:pt-20">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-16">
        <div className="lg:sticky lg:top-36 lg:self-start">
          <p className="eyebrow">
            Get started
          </p>
          <h1 className="display-2 mt-5">
            Tell me about your practice.
          </h1>
          <p className="lede mt-6">
            This is the long way round, and it is worth it if you already know you want a
            website. Answer what you can and I will have read it before we speak.
          </p>
          <p className="rule mt-7 border-t pt-7 text-base leading-relaxed text-[var(--color-ink-soft)]">
            Haven&rsquo;t seen the websites yet?{" "}
            <Link
              href="/examples"
              className="text-link"
            >
              Browse them first
            </Link>{" "}
            — it only takes a minute, and one question here asks which you liked.
          </p>
        </div>

        <div className="rounded-[1.35rem] border border-[var(--color-foreground)]/10 bg-[var(--color-surface)] p-6 sm:p-9 md:p-11">
          <IntakeForm />
        </div>
        </div>

        {/* Below the form, not above it. These are the ways out, and offering
            them first invited people to leave before they had looked at what
            they were leaving. Kept outside the form component either way: the
            intake is one thing, the contact form is another, and the calendar
            is a third. */}
        <div className="rule mt-16 border-t pt-12 md:mt-24">
          <WaysToStart
            compact
            heading="Rather not fill in a form?"
            intro="Both of these reach me just the same."
          />
        </div>

        <p className="mt-12 max-w-2xl text-sm leading-relaxed text-[var(--color-ink-soft)]">
          Your answers go to {site.name} and nowhere else. Nothing is stored on this website —
          see the{" "}
          <Link href="/privacy" className="underline decoration-[var(--color-subtle)] underline-offset-4">
            privacy policy
          </Link>
          .
        </p>
      </Container>
    </section>
  );
}
