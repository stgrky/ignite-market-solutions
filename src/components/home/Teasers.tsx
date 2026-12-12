import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/Container";
import { Icon } from "@/components/site/Icon";
import { homeTeasers, pricing, styleDirections } from "@/lib/content";

const more =
  "inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-[var(--color-accent-strong)] hover:text-[var(--color-accent)]";

/** A glance at the shelf. The full gallery lives on /examples. */
export function ExamplesTeaser() {
  return (
    <section id="shop" className="rule border-t py-16 md:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="display-2">{homeTeasers.examples.heading}</h2>
          <Link href="/examples" className={more}>
            {homeTeasers.examples.link}
            <Icon name="right" className="h-4 w-4" />
          </Link>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {styleDirections.designs.map((design) => (
            <li key={design.name}>
              <Link href="/examples" className="block">
                {design.shot ? (
                  <Image
                    src={design.shot}
                    alt={`${design.name} therapist website example`}
                    width={800}
                    height={560}
                    sizes="(max-width: 768px) 45vw, (max-width: 1024px) 30vw, 230px"
                    className="h-auto w-full rounded-xl border border-[var(--color-foreground)]/10"
                  />
                ) : (
                  <span aria-hidden className="block aspect-[10/7] rounded-xl" style={{ background: design.swatch }} />
                )}
                <p className="mt-3 text-base font-semibold">{design.name}</p>
                <p className="text-[0.9375rem] text-[var(--color-ink-soft)]">{design.vibe}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** The three build prices and nothing else. Detail lives on /pricing. */
export function PricingTeaser() {
  const builds = [pricing.build, pricing.buildTailored, pricing.buildScratch];
  return (
    <section id="pricing" className="rule border-t py-16 md:py-24">
      <Container>
        <h2 className="display-2">{homeTeasers.pricing.heading}</h2>
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {builds.map((build) => (
            <li key={build.name} className="rounded-[1.35rem] bg-[var(--color-surface)] p-7">
              <p className="display-4">{build.name}</p>
              <p className="price mt-4 text-[3rem]">{build.price}</p>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-[var(--color-ink-soft)]">{build.label}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-base text-[var(--color-ink-soft)]">
          Hosting and care is {pricing.tiers[0].price} {pricing.tiers[0].cadence}.
        </p>
        <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
          <Link href="/pricing" className={more}>
            {homeTeasers.pricing.link}
            <Icon name="right" className="h-4 w-4" />
          </Link>
          <Link href="/how-it-works" className={more}>
            {homeTeasers.pricing.processLink}
            <Icon name="right" className="h-4 w-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
