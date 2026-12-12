import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/Container";
import { Icon } from "@/components/site/Icon";
import { IntakeForm } from "@/components/site/IntakeForm";
import { WaysToStart } from "@/components/site/WaysToStart";
import { announcement, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Get started",
  description:
    "Claim a free website build for your therapy practice. Leave your name, your email and the design you like, and Grant replies the same day.",
  alternates: { canonical: "/get-started" },
};

export default function GetStartedPage() {
  return (
    <section className="pb-20 pt-8 md:pb-32 md:pt-20">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-7">
        <div>
          <p className="eyebrow">{announcement.badge}</p>
          <h1 className="display-2 mt-5">Claim a free website build.</h1>
          <p className="lede mt-4">
            Tell me where to reach you and which design you like. It takes about a minute.
          </p>
        </div>

        {/* Second in the source so a phone gets the form straight after the
            heading, with the terms below it. */}
        <div
          id="intake"
          className="scroll-mt-36 self-start rounded-[1.35rem] border border-[var(--color-foreground)]/10 bg-[var(--color-surface)] p-6 sm:p-9 md:p-11 lg:col-start-2 lg:row-span-2 lg:row-start-1"
        >
          <IntakeForm />
        </div>

        <div>
          <ul className="space-y-3 text-base leading-relaxed">
            {[
              "The $330 build fee is waived. Add-ons and custom designs are priced separately.",
              announcement.payment,
              "You see the finished site before the second payment.",
              "You own the site, the domain and the content.",
            ].map((item) => (
              <li key={item} className="flex gap-3">
                <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-accent)]" />
                {item}
              </li>
            ))}
          </ul>
          <p className="rule mt-7 border-t pt-7 text-base leading-relaxed text-[var(--color-ink-soft)]">
            Haven&rsquo;t seen the websites yet?{" "}
            <Link
              href="/examples"
              className="text-link"
            >
              Browse them first
            </Link>
            .
          </p>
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
