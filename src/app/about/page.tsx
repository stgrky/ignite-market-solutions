import type { Metadata } from "next";
import { PortableText } from "next-sanity";
import Image from "next/image";

import { Container } from "@/components/Container";
import { Reveal } from "@/components/motion/Reveal";
import { TrackedLink } from "@/components/site/TrackedLink";
import { site } from "@/lib/content";
import { pageMeta } from "@/lib/page-meta";
import { businessId, founderId } from "@/lib/schema";
import { safeFetch } from "@/sanity/client";
import { urlForImage } from "@/sanity/image";
import { aboutPageQuery } from "@/sanity/queries";
import type { AboutPage } from "@/sanity/types";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const about = await safeFetch<AboutPage | null>(aboutPageQuery, {}, null);
  return pageMeta({
    title: "About Grant Kyle",
    description: about?.metaDescription ?? about?.intro ?? site.description,
    path: "/about",
  });
}

export default async function AboutPageRoute() {
  const about = await safeFetch<AboutPage | null>(aboutPageQuery, {}, null);
  const hasContent = Boolean(about?.heading || about?.body?.length);

  // Falls back to a 4:5 portrait if Sanity didn't return dimensions — next/image
  // needs both numbers, and a portrait guess beats a landscape one for a headshot.
  const dims = about?.portraitDimensions;
  const portraitSize = dims?.width && dims?.height ? dims : { width: 800, height: 1000 };

  // Person schema, not just Organization. ICC is one person by design, and the
  // authority signal search engines and AI assistants need is that a real,
  // named human does this work — so the page has to say who, not just what.
  // Emitted only once there's content, so an empty page makes no claims.
  const personSchema = hasContent
    ? {
        "@context": "https://schema.org",
        "@type": "Person",
        "@id": founderId,
        name: "Steven Grant Kyle",
        alternateName: "Grant Kyle",
        jobTitle: "Founder & Web Designer",
        url: `${site.url}/about`,
        description: about?.metaDescription ?? about?.intro ?? undefined,
        image: about?.portrait
          ? urlForImage(about.portrait).width(800).height(800).url()
          : undefined,
        email: site.email,
        worksFor: {
          "@type": "ProfessionalService",
          "@id": businessId,
          name: site.name,
          url: site.url,
        },
        knowsAbout: [
          "Web design",
          "Web development",
          "Search engine optimization",
          "Websites for therapists and private practice",
          "Websites for wellness practitioners",
        ],
      }
    : null;

  return (
    <section className="pb-20 pt-12 md:pb-36 md:pt-20">
      {personSchema ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      ) : null}
      <Container>
        {hasContent ? (
          <>
            <div className="max-w-5xl">
              <p className="eyebrow">About</p>
              {about?.heading ? (
                <h1 className="display-1 mt-5">{about.heading}</h1>
              ) : null}
            </div>

            {/* The portrait keeps its own column and stays alongside the
                writing. It used to float inside the text at 240px, so the one
                person a client will be dealing with was the smallest thing on
                the page. */}
            <div className="mt-12 grid gap-12 md:mt-20 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
              {about?.portrait ? (
                <figure className="lg:sticky lg:top-32 lg:self-start">
                  <Image
                    src={urlForImage(about.portrait).width(1200).fit("max").auto("format").url()}
                    alt={about.portrait.alt ?? ""}
                    width={portraitSize.width}
                    height={portraitSize.height}
                    priority
                    sizes="(max-width: 1024px) 90vw, 460px"
                    className="h-auto w-full rounded-[1.75rem] lg:rounded-[2.25rem]"
                  />
                </figure>
              ) : null}

              <div className={about?.portrait ? "" : "lg:col-start-2"}>
                {about?.intro ? (
                  <p className="display-3 font-normal leading-snug [text-wrap:pretty]">
                    {about.intro}
                  </p>
                ) : null}

                {about?.body?.length ? (
                  <div className="prose-icc rule mt-10 max-w-2xl border-t">
                    <PortableText value={about.body} />
                  </div>
                ) : null}
              </div>
            </div>

            <Reveal className="mt-20 md:mt-28">
              <div className="flex flex-col gap-7 rounded-[1.35rem] bg-[var(--color-accent-soft)] p-7 md:flex-row md:items-center md:justify-between md:p-11">
                <p className="display-3">Want to talk it through?</p>
                <div className="flex flex-wrap gap-3">
                  <TrackedLink href="/book" event="about_book" className="btn btn-primary">
                    Book a 15-minute call
                  </TrackedLink>
                  <TrackedLink href="/examples" event="about_examples" className="btn btn-quiet">
                    See the websites
                  </TrackedLink>
                </div>
              </div>
            </Reveal>
          </>
        ) : (
          // Nothing written yet. Deliberately blank rather than filled with
          // placeholder copy that could ship to production by accident.
          <div className="rounded-2xl border border-dashed border-[var(--color-subtle)] p-12 text-center">
            <p className="font-serif text-xl text-[var(--color-foreground)]">
              This page is waiting on you.
            </p>
            <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-[var(--color-muted)]">
              Open the Studio, choose <strong>About Page</strong>, and write.
              It publishes here within a minute — no deploy needed.
            </p>
            <a
              href="https://icc-company-site.sanity.studio/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary mt-6"
            >
              Open the Studio →
            </a>
          </div>
        )}
      </Container>
    </section>
  );
}
