import type { Metadata } from "next";

import { site } from "@/lib/content";

/**
 * Metadata for an inner page. Without its own Open Graph block a page inherits
 * the home page's, so every link shared from the site previewed as the home
 * page.
 */
export function pageMeta({
  title,
  description,
  path,
  image = "/opengraph-image.png",
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const full = `${title} · ${site.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: full,
      description,
      url: path,
      siteName: site.name,
      type: "website",
      locale: "en_US",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: full,
      description,
      images: [image],
    },
  };
}
