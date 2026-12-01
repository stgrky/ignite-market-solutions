import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/Container";
import { Reveal } from "@/components/motion/Reveal";
import { safeFetch } from "@/sanity/client";
import { urlForImage } from "@/sanity/image";
import { allPostsQuery } from "@/sanity/queries";
import { CATEGORY_LABELS, type Post } from "@/sanity/types";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Plain-English writing on websites, getting found online, and running a private practice — from Ignite Creative Co.",
  alternates: { canonical: "/blog" },
};

// Content is fetched fresh so a published post appears without a redeploy.
export const revalidate = 60;

export default async function BlogIndex() {
  const posts = await safeFetch<Post[]>(allPostsQuery, {}, []);

  return (
    <section className="pb-20 pt-12 md:pb-36 md:pt-20">
      <Container>
        <div className="max-w-5xl">
          <p className="eyebrow">Blog</p>
          <h1 className="display-1 mt-5">
            Straight answers about websites for your practice.
          </h1>
          <p className="lede mt-7 max-w-2xl">
            No jargon, no sales pitch. Just the things practitioners actually
            ask before they build a website.
          </p>
        </div>

        {posts.length === 0 ? (
          <Reveal delay={0.18}>
            <p className="display-3 rule mt-14 border-t pt-10 md:mt-20">
              First post coming shortly.
            </p>
          </Reveal>
        ) : (
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {posts.map((post, i) => (
              <Reveal key={post._id} delay={0.06 * (i % 4)} className="h-full">
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[1.35rem] border border-[var(--color-foreground)]/10 bg-[var(--color-surface)] transition-colors duration-300 hover:border-[var(--color-accent)]"
                >
                  {post.coverImage ? (
                    <div className="relative aspect-[16/9] w-full overflow-hidden">
                      <Image
                        src={urlForImage(post.coverImage).width(800).height(450).url()}
                        alt={post.coverImage.alt ?? ""}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  ) : null}
                  <div className="flex flex-1 flex-col p-7">
                    {post.category ? (
                      <p className="eyebrow">
                        {CATEGORY_LABELS[post.category] ?? post.category}
                      </p>
                    ) : null}
                    <h2 className="mt-3 display-3">
                      {post.title}
                    </h2>
                    <p className="mt-3 flex-grow text-base leading-relaxed text-[var(--color-ink-soft)]">
                      {post.excerpt}
                    </p>
                    <p className="mt-5 text-sm text-[var(--color-ink-soft)]">
                      {new Date(post.publishedAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
