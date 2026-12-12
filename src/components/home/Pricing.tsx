import Link from "next/link";

import { Container } from "@/components/Container";
import { Reveal } from "@/components/motion/Reveal";
import { CheckList, Icon } from "@/components/site/Icon";
import { StickyJourney } from "@/components/site/StickyJourney";
import { pricing } from "@/lib/content";

/**
 * Heading for one step of the pricing journey.
 *
 * Pricing is genuinely sequential — you pick a site, then you host it, then you
 * add extras — so the numbers carry real information rather than decorating
 * three unrelated price lists. All three steps share this so they read as one
 * path instead of three separate asks.
 */
function StepHeading({
  step,
  title,
  intro,
  note,
  backLink,
}: {
  step: string;
  title: string;
  intro: string;
  note?: string;
  backLink?: { label: string; href: string };
}) {
  return (
    <div className="max-w-2xl">
      <p className="eyebrow flex items-center gap-2.5">
        {step}
        {note ? (
          <span className="rounded-full bg-[var(--color-accent-soft)] px-2.5 py-0.5 text-[0.8125rem]">
            {note}
          </span>
        ) : null}
      </p>
      <h3 className="display-3 mt-2">{title}</h3>
      <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-soft)] md:text-[1.0625rem]">
        {intro}
      </p>
      {/* Step 1 happens further up the page, so it points back rather than
          asking for something the reader has already scrolled past. */}
      {backLink ? (
        <a
          href={backLink.href}
          className="mt-4 inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-[var(--color-accent-strong)] hover:text-[var(--color-accent)]"
        >
          <Icon name="up" className="h-4 w-4" />
          {backLink.label}
        </a>
      ) : null}
    </div>
  );
}

type Build = {
  label: string;
  name: string;
  price: string;
  blurb: string;
  features: string[];
  overageNote: string;
};

/** The three ways in share one card, so none reads as the upsell. */
function BuildCard({ build }: { build: Build }) {
  return (
    <div className="flex h-full flex-col rounded-[1.35rem] border border-[var(--color-foreground)]/10 bg-[var(--color-surface)] p-7 md:p-8">
      <p className="text-[0.9375rem] leading-snug text-[var(--color-ink-soft)]">
        {build.label}
      </p>
      <h4 className="display-4 mt-1">{build.name}</h4>
      <p className="price mt-7 text-[3.5rem] text-[var(--color-foreground)] md:text-[4rem]">
        {build.price}
      </p>
      <p className="mt-7 text-base leading-relaxed text-[var(--color-ink-soft)]">
        {build.blurb}
      </p>
      <CheckList
        items={build.features}
        className="rule mt-6 flex-1 space-y-3 border-t pt-6"
      />
      <p className="rule mt-7 border-t pt-5 text-[0.9375rem] leading-relaxed text-[var(--color-ink-soft)]">
        {build.overageNote}
      </p>
    </div>
  );
}

