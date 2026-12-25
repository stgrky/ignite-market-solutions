import type { Metadata } from "next";
import { PortableText } from "next-sanity";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Container } from "@/components/Container";
import { site } from "@/lib/content";
import { safeFetch, sanityClient } from "@/sanity/client";
import { urlForImage } from "@/sanity/image";
import { postBySlugQuery, postSlugsQuery } from "@/sanity/queries";
import { CATEGORY_LABELS, type Post } from "@/sanity/types";

export const revalidate = 60;

export async function generateStaticParams() {
  if (!sanityClient) return [];
  try {
    const slugs = await sanityClient.fetch<{ slug: string }[]>(postSlugsQuery);
    return slugs.map(({ slug }) => ({ slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await safeFetch<Post | null>(postBySlugQuery, { slug }, null);
  if (!post) return { title: "Not found" };

  const description = post.metaDescription ?? post.excerpt;
  return {
    title: post.title,
    description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description,
      type: "article",
      publishedTime: post.publishedAt,
      url: `${site.url}/blog/${post.slug}`,
      images: post.coverImage
        ? [urlForImage(post.coverImage).width(1200).height(630).url()]
        : undefined,
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await safeFetch<Post | null>(postBySlugQuery, { slug }, null);
  if (!post) notFound();

  // Article schema, plus FAQ schema when the post answers a specific question.
  // The FAQ block is what AI assistants and Google's answer boxes actually pull.
  const schema: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: post.title,
      description: post.metaDescription ?? post.excerpt,
      datePublished: post.publishedAt,
      author: { "@type": "Person", name: "Grant Kyle", url: `${site.url}/about` },
      publisher: { "@type": "Organization", name: site.name, url: site.url },
      mainEntityOfPage: `${site.url}/blog/${post.slug}`,
    },
  ];
  if (post.question && post.shortAnswer) {
    schema.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: post.question,
          acceptedAnswer: { "@type": "Answer", text: post.shortAnswer },
        },
      ],
    });
  }

  return (
    <article className="pb-20 pt-12 md:pb-36 md:pt-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Container className="max-w-3xl">
        <Link
          href="/blog"
          className="text-link text-[0.9375rem]"
        >
          ← All posts
        </Link>

        {post.category ? (
          <p className="eyebrow mt-10">
            {CATEGORY_LABELS[post.category] ?? post.category}
          </p>
        ) : null}

        <h1 className="display-2 mt-5">
          {post.title}
        </h1>

        <p className="mt-6 text-base text-[var(--color-ink-soft)]">
          By{" "}
          <Link href="/about" className="text-link">
            Grant Kyle
          </Link>
          {" · "}
          {new Date(post.publishedAt).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>

        {post.question && post.shortAnswer ? (
          <div className="mt-10 rounded-[1.35rem] bg-[var(--color-accent-soft)] p-7">
            <p className="eyebrow">
              {post.question}
            </p>
            <p className="mt-3 text-lg leading-relaxed text-[var(--color-foreground)]">
              {post.shortAnswer}
            </p>
          </div>
        ) : null}

        {post.coverImage ? (
          <div className="relative mt-10 aspect-[16/9] w-full overflow-hidden rounded-2xl">
            <Image
              src={urlForImage(post.coverImage).width(1200).height(675).url()}
              alt={post.coverImage.alt ?? ""}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
            />
          </div>
        ) : null}

        <div className="prose-icc mt-10">
          {post.body ? <PortableText value={post.body} /> : null}
        </div>

        <div className="mt-16 rounded-[1.35rem] bg-[var(--color-accent-soft)] p-7 md:p-10">
          <p className="display-3">
            Thinking about a website for your practice?
          </p>
          <p className="mt-3 max-w-lg text-base leading-relaxed text-[var(--color-ink-soft)]">
            Have a look at what&rsquo;s available right now, or send a message
            and I&rsquo;ll answer personally.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/examples"
              className="btn btn-primary"
            >
              See available websites
            </Link>
            <Link
              href="/contact"
              className="btn btn-quiet"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </Container>
    </article>
  );
}
