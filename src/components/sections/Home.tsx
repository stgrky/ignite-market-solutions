import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/Container";
import { WordReveal } from "@/components/motion/WordReveal";
import { BrowserFrame, PhoneFrame } from "@/components/site/DeviceFrames";
import { Icon } from "@/components/site/Icon";
import { MoreLink } from "@/components/site/MoreLink";
import { PageScroll } from "@/components/site/PageScroll";
import { SiteStage } from "@/components/site/SiteStage";
import { TrackedLink } from "@/components/site/TrackedLink";
import { announcement, facts, hero, home, pricing, problems, styleDirections, work } from "@/lib/content";
import { urlForImage } from "@/sanity/image";
import type { AboutPage } from "@/sanity/types";

const inline =
  "font-semibold text-[var(--color-accent-strong)] underline decoration-[var(--color-accent)]/40 underline-offset-4 hover:decoration-[var(--color-accent)]";

/** Headline and one clear action on the left, the websites on the right. */
export function Hero() {
  const leadWords = hero.headlineLead.split(" ").length;

  return (
    <section id="top" className="overflow-hidden">
      <div className="grid lg:grid-cols-2">
        {/* Left edge lines up with every other section; the stage runs out to
            the edge of the screen. */}
        <div className="flex items-center px-6 pb-8 pt-6 sm:px-8 sm:pb-12 sm:pt-10 md:pt-14 lg:py-10 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-10 xl:pr-14">
          <div className="w-full">
            <p className="eyebrow">{hero.eyebrow}</p>

            <h1 className="display-1 mt-3 sm:mt-5">
              <WordReveal text={hero.headlineLead} />{" "}
              <em className="text-[var(--color-accent)]">
                <WordReveal text={hero.headlineAccent1} from={leadWords} />
              </em>{" "}
              <WordReveal text={hero.headlineMid} from={leadWords + 1} />{" "}
              <WordReveal
                text={hero.headlineAccent2}
                from={leadWords + 1 + hero.headlineMid.split(" ").length}
              />
            </h1>

            <p className="lede mt-4 max-w-xl sm:mt-7">{hero.subhead}</p>

            <div className="mt-6 flex flex-col gap-3 sm:mt-9 sm:flex-row">
              <TrackedLink
                href={hero.primaryCta.href}
                event={hero.primaryCta.event}
                className="btn btn-primary whitespace-nowrap lg:px-5 xl:px-7"
              >
                {hero.primaryCta.label}
                <Icon name="right" className="h-4 w-4" />
              </TrackedLink>
              <TrackedLink
                href={hero.secondaryCta.href}
                event={hero.secondaryCta.event}
                className="btn btn-quiet whitespace-nowrap lg:px-5 xl:px-7"
              >
                {hero.secondaryCta.label}
              </TrackedLink>
            </div>

            {/* From `lg` up the bar above the header carries this. */}
            <p className="mt-5 text-base font-semibold leading-relaxed lg:hidden">{hero.cost}</p>

            <p className="mt-3 lg:mt-5 text-base leading-relaxed text-[var(--color-ink-soft)]">
              {hero.talk.lead}{" "}
              <TrackedLink href={hero.talk.book.href} event={hero.talk.book.event} className={inline}>
                {hero.talk.book.label}
              </TrackedLink>{" "}
              or{" "}
              <TrackedLink href={hero.talk.text.href} event={hero.talk.text.event} className={inline}>
                {hero.talk.text.label}
              </TrackedLink>
              .
            </p>
          </div>
        </div>

        <div className="px-3 sm:px-5 lg:pb-3 lg:pl-0 lg:pr-3">
          <SiteStage designs={styleDirections.designs} />
        </div>
      </div>
    </section>
  );
}