export function Pricing({ bare = false }: { bare?: boolean }) {
  return (
    <section id="pricing" className="rule border-t py-20 md:py-36">
      <Container>
        {/* The three prices are a sequence: the build, then what keeps it
            running, then anything on top. Being genuinely ordered is the one
            thing the sticky rail needs to be true, so this section earns the
            same treatment as How it works rather than borrowing its look.
            The rail is narrow here because the panels need the room: at an
            even split the builds had to stack, and half the screen sat
            empty beside them. Three cards need it more than two did. */}
        <StickyJourney
          heading={bare ? undefined : pricing.heading}
          accent="transparent"
          intro={pricing.intro}
          ratio="cards"
          steps={[
            {
              label: pricing.buildHeading,
              content: (
                <div key="build">
                  <StepHeading
                    step={pricing.buildStep}
                    title={pricing.buildHeading}
                    intro={pricing.buildStepIntro}
                    backLink={pricing.buildStepBackLink}
                  />
                  {/* Equal cards, side by side: how far you take it is a
                      choice the buyer makes, not an exception we grant. The
                      middle card is the one that used to be missing — it
                      existed only as a $60/hour footnote on the first card,
                      which read as a penalty rather than a route. */}
                  <div className="mt-9 grid gap-4 xl:grid-cols-3">
                    <BuildCard build={pricing.build} />
                    <BuildCard build={pricing.buildTailored} />
                    <BuildCard build={pricing.buildScratch} />
                  </div>
                </div>
              ),
            },
            {
              label: pricing.tiersHeading,
              content: (
                <div key="hosting" className="pt-10 lg:pt-16">
                  <StepHeading
                    step={pricing.tiersStep}
                    title={pricing.tiersHeading}
                    intro={pricing.tiersIntro}
                  />
                  <div className="mt-9 grid gap-4">
                    {pricing.tiers.map((tier) => (
                      <div
                        key={tier.name}
                        className="on-navy grid gap-9 rounded-[1.35rem] bg-[var(--color-navy)] p-7 text-white md:grid-cols-[0.85fr_1.15fr] md:gap-12 md:p-10"
                      >
                        <div className="flex flex-col">
                          {/* "Recommended" only means something next to an
                              alternative, so it appears only if a second tier
                              is ever reintroduced. */}
                          {tier.featured && pricing.tiers.length > 1 ? (
                            <span className="mb-4 self-start rounded-full bg-white/15 px-3 py-1 text-sm font-semibold">
                              Recommended
                            </span>
                          ) : null}
                          <p className="text-[0.9375rem] text-white/75">
                            {tier.tierLabel}
                          </p>
                          <h4 className="display-4 mt-1 text-white">
                            {tier.name}
                          </h4>
                          <p className="price mt-7 text-[4.5rem] md:text-[5.25rem]">
                            {tier.price}
                          </p>
                          <p className="mt-3 flex flex-wrap gap-x-2 text-lg">
                            <span>{tier.cadence}</span>
                            {"altPrice" in tier && tier.altPrice ? (
                              <span className="text-white/75">
                                {tier.altPrice}
                              </span>
                            ) : null}
                          </p>
                          <p className="mt-6 text-base leading-relaxed text-white/80">
                            {tier.blurb}
                          </p>
                          <div className="mt-8 md:mt-auto md:pt-8">
                            <Link
                              href="/#ask"
                              className="btn w-full bg-white text-[var(--color-navy)] hover:bg-[var(--color-accent-soft)] sm:w-auto"
                            >
                              Get in touch
                            </Link>
                          </div>
                        </div>
                        <div>
                          <CheckList
                            tone="dark"
                            items={tier.features}
                            className="space-y-3.5"
                          />
                          <p className="mt-7 border-t border-white/20 pt-5 text-[0.9375rem] leading-relaxed text-white/75">
                            {tier.bestFor}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ),
            },
            {
              label: pricing.addOnsHeading,
              content: (
                <div key="extras" className="pt-10 lg:pt-16">
                  <StepHeading
                    step={pricing.addOnsStep}
                    note={pricing.addOnsStepNote}
                    title={pricing.addOnsHeading}
                    intro={pricing.addOnsIntro}
                  />
                  <div className="rule mt-9 border-t">
                    {pricing.addOns.map((item) => (
                      <details
                        key={item.label}
                        className="rule group border-b [&_summary::-webkit-details-marker]:hidden"
                      >
                        <summary className="flex min-h-14 cursor-pointer select-none list-none items-center gap-4 py-4 transition-colors hover:text-[var(--color-accent-strong)]">
                          <Icon
                            name="plus"
                            className="h-5 w-5 text-[var(--color-accent)] transition-transform duration-300 group-open:rotate-45"
                          />
                          <span className="flex-1 text-[1.0625rem] font-medium leading-snug">
                            {item.label}
                          </span>
                          <span className="whitespace-nowrap font-serif text-xl font-semibold tracking-tight">
                            {item.price}
                          </span>
                        </summary>
                        <div className="grid gap-5 pb-7 pt-1 sm:pl-9 md:grid-cols-3 md:gap-8">
                          {(
                            [
                              { kicker: "What", body: item.what },
                              { kicker: "Why", body: item.why },
                              { kicker: "Who it's for", body: item.whoFor },
                            ] as const
                          ).map((row) => (
                            <div key={row.kicker}>
                              <p className="text-[0.9375rem] font-semibold text-[var(--color-foreground)]">
                                {row.kicker}
                              </p>
                              <p className="mt-1 text-[0.9375rem] leading-relaxed text-[var(--color-ink-soft)]">
                                {row.body}
                              </p>
                            </div>
                          ))}
                        </div>
                      </details>
                    ))}
                  </div>

                  <div className="mt-9 grid gap-8 text-base leading-relaxed md:grid-cols-2 md:gap-12">
                    <p className="text-[var(--color-ink-soft)]">
                      {pricing.addOnsNote}
                    </p>
                    <p className="text-[var(--color-foreground)]">
                      {pricing.addOnsCustomNote}
                    </p>
                  </div>
                </div>
              ),
            },
          ]}
        />

        {/* Sliding scale. Placed after the add-on prices rather than after the
            build price: this is the point where someone has seen every number
            and is deciding whether any of it is for them. */}
        <Reveal delay={0.1}>
          <div className="mt-20 grid gap-8 rounded-[1.35rem] bg-[var(--color-accent-soft)] p-7 md:mt-28 md:p-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <div>
              <p className="eyebrow">{pricing.slidingScale.eyebrow}</p>
              <h3 className="display-2 mt-4">{pricing.slidingScale.heading}</h3>
            </div>
            <div className="lg:pt-9">
              <p className="text-[1.0625rem] leading-relaxed text-[var(--color-foreground)]">
                {pricing.slidingScale.body}
              </p>
              <Link
                href={pricing.slidingScale.cta.href}
                className="btn btn-primary mt-7"
              >
                {pricing.slidingScale.cta.label}
                <Icon name="right" className="h-4 w-4" />
              </Link>
              <p className="mt-5 max-w-md text-[0.9375rem] leading-relaxed text-[var(--color-ink-soft)]">
                {pricing.slidingScale.note}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Terms */}
        <div className="mt-24 md:mt-32">
          <Reveal>
            <h3 className="display-2">{pricing.terms.heading}</h3>
          </Reveal>
          <dl className="mt-10 grid gap-x-16 md:mt-14 md:grid-cols-2">
            {pricing.terms.items.map((term) => (
              <div key={term.title} className="rule border-t py-7 md:py-9">
                <dt className="display-4">{term.title}</dt>
                <dd className="mt-3 text-base leading-relaxed text-[var(--color-ink-soft)]">
                  {term.body}
                </dd>
              </div>
            ))}
          </dl>
          <p className="rule border-t pt-8 text-lg font-medium leading-relaxed text-[var(--color-foreground)] [text-wrap:pretty]">
            {pricing.footnote}
          </p>
        </div>
      </Container>
    </section>
  );
}
