import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/Container";
import { TrackedLink } from "@/components/site/TrackedLink";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Book a call",
  description:
    "Pick a time for a free fifteen-minute call about your practice website. No pressure and no pitch.",
  alternates: { canonical: "/book" },
};

/**
 * The calendar, embedded rather than linked.
 *
 * Sending someone to calendar.app.google means handing them to another tab on
 * another domain at the exact moment they were ready to act, and whatever they
 * do next happens somewhere we cannot see. Embedding keeps the visit, keeps
 * the page view, and keeps the header so they can get back to the rest of the
 * site when they are done.
 *
 * The direct link stays visible underneath. Privacy extensions and locked-down
 * browsers do block third-party frames, and a blank box with no way out is a
 * worse outcome than the outbound link we started with.
 */
export default function BookPage() {
  return (
    <section className="pb-20 pt-12 md:pb-32 md:pt-20">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-16">
          <div className="lg:sticky lg:top-36 lg:self-start">
          <p className="eyebrow">
            Book a call
          </p>
          <h1 className="display-2 mt-5">
            Fifteen minutes, whenever suits you.
          </h1>
          <p className="lede mt-6">
            Pick a time below. No pressure and no pitch. We talk about your practice, what
            you need the website to do, and whether I am the right person to build it.
          </p>
          <p className="rule mt-7 border-t pt-7 text-base leading-relaxed text-[var(--color-ink-soft)]">
            Want the call to be shorter and more useful?{" "}
            <Link
              href="/get-started"
              className="text-link"
            >
              Fill out the Getting Started form first
            </Link>{" "}
            and I will have read it before we speak.
          </p>

          </div>

          <div>
          <div className="overflow-hidden rounded-[1.35rem] border border-[var(--color-foreground)]/10 bg-[var(--color-surface)]">
            <iframe
              src={site.bookingEmbedUrl}
              title="Book a fifteen-minute call with Ignite Creative Co"
              /* Tall enough that the time slots are visible without scrolling
                 inside the frame, which is the thing that makes embedded
                 calendars feel broken on a phone. */
              className="h-[720px] w-full border-0 md:h-[640px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <p className="mt-5 text-[0.9375rem] leading-relaxed text-[var(--color-ink-soft)]">
            Calendar not loading? Some browsers and privacy extensions block embedded
            calendars.{" "}
            <a
              href={site.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              Open it in a new tab instead
            </a>
            , or just email me at{" "}
            <TrackedLink
              href={`mailto:${site.email}`}
              event="email_click"
              params={{ location: "book" }}
              className="text-link"
            >
              {site.email}
            </TrackedLink>
            .
          </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
