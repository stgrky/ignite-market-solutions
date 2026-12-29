import { Container } from "@/components/Container";
import { NextStep } from "@/components/sections/NextStep";
import { Icon } from "@/components/site/Icon";
import { MoreLink } from "@/components/site/MoreLink";
import { PageIntro } from "@/components/site/PageIntro";
import { Specimen } from "@/components/site/Specimen";
import { examples, nextSteps, styleDirections } from "@/lib/content";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta({
  title: "Therapist website examples and templates",
  description:
    "Therapist website examples and templates you can click through. Pick a finished design for your practice and have it tailored to you.",
  path: "/examples",
});

/**
 * Large cards first, then rows of three, with no gap in the last row however
 * many designs are on the shelf.
 */
function spanFor(index: number, total: number): 2 | 3 | 6 {
  const wide = total % 3 === 1 && total > 1 ? 4 : total % 3;
  if (index >= wide) return 2;
  return wide === 1 ? 6 : 3;
}
const spanClass = { 2: "lg:col-span-2", 3: "lg:col-span-3", 6: "lg:col-span-6" } as const;
const spanSizes = {
  2: "(max-width: 640px) 80vw, (max-width: 1024px) 42vw, 340px",
  3: "(max-width: 640px) 80vw, (max-width: 1024px) 42vw, 520px",
  6: "(max-width: 1280px) 85vw, 1080px",
} as const;

export default function ExamplesPage() {
  const { designs } = styleDirections;

  return (
    <>
      <PageIntro heading={examples.heading} intro={examples.intro} />

      <section className="pb-16 md:pb-28">
        <Container>
          <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-6 lg:gap-x-7 lg:gap-y-16">
            {designs.map((design, i) => {
              const span = spanFor(i, designs.length);
              return (
                <li key={design.slug} className={spanClass[span]}>
                  <Specimen design={design} sizes={spanSizes[span]} priority={i < 2} />
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <section className="bg-[var(--color-accent-soft)] py-16 md:py-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 className="display-2">{examples.tailored.heading}</h2>
              <p className="lede mt-5 max-w-md">{examples.tailored.note}</p>
            </div>
            <ul className="border-t border-[var(--color-accent-strong)]/20">
              {examples.tailored.items.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-4 border-b border-[var(--color-accent-strong)]/20 py-4 font-serif text-xl font-semibold tracking-tight md:text-2xl"
                >
                  <Icon name="check" className="h-5 w-5 text-[var(--color-accent)]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-28">
        <Container>
          <h2 className="display-2">{examples.other.heading}</h2>
          <div className="mt-10 grid gap-x-16 md:mt-14 md:grid-cols-2">
            {examples.other.routes.map((route) => (
              <div key={route.title} className="rule flex flex-col border-t py-7">
                <div className="flex items-baseline justify-between gap-6">
                  <h3 className="display-3">{route.title}</h3>
                  <p className="price text-[2rem]">{route.price}</p>
                </div>
                <p className="mt-3 max-w-md flex-1 text-base leading-relaxed text-[var(--color-ink-soft)]">
                  {route.body}
                </p>
                <MoreLink href={route.cta.href} className="mt-3 self-start">
                  {route.cta.label}
                </MoreLink>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <NextStep {...nextSteps.examples} />
    </>
  );
}