/** Four numbers on one line. */
export function Facts() {
  return (
    <section aria-label="At a glance" className="py-12 md:py-16">
      <Container>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4 lg:gap-x-10">
          {facts.map((fact) => (
            <div key={fact.label} className="flex flex-col">
              <dt className="order-2 mt-2 max-w-[15rem] text-[0.9375rem] leading-snug text-[var(--color-ink-soft)]">
                {fact.label}
              </dt>
              <dd className="display-3 whitespace-nowrap">
                {"was" in fact ? (
                  <s className="mr-2 font-normal text-[var(--color-ink-soft)] decoration-1">
                    <span className="sr-only">Normally </span>
                    {fact.was}
                  </s>
                ) : null}
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

/** Column counts that fill every row, for however many designs are on the shelf. */
const rowColumns: Record<number, string> = {
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  6: "lg:grid-cols-3 xl:grid-cols-6",
};

/**
 * The shelf, small. A row that scrolls sideways on a phone, so an odd number
 * of designs never leaves a gap in a two-column grid.
 */
export function DesignRow() {
  return (
    <section className="rule border-t py-16 md:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <h2 className="display-2">{home.examples.heading}</h2>
          <MoreLink href={home.examples.link.href}>{home.examples.link.label}</MoreLink>
        </div>
        <ul
          className={`design-row -mx-6 mt-9 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:gap-5 lg:gap-y-10 lg:overflow-visible lg:px-0 ${rowColumns[styleDirections.designs.length] ?? "lg:grid-cols-5"}`}
        >
          {styleDirections.designs.map((design) => (
            <li key={design.slug} className="w-[68vw] max-w-[17rem] shrink-0 snap-center lg:w-auto lg:max-w-none">
              <Link href={`/examples/${design.slug}`} className="specimen group block">
                <span className="page-frame relative block aspect-[4/5] overflow-hidden rounded-2xl border border-[var(--color-foreground)]/10 bg-[var(--color-surface)]">
                  {design.full ? (
                    <PageScroll
                      src={design.full.phoneLong}
                      alt={`${design.name}, a website design for ${design.bestFor.toLowerCase()}`}
                      width={640}
                      height={5580}
                      poster={{ src: design.full.phone, height: 1385 }}
                      sizes="(max-width: 1024px) 68vw, (max-width: 1280px) 320px, 230px"
                    />
                  ) : (
                    <Image
                      src={design.shot ?? ""}
                      alt={`${design.name}, a website design for ${design.bestFor.toLowerCase()}`}
                      fill
                      sizes="(max-width: 1024px) 68vw, (max-width: 1280px) 320px, 230px"
                      className="object-cover object-top"
                    />
                  )}
                </span>
                <span className="mt-4 block font-serif text-xl font-semibold tracking-tight group-hover:text-[var(--color-accent-strong)]">
                  {design.name}
                </span>
                <span className="mt-0.5 block text-[0.9375rem] leading-snug text-[var(--color-ink-soft)]">
                  {design.bestFor}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** One real client site. The quote appears once there is one. */
export function CaseStudy() {
  return (
    <section className="rule border-t py-16 md:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center lg:gap-20">
          <a
            href={work.link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit the ${work.name} website`}
            className="relative block rounded-xl sm:pb-6 sm:pr-[14%]"
          >
            <BrowserFrame>
              <div className="relative aspect-[3/2] overflow-hidden">
                <Image
                  src={work.shots.desktop}
                  alt={`The ${work.name} website on a desktop screen`}
                  fill
                  sizes="(max-width: 1024px) 88vw, 620px"
                  className="object-cover object-top"
                />
              </div>
            </BrowserFrame>
            {/* Set to the side so it never covers either host. Left off on
                phones, where it would be too small to read. */}
            <PhoneFrame className="absolute bottom-0 right-0 hidden w-[20%] sm:block">
              <Image
                src={work.shots.phone}
                alt=""
                fill
                sizes="(max-width: 1024px) 18vw, 140px"
                className="object-cover object-top"
              />
            </PhoneFrame>
          </a>

          <div>
            <p className="eyebrow">{work.eyebrow}</p>
            <h2 className="display-2 mt-4">{work.heading}</h2>
            <p className="lede mt-5">
              <strong className="font-semibold text-[var(--color-foreground)]">{work.name}</strong> is{" "}
              {work.body}
            </p>
            <dl className="rule mt-7 border-t">
              {work.points.map((point) => (
                <div key={point.title} className="rule border-b py-4">
                  <dt className="display-4">{point.title}</dt>
                  <dd className="mt-1 text-base leading-relaxed text-[var(--color-ink-soft)]">{point.body}</dd>
                </div>
              ))}
            </dl>
            {work.quote ? (
              <figure className="mt-7">
                <blockquote className="display-4 leading-snug">“{work.quote.text}”</blockquote>
                <figcaption className="mt-3 text-[0.9375rem] text-[var(--color-ink-soft)]">
                  {work.quote.name}, {work.quote.role}
                </figcaption>
              </figure>
            ) : null}
            <TrackedLink
              href={work.link.href}
              event={work.link.event}
              newTab
              className="mt-5 inline-flex min-h-11 items-center gap-1.5 font-semibold text-[var(--color-accent-strong)] hover:text-[var(--color-accent)]"
            >
              {work.link.label}
              <Icon name="out" className="h-[1.1rem] w-[1.1rem]" />
            </TrackedLink>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Complaint on the left, what replaces it on the right. */
export function BeforeAfter() {
  return (
    <section className="bg-[var(--color-accent-soft)] py-16 md:py-28">
      <Container>
        <h2 className="display-2">{problems.heading}</h2>
        <div className="mt-10 md:mt-14">
          <div aria-hidden className="hidden gap-16 pb-3 text-[0.9375rem] font-semibold md:grid md:grid-cols-2">
            <p className="text-[var(--color-ink-soft)]">{problems.beforeLabel}</p>
            <p className="text-[var(--color-accent-strong)]">{problems.afterLabel}</p>
          </div>
          <ul>
            {problems.items.map((item) => (
              <li
                key={item.before}
                className="grid gap-x-16 gap-y-4 border-t border-[var(--color-accent-strong)]/20 py-6 md:grid-cols-2 md:py-8"
              >
                <p className="flex gap-4 text-lg leading-snug text-[var(--color-ink-soft)] md:text-xl">
                  <Icon name="x" className="mt-0.5 h-5 w-5" />
                  {item.before}
                </p>
                <p className="flex gap-4 font-serif text-xl font-semibold leading-snug tracking-tight md:text-2xl">
                  <Icon name="check" className="mt-0.5 h-5 w-5 text-[var(--color-accent)] md:mt-1" />
                  {item.after}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

/** The order is real, so the numbers are too. */
export function StepsTeaser() {
  return (
    <section className="py-16 md:py-28">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <h2 className="display-2">{home.steps.heading}</h2>
          <MoreLink href={home.steps.link.href}>{home.steps.link.label}</MoreLink>
        </div>
        <ol className="mt-10 grid gap-x-10 sm:grid-cols-2 md:mt-14 lg:grid-cols-4">
          {home.steps.items.map((step, i) => (
            <li key={step.title} className="rule flex gap-5 border-t py-6 lg:block lg:py-7">
              <span className="price w-7 shrink-0 text-[2rem] text-[var(--color-accent)] lg:text-[2.5rem]">
                {i + 1}
              </span>
              <div className="lg:mt-5">
                <h3 className="display-4">{step.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-[var(--color-ink-soft)]">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

/** A price list, set like one. */
export function PricingTeaser() {
  return (
    <section className="rule border-t py-16 md:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-20">
          <div>
            <h2 className="display-2">{home.pricing.heading}</h2>
            <p className="lede mt-5 max-w-md">
              {home.pricing.offer} Hosting and care is {pricing.hosting.price} {pricing.hosting.cadence}, {pricing.hosting.alt}.
            </p>
            <MoreLink href={home.pricing.link.href} className="mt-4">
              {home.pricing.link.label}
            </MoreLink>
          </div>
          <ul className="rule border-t">
            {pricing.builds.map((build) => (
              <li
                key={build.name}
                className="rule grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1.5 border-b py-6 md:py-8"
              >
                <h3 className="display-3">{build.name}</h3>
                <p className="price text-[2rem] md:text-[2.75rem]">
                  {"founding" in build ? (
                    <>
                      <s className="mr-3 text-[0.6em] font-normal text-[var(--color-ink-soft)] decoration-1">
                        <span className="sr-only">Normally </span>
                        {build.price}
                      </s>
                      {announcement.price}
                    </>
                  ) : (
                    build.price
                  )}
                </p>
                <p className="col-span-2 max-w-md text-base leading-relaxed text-[var(--color-ink-soft)]">
                  {build.blurb}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

/** The portrait comes from the About page in the Studio, so there is one copy. */
export function Founder({ portrait }: { portrait?: AboutPage["portrait"] }) {
  return (
    <section className="pb-16 md:pb-28">
      <Container>
        <div className="grid overflow-hidden rounded-[1.75rem] bg-[var(--color-surface)] md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:rounded-[2.25rem]">
          {portrait ? (
            <div className="relative aspect-[5/4] md:aspect-auto md:min-h-[26rem]">
              <Image
                src={urlForImage(portrait).width(1100).fit("max").auto("format").url()}
                alt={portrait.alt ?? "Grant Kyle"}
                fill
                sizes="(max-width: 768px) 92vw, 500px"
                className="object-cover object-[50%_25%]"
              />
            </div>
          ) : null}
          <div className="flex flex-col justify-center p-7 md:p-12 lg:p-16">
            <h2 className="display-2">{home.founder.heading}</h2>
            <p className="lede mt-5 max-w-lg">{home.founder.body}</p>
            <MoreLink href={home.founder.link.href} className="mt-4 self-start">
              {home.founder.link.label}
            </MoreLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
