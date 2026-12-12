import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/Container";
import { Reveal } from "@/components/motion/Reveal";
import { Accented } from "@/components/site/Heading";
import { Icon } from "@/components/site/Icon";
import { PriceToggle } from "@/components/site/PriceToggle";
import { TrackedLink } from "@/components/site/TrackedLink";
import { WaysToStart } from "@/components/site/WaysToStart";
import { announcement, claimCta, pricing, supervisees } from "@/lib/content";
import { halfPrice } from "@/lib/half-price";

export const metadata: Metadata = {
  title: "Websites for LPC Associates and pre-licensed therapists",
  description:
    "Associates and pre-licensure clinicians pay half for the website build and half for every add-on. The same site, not a cut-down version.",
  alternates: { canonical: "/supervisees" },
};

/**
 * The supervisee landing page.
 *
 * Structured around the two objections that actually stop this person from
 * buying, in the order they arrive: "half price means a worse site" (answered
 * before the add-on menu, because it has to be settled before any further
 * number means anything), and "there'll be a catch when I ask" (answered last,
 * by publishing the claim process as three steps with no proof required).
 *
 * The add-on figures are computed from `pricing.addOns` rather than typed out,
 * so this page cannot quote a discount off a price we no longer charge.
 */
export default function SuperviseesPage() {
  const s = supervisees;

  return (
    <>
      {/* Hero: the number first. Everything else on this page is support. */}
      <section className="pb-20 pt-12 md:pb-28 md:pt-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-16">
            <div>
              <p className="eyebrow">{s.eyebrow}</p>
              <h1 className="display-1 mt-5">
                <Accented text={s.heading} phrase="supervision" />
              </h1>
              <p className="lede mt-7 max-w-xl">{s.intro}</p>
              <p className="mt-6 max-w-xl rounded-2xl bg-[var(--color-accent-soft)] px-5 py-4 text-base leading-relaxed">
                <strong className="font-semibold">{announcement.badge}.</strong> {s.foundingNote}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <TrackedLink href="/get-started?status=associate" event="supervisee_claim" className="btn btn-primary">
                  {claimCta.label}
                </TrackedLink>
                <TrackedLink href="/book" event="supervisee_book" className="btn btn-quiet">
                  Book a 15-minute call
                </TrackedLink>
              </div>
            </div>
            <div className="on-navy rounded-[1.75rem] bg-[var(--color-navy)] p-7 md:p-11 lg:rounded-[2.25rem]">
              <PriceToggle />
            </div>
          </div>
        </Container>
      </section>

      {/* Who qualifies. Broad on purpose: the failure mode is someone who */}
      {/* needs this deciding they are not quite the right kind of broke. */}
      <section className="rule border-t py-20 md:py-28">
        <Container>
          <Reveal>
            <h2 className="display-2">
              {s.whoHeading}
            </h2>
            <p className="lede mt-6 max-w-2xl">
              {s.whoIntro}
            </p>
          </Reveal>
          <ul className="mt-10 grid gap-4 md:mt-14 md:grid-cols-2">
            {s.who.map((item, i) => (
              <Reveal key={item.title} delay={0.06 * i} className="h-full">
                <li className="flex h-full flex-col rounded-[1.35rem] bg-[var(--color-surface)] p-7 md:p-9">
                  <h3 className="display-3">{item.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-[var(--color-ink-soft)]">
                    {item.body}
                  </p>
                </li>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* Objection one, answered before any further pricing. */}
      <section className="rule border-t py-20 md:py-28">
        <Container className="lg:grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-x-20">
          <Reveal className="lg:sticky lg:top-32 lg:self-start">
            <h2 className="display-2">
              {s.sameHeading}
            </h2>
            <p className="lede mt-6">
              {s.sameIntro}
            </p>
          </Reveal>
          <div>
          <ul className="rule mt-10 border-t lg:mt-0">
            {s.same.map((line, i) => (
              <Reveal key={line} delay={0.04 * i}>
                <li className="rule flex gap-4 border-b py-5 text-lg leading-relaxed text-[var(--color-foreground)]">
                  <Icon
                    name="check"
                    className="mt-1 h-5 w-5 text-[var(--color-accent)]"
                  />
                  <span>{line}</span>
                </li>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={0.3}>
            <p className="display-4 mt-9 leading-snug [text-wrap:pretty]">
              {s.sameClose}
            </p>
          </Reveal>
          </div>
        </Container>
      </section>

      {/* Add-on menu, halved from the real list rather than retyped. */}
      <section className="rule border-t py-20 md:py-28">
        <Container className="lg:grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-x-20">
          <Reveal className="lg:sticky lg:top-32 lg:self-start">
            <h2 className="display-2">
              {s.addOnsHeading}
            </h2>
            <p className="lede mt-6">
              {s.addOnsIntro}
            </p>
          </Reveal>
          <div>
          <Reveal delay={0.08}>
            <div className="mt-10 overflow-x-auto lg:mt-0">
              <table className="w-full border-collapse text-left text-base">
                <thead>
                  <tr className="rule border-b">
                    <th className="py-3 pr-4 font-semibold text-[var(--color-foreground)]">
                      Add-on
                    </th>
                    <th className="py-3 pr-4 text-right font-medium text-[var(--color-ink-soft)]">
                      List price
                    </th>
                    <th className="py-3 text-right font-semibold text-[var(--color-accent-strong)]">
                      You pay
                    </th>
                  </tr>
                </thead>
                <tbody className="[font-variant-numeric:tabular-nums]">
                  {pricing.addOns.map((addOn) => (
                    <tr key={addOn.label} className="rule border-b">
                      <td className="py-3 pr-4 text-[var(--color-foreground)]">{addOn.label}</td>
                      <td className="py-3 pr-4 text-right text-[var(--color-ink-soft)] line-through">
                        {addOn.price}
                      </td>
                      <td className="py-3 text-right font-semibold text-[var(--color-foreground)]">
                        {halfPrice(addOn.price)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="mt-8 rounded-[1.35rem] bg-[var(--color-surface)] p-7">
              <h3 className="display-4">
                {s.hourlyHeading}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-[var(--color-ink-soft)]">
                {s.hourlyBody}
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-7 text-base leading-relaxed text-[var(--color-ink-soft)]">
              {s.addOnsNote}
            </p>
          </Reveal>
          </div>
        </Container>
      </section>

      {/* The one price that does not move, explained rather than buried. */}
      <section className="rule border-t py-20 md:py-28">
        <Container className="lg:grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-x-20">
          <h2 className="display-2">
              {s.hostingHeading}
          </h2>
            <p className="lede mt-6 lg:mt-2">
              {s.hostingBody}
            </p>
        </Container>
      </section>

      {/* Objection two: the fear that asking will be awkward. */}
      <section className="rule border-t py-20 md:py-28">
        <Container className="lg:grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-x-20">
          <Reveal className="lg:sticky lg:top-32 lg:self-start">
            <h2 className="display-2">
              {s.claimHeading}
            </h2>
            <p className="lede mt-6">
              {s.claimIntro}
            </p>
          </Reveal>
          <div>
          <ol className="rule mt-10 border-t lg:mt-0">
            {s.claimSteps.map((step, i) => (
              <Reveal key={step} delay={0.06 * i}>
                <li className="rule flex gap-5 border-b py-6">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent-soft)] font-serif text-lg font-semibold text-[var(--color-accent-strong)]">
                    {i + 1}
                  </span>
                  <span className="pt-1 text-lg leading-relaxed text-[var(--color-foreground)]">
                    {step}
                  </span>
                </li>
              </Reveal>
            ))}
          </ol>
          <Reveal delay={0.2}>
            <p className="mt-6 text-base leading-relaxed text-[var(--color-ink-soft)]">
              {s.claimNote}
            </p>
          </Reveal>

          {/* The other door. Deliberately not a fourth numbered step: it is a
              different person on a different path, and numbering it would
              imply supervisees have one more hoop. Accent border so someone
              scanning the page and finding nothing that describes them still
              catches it. */}
          <Reveal delay={0.26}>
            <div className="mt-10 rounded-[1.35rem] bg-[var(--color-accent-soft)] p-7 md:p-9">
              <h3 className="display-3">
                {s.otherHeading}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[var(--color-ink-soft)]">
                {s.otherBody}
              </p>
              <Link
                href={s.otherCta.href}
                className="btn btn-primary mt-6"
              >
                {s.otherCta.label}
                <Icon name="right" className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
          </div>
        </Container>
      </section>

      <section className="rule border-t py-20 md:py-28">
        <Container>
          <WaysToStart heading={s.ctaHeading} intro={s.ctaBody} />
        </Container>
      </section>
    </>
  );
}
