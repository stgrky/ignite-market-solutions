import type { Metadata } from "next";

import { Container } from "@/components/Container";
import { privacy } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Ignite Creative Co collects, uses, and protects information from visitors to this website.",
  // Without its own, this page inherits the root canonical ("/") and tells
  // Google it is a copy of the homepage.
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <section className="pb-20 pt-12 md:pb-36 md:pt-20">
      <Container>
        <h1 className="display-1">
          {privacy.heading}
        </h1>
        <p className="mt-6 text-base text-[var(--color-ink-soft)]">
          Last updated: {privacy.lastUpdated}
        </p>
        <p className="lede mt-4 max-w-2xl">
          {privacy.intro}
        </p>

        <div className="mt-14 md:mt-20">
          {privacy.sections.map((section) => (
            <div
              key={section.title}
              className="rule grid gap-x-16 gap-y-2 border-t py-8 md:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] md:py-11"
            >
              <h2 className="display-4">{section.title}</h2>
              <div className="max-w-2xl">
              {section.body.map((paragraph) => (
                <p
                  key={paragraph}
                  className="mt-3 text-base leading-relaxed text-[var(--color-ink-soft)] first:mt-0"
                >
                  {paragraph}
                </p>
              ))}
              {section.bullets ? (
                <ul className="mt-4 space-y-2.5">
                  {section.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-base leading-relaxed text-[var(--color-ink-soft)]"
                    >
                      <span
                        aria-hidden
                        className="mt-[0.6rem] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--color-accent)]"
                      />
                      {bullet}
                    </li>
                  ))}
                </ul>
              ) : null}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
