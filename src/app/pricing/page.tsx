import Link from "next/link";

import { Container } from "@/components/Container";
import { Faq } from "@/components/sections/Faq";
import { NextStep } from "@/components/sections/NextStep";
import { CheckList, Icon } from "@/components/site/Icon";
import { PageIntro } from "@/components/site/PageIntro";
import { announcement, faqs, nextSteps, pricing } from "@/lib/content";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta({
  title: "Therapist website cost and pricing",
  description:
    "What a therapist website costs: $330 for a finished design tailored to you, $650 designed from scratch, and $120 a year for hosting.",
  path: "/pricing",
});

export default function PricingPage() {
  const { hosting } = pricing;

  return (
    <>
      <PageIntro heading={pricing.heading} intro={pricing.intro} />

      {/* Prices first. The three share one panel so none reads as the upsell. */}
      <section className="pb-16 md:pb-28">
        <Container>
          <p className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl bg-[var(--color-accent-soft)] px-5 py-4 text-base">
            <strong className="font-semibold">
              {announcement.badge}: {announcement.headline}
            </strong>
            <span className="text-[var(--color-ink-soft)]">{announcement.detail}</span>
          </p>

          <div className="grid overflow-hidden rounded-[1.75rem] bg-[var(--color-surface)] lg:grid-cols-3">
            {pricing.builds.map((build) => (
              <div
                key={build.name}
                className="rule flex flex-col border-b p-7 last:border-b-0 md:p-9 lg:border-b-0 lg:border-r lg:last:border-r-0"
              >
                <h2 className="display-4">{build.name}</h2>
                {"founding" in build ? (
                  <>
                    <p className="price mt-5 text-[3.5rem] md:text-[4rem]">
                      <s className="mr-4 text-[0.5em] font-normal text-[var(--color-ink-soft)] decoration-1">
                        <span className="sr-only">Normally </span>
                        {build.price}
                      </s>
                      {announcement.price}
                    </p>
                    <p className="mt-1 text-[0.9375rem] font-semibold text-[var(--color-accent-strong)]">For founding clients</p>
                  </>
                ) : (
                  <p className="price mt-5 text-[3.5rem] md:text-[4rem]">{build.price}</p>
                )}
                <p className="mt-5 text-base leading-relaxed">{build.blurb}</p>
                <CheckList items={build.points} className="mt-6 flex-1 space-y-3" />
                <p className="rule mt-7 border-t pt-4 text-[0.9375rem] text-[var(--color-ink-soft)]">
                  {"founding" in build ? announcement.payment : build.firstYear}
                </p>
                <Link href={build.cta.href} className={`btn mt-5 ${"founding" in build ? "btn-primary" : "btn-quiet"}`}>
                  {build.cta.label}
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-12 grid gap-x-16 gap-y-5 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]">
            <h2 className="display-3">{pricing.included.heading}</h2>
            <CheckList items={pricing.included.items} className="grid gap-x-10 gap-y-3 sm:grid-cols-2" />
          </div>
        </Container>
      </section>

      <section className="on-navy px-3 sm:px-5 lg:px-3">
        <div className="rounded-[1.75rem] bg-[var(--color-navy)] py-14 text-white md:py-20 lg:rounded-[2.25rem]">
          <Container>
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
              <div>
                <h2 className="display-2 text-white">{hosting.heading}</h2>
                <p className="mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-2">
                  <span className="price text-[4.5rem] md:text-[6rem]">{hosting.price}</span>
                  <span className="text-lg">
                    {hosting.cadence} <span className="text-white/75">{hosting.alt}</span>
                  </span>
                </p>
                <p className="mt-6 max-w-md text-lg leading-relaxed text-white/80">{hosting.body}</p>
              </div>
              <div>
                <CheckList tone="dark" items={hosting.items} className="space-y-3.5" />
                <p className="mt-7 border-t border-white/20 pt-5 text-[0.9375rem] leading-relaxed text-white/75">
                  {hosting.note}
                </p>
              </div>
            </div>
          </Container>
        </div>
      </section>

      <section className="py-16 md:py-28">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-20">
            <div className="lg:sticky lg:top-32 lg:self-start">
              <h2 className="display-2">{pricing.addOnsHeading}</h2>
              <p className="mt-5 max-w-sm text-base leading-relaxed text-[var(--color-ink-soft)]">{pricing.addOnsIntro}</p>
            </div>
            <div>
              <div className="rule border-t">
                {pricing.addOns.map((item) => (
                  <details
                    key={item.label}
                    className="rule group border-b [&_summary::-webkit-details-marker]:hidden"
                  >
                    <summary className="flex min-h-14 cursor-pointer select-none list-none items-center gap-4 py-3.5 transition-colors hover:text-[var(--color-accent-strong)]">
                      <Icon
                        name="plus"
                        className="h-5 w-5 text-[var(--color-accent)] transition-transform duration-300 group-open:rotate-45"
                      />
                      <span className="flex-1 text-[1.0625rem] font-medium leading-snug">{item.label}</span>
                      <span className="whitespace-nowrap font-serif text-xl font-semibold tracking-tight">{item.price}</span>
                    </summary>
                    <div className="max-w-2xl space-y-3 pb-7 pl-9 text-base leading-relaxed text-[var(--color-ink-soft)]">
                      <p>{item.what}</p>
                      <p>{item.why}</p>
                      <p>
                        <strong className="font-semibold text-[var(--color-foreground)]">Who it&rsquo;s for:</strong> {item.whoFor}
                      </p>
                    </div>
                  </details>
                ))}
              </div>
              <p className="mt-6 max-w-xl text-base leading-relaxed">{pricing.addOnsNote}</p>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-[var(--color-accent-soft)] py-14 md:py-20">
        <Container>
          <div className="grid gap-x-16 gap-y-6 lg:grid-cols-2 lg:items-center">
            <h2 className="display-2">{pricing.slidingScale.heading}</h2>
            <div>
              <p className="text-[1.0625rem] leading-relaxed">{pricing.slidingScale.body}</p>
              <Link href={pricing.slidingScale.cta.href} className="btn btn-primary mt-6">
                {pricing.slidingScale.cta.label}
                <Icon name="right" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-28">
        <Container>
          <h2 className="display-2">{pricing.terms.heading}</h2>
          <dl className="mt-9 grid gap-x-16 md:mt-12 md:grid-cols-2">
            {pricing.terms.items.map((term) => (
              <div key={term.title} className="rule border-t py-6 md:py-7">
                <dt className="display-4">{term.title}</dt>
                <dd className="mt-2 max-w-lg text-base leading-relaxed text-[var(--color-ink-soft)]">{term.body}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <Faq items={faqs.pricing} heading="Cost questions" />
      <NextStep {...nextSteps.pricing} />
    </>
  );
}
