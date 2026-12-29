import type { MetadataRoute } from "next";

import { audiences, site, styleDirections } from "@/lib/content";
import { sanityClient } from "@/sanity/client";
import { postSlugsQuery } from "@/sanity/queries";

export const revalidate = 3600;

/**
 * Next generates /sitemap.xml from this.
 *
 * Blog posts are pulled from Sanity and the file is rebuilt at most once an hour,
 * so a published post gets into the sitemap without a deploy.
 *
 * Only posts carry a last-modified date. The other pages have no real one, and
 * stamping them with the build time teaches Google to ignore the field.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: site.url,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...["examples", "pricing", "how-it-works"].map((path) => ({
      url: `${site.url}/${path}`,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...styleDirections.designs.map((design) => ({
      url: `${site.url}/examples/${design.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...audiences.map((audience) => ({
      url: `${site.url}/for/${audience.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    {
      url: `${site.url}/contact`,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    },
    {
      url: `${site.url}/about`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      // The two pages someone can land on straight from a search like "book a
      // therapist website consultation" and act without reading anything else.
      url: `${site.url}/book`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${site.url}/get-started`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${site.url}/privacy`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  if (!sanityClient) return staticRoutes;

  try {
    const posts = await sanityClient.fetch<{ slug: string; publishedAt: string }[]>(
      postSlugsQuery,
    );
    // Only advertise the blog index once there's something on it — an empty
    // page in the sitemap is thin content Google doesn't need to see.
    if (posts.length === 0) return staticRoutes;

    return [
      ...staticRoutes,
      {
        url: `${site.url}/blog`,
        lastModified: new Date(
          Math.max(...posts.map((post) => new Date(post.publishedAt).getTime())),
        ),
        changeFrequency: "weekly" as const,
        priority: 0.8,
      },
      ...posts.map((post) => ({
        url: `${site.url}/blog/${post.slug}`,
        lastModified: new Date(post.publishedAt),
        changeFrequency: "monthly" as const,
        priority: 0.7,
      })),
    ];
  } catch {
    // A Sanity outage shouldn't break the sitemap entirely.
    return staticRoutes;
  }
}
