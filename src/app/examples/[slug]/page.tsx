import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";

import { Container } from "@/components/Container";
import { NextStep } from "@/components/sections/NextStep";
import { BrowserFrame, PhoneFrame } from "@/components/site/DeviceFrames";
import { Icon } from "@/components/site/Icon";
import { TrackedLink } from "@/components/site/TrackedLink";
import { examples, nextSteps, site, styleDirections } from "@/lib/content";
import { pageMeta } from "@/lib/page-meta";

type Props = { params: Promise<{ slug: string }> };

const find = (slug: string) => styleDirections.designs.find((d) => d.slug === slug);

export function generateStaticParams() {
  return styleDirections.designs.map((design) => ({ slug: design.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const design = find((await params).slug);
  if (!design) return {};
  return pageMeta({
    title: design.detail.metaTitle,
    description: design.detail.metaDescription,
    path: `/examples/${design.slug}`,
    image: design.shot,
  });
}

export default async function DesignPage({ params }: Props) {
  const design = find((await params).slug);
  // A claimed design leaves the list, and its old links land on the gallery.
  if (!design) redirect("/examples");

  const { detail } = design;
  const others = styleDirections.designs.filter((d) => d.slug !== design.slug);

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Examples", item: `${site.url}/examples` },
      { "@type": "ListItem", position: 2, name: design.name, item: `${site.url}/examples/${design.slug}` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />

      <section className="pb-10 pt-8 md:pb-14 md:pt-12">
        <Container>
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-[0.9375rem] text-[var(--color-ink-soft)]">
              <li>
                <Link href="/examples" className="inline-flex min-h-11 items-center hover:text-[var(--color-accent-strong)]">
                  Examples
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="font-semibold text-[var(--color-foreground)]">
                {design.name}
              </li>
            </ol>
          </nav>

          <div className="mt-4 grid gap-x-16 gap-y-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end">
            <h1 className="display-1">{detail.heading}</h1>
            <div className="lg:pb-2">
              <p className="lede max-w-xl">{detail.summary}</p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <TrackedLink
                  href={`/get-started?design=${design.slug}`}
                  event="design_claim"
                  params={{ design: design.slug }}
                  className="btn btn-primary"
                >
                  {examples.detail.claim}
                </TrackedLink>
                {design.href ? (
                  <TrackedLink
                    href={design.href}
                    event="demo_open"
                    params={{ design: design.slug }}
                    newTab
                    className="btn btn-quiet"
                  >
                    {examples.detail.live}
                    <Icon name="out" className="h-4 w-4" />
                  </TrackedLink>
                ) : null}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {design.full ? (
        <div className="px-3 sm:px-5 lg:px-3">
          <div
            className="overflow-hidden rounded-[1.75rem] py-10 md:py-16 lg:rounded-[2.25rem]"
            style={{ backgroundColor: design.swatch }}
          >
            <Container>
              <div className="relative mx-auto max-w-5xl pb-6 pr-[6%] md:pb-10">
                <BrowserFrame>
                  <Image
                    src={design.full.desktop}
                    alt={`The ${design.name} home page on a desktop screen`}
                    width={1920}
                    height={1280}
                    priority
                    sizes="(max-width: 1024px) 86vw, 960px"
                    className="h-auto w-full"
                  />
                </BrowserFrame>
                <PhoneFrame className="absolute bottom-0 right-0 w-[23%] max-w-[220px]">
                  <Image
                    src={design.full.phone}
                    alt={`The ${design.name} home page on a phone`}
                    fill
                    sizes="(max-width: 1024px) 22vw, 220px"
                    className="object-cover object-top"
                  />
                </PhoneFrame>
              </div>
            </Container>
          </div>
        </div>
      ) : null}

      <section className="py-16 md:py-28">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-20">
            <div className="grid gap-10 self-start sm:grid-cols-2 lg:sticky lg:top-32 lg:grid-cols-1">
              <div>
                <h2 className="display-4">{examples.detail.suits}</h2>
                <ul className="mt-4 space-y-2.5">
                  {detail.suits.map((item) => (
                    <li key={item} className="flex gap-3 text-base leading-relaxed">
                      <Icon name="check" className="mt-0.5 h-5 w-5 text-[var(--color-accent)]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="display-4">{examples.detail.look}</h2>
                <p className="mt-4 max-w-sm text-base leading-relaxed text-[var(--color-ink-soft)]">{detail.look}</p>
              </div>
            </div>

            <div>
              <h2 className="display-2">{examples.detail.features}</h2>
              <dl className="rule mt-8 border-t">
                {detail.features.map((feature) => (
                  <div key={feature.title} className="rule border-b py-6 md:py-7">
                    <dt className="display-3">{feature.title}</dt>
                    <dd className="mt-2 max-w-xl text-base leading-relaxed text-[var(--color-ink-soft)] md:text-[1.0625rem]">
                      {feature.body}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 max-w-xl text-[0.9375rem] leading-relaxed text-[var(--color-ink-soft)]">
                {examples.detail.included}
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="rule border-t py-16 md:py-24">
        <Container>
          <h2 className="display-3">{examples.detail.more}</h2>
          <ul className="mt-7 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-x-6">
            {others.map((other) => (
              <li key={other.slug}>
                <Link href={`/examples/${other.slug}`} className="group block">
                  <span className="relative block aspect-[10/7] overflow-hidden rounded-xl border border-[var(--color-foreground)]/10">
                    <Image
                      src={other.full?.desktop ?? other.shot ?? ""}
                      alt=""
                      fill
                      sizes="(max-width: 1024px) 45vw, 290px"
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </span>
                  <span className="mt-3 block font-serif text-lg font-semibold tracking-tight group-hover:text-[var(--color-accent-strong)]">
                    {other.name}
                  </span>
                  <span className="block text-[0.9375rem] leading-snug text-[var(--color-ink-soft)]">{other.bestFor}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <NextStep
        {...nextSteps.examples}
        heading={`Want ${design.name} for your practice?`}
        body="Tell me what your practice does and what you’d change. It takes about five minutes."
        primary={{ ...nextSteps.examples.primary, href: `/get-started?design=${design.slug}` }}
      />
    </>
  );
}
