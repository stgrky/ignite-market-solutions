import type { CSSProperties } from "react";

import Image from "next/image";
import Link from "next/link";

import { BrowserFrame, PhoneFrame } from "@/components/site/DeviceFrames";
import { Icon } from "@/components/site/Icon";
import { PageScroll } from "@/components/site/PageScroll";
import { TrackedLink } from "@/components/site/TrackedLink";
import type { Design } from "@/lib/content";

/**
 * One website in the gallery. The picture and the name lead to the design's
 * own page; the live demo is a second, separate link. Pointing at the picture
 * scrolls through the real home page inside the frame.
 */
export function Specimen({
  design,
  sizes,
  priority = false,
}: {
  design: Design;
  sizes: string;
  priority?: boolean;
}) {
  const href = `/examples/${design.slug}`;

  return (
    <article style={{ "--swatch": design.swatch } as CSSProperties}>
      <Link
        href={href}
        aria-label={`${design.name}, ${design.vibe}`}
        className="specimen group block rounded-[1.35rem]"
      >
        <div className="specimen-mat relative overflow-hidden rounded-[1.35rem] px-6 pb-12 pt-8 sm:px-8 sm:pb-14 sm:pt-10">
          <BrowserFrame>
            <div className="page-frame relative aspect-[3/2] overflow-hidden">
              {design.full ? (
                <PageScroll
                  src={design.full.page}
                  alt={`${design.name}, a website design for ${design.bestFor.toLowerCase()}`}
                  width={1200}
                  height={4333}
                  poster={{ src: design.full.pageTop, height: 860 }}
                  sizes={sizes}
                  priority={priority}
                />
              ) : design.shot ? (
                <Image
                  src={design.shot}
                  alt={`${design.name}, a website design for ${design.bestFor.toLowerCase()}`}
                  fill
                  sizes={sizes}
                  priority={priority}
                  className="object-cover object-top"
                />
              ) : null}
            </div>
          </BrowserFrame>
          {design.full ? (
            <PhoneFrame className="absolute bottom-4 right-3 w-[21%] max-w-[112px] sm:right-4">
              <Image
                src={design.full.phone}
                alt=""
                fill
                sizes="112px"
                className="object-cover object-top"
              />
            </PhoneFrame>
          ) : null}
        </div>
      </Link>

      <div className="px-1 pt-5">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="display-3">
            <Link href={href} className="hover:text-[var(--color-accent-strong)]">
              {design.name}
            </Link>
          </h2>
          {design.href ? (
            <TrackedLink
              href={design.href}
              event="demo_open"
              params={{ design: design.slug }}
              newTab
              className="-my-2 inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap text-[0.9375rem] font-semibold text-[var(--color-accent-strong)] hover:text-[var(--color-accent)]"
            >
              Live site
              <Icon name="out" className="h-[1.1rem] w-[1.1rem]" />
            </TrackedLink>
          ) : null}
        </div>
        <p className="mt-1 text-base text-[var(--color-foreground)]">{design.vibe}</p>
        <p className="text-base text-[var(--color-ink-soft)]">{design.bestFor}</p>
      </div>
    </article>
  );
}
