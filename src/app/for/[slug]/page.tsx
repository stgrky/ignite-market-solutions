import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Container } from "@/components/Container";
import { Faq } from "@/components/sections/Faq";
import { NextStep } from "@/components/sections/NextStep";
import { MoreLink } from "@/components/site/MoreLink";
import { PageIntro } from "@/components/site/PageIntro";
import { Specimen } from "@/components/site/Specimen";
import { audiences, nextSteps, styleDirections } from "@/lib/content";
import { pageMeta } from "@/lib/page-meta";

type Props = { params: Promise<{ slug: string }> };

const find = (slug: string) => audiences.find((a) => a.slug === slug);

export const dynamicParams = false;

export function generateStaticParams() {
  return audiences.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const audience = find((await params).slug);
  if (!audience) return {};
  return pageMeta({
    title: audience.metaTitle,
    description: audience.metaDescription,
    path: `/for/${audience.slug}`,
  });
}

/** One kind of client: what their site has to do, designs that suit, the price. */
export default async function AudiencePage({ params }: Props) {
  const audience = find((await params).slug);
  if (!audience) notFound();

  const { needs, cost } = audience;
  const designs = styleDirections.designs.filter((d) => audience.designs.includes(d.slug));

  return (
    <>
      <PageIntro heading={audience.heading} intro={audience.intro} />

      <section className="rule border-t py-16 md:py-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-20">
            <div className="lg:sticky lg:top-32 lg:self-start">
              <h2 className="display-2">{needs.heading}</h2>
              <p className="mt-5 max-w-sm text-base leading-relaxed text-[var(--color-ink-soft)]">{needs.intro}</p>
            </div>
            <dl className="rule border-t">
              {needs.items.map((item) => (
                <div key={item.title} className="rule border-b py-6 md:py-7">
                  <dt className="display-3">{item.title}</dt>
                  <dd className="mt-2 max-w-xl text-base leading-relaxed text-[var(--color-ink-soft)] md:text-[1.0625rem]">
                    {item.body}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      {designs.length > 0 ? (
        <section className="pb-16 md:pb-28">
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
              <h2 className="display-2">{audience.designsHeading}</h2>
              <MoreLink href="/examples">All therapist website examples</MoreLink>
            </div>
            <ul className={`mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 md:mt-14 ${designs.length > 2 ? "lg:grid-cols-3" : ""}`}>
              {designs.map((design) => (
                <li key={design.slug}>
                  <Specimen design={design} sizes="(max-width: 640px) 80vw, (max-width: 1024px) 42vw, 520px" />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      <section className="bg-[var(--color-accent-soft)] py-16 md:py-24">
        <Container>
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-20">
            <h2 className="display-2">{cost.heading}</h2>
            <div>
              <p className="lede max-w-xl">{cost.body}</p>
              <MoreLink href="/pricing" className="mt-4">
                See everything that’s included
              </MoreLink>
            </div>
          </div>
        </Container>
      </section>

      <Faq items={audience.faqs} />
      <NextStep {...nextSteps.pricing} heading={audience.next.heading} body={audience.next.body} />
    </>
  );
}
