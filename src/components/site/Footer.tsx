import Link from "next/link";

import { TrackedLink } from "@/components/site/TrackedLink";

import { Container } from "@/components/Container";
import { Logo } from "@/components/site/Logo";
import { audiences, footerNav, nav, site, styleDirections } from "@/lib/content";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="rule border-t bg-[var(--color-background)]">
      <Container className="pb-24 pt-16 md:pb-10 md:pt-20">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-5 text-base leading-relaxed text-[var(--color-ink-soft)]">
              {site.tagline}. Designed and built in {site.location}.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:flex sm:gap-16 lg:gap-20">
            <nav aria-label="Designs" className="flex flex-col gap-2.5">
              <p className="mb-1.5 font-serif text-lg font-semibold text-[var(--color-foreground)]">
                Designs
              </p>
              {styleDirections.designs.map((design) => (
                <Link
                  key={design.slug}
                  href={`/examples/${design.slug}`}
                  className="py-0.5 text-[0.9375rem] text-[var(--color-ink-soft)] transition-colors hover:text-[var(--color-accent-strong)]"
                >
                  {design.name}
                </Link>
              ))}
            </nav>
            <nav aria-label="Who it’s for" className="flex flex-col gap-2.5">
              <p className="mb-1.5 font-serif text-lg font-semibold text-[var(--color-foreground)]">
                Who it&rsquo;s for
              </p>
              {audiences.map((audience) => (
                <Link
                  key={audience.slug}
                  href={`/for/${audience.slug}`}
                  className="py-0.5 text-[0.9375rem] text-[var(--color-ink-soft)] transition-colors hover:text-[var(--color-accent-strong)]"
                >
                  {audience.label}
                </Link>
              ))}
            </nav>
            <nav aria-label="Explore" className="flex flex-col gap-2.5">
              <p className="mb-1.5 font-serif text-lg font-semibold text-[var(--color-foreground)]">
                Explore
              </p>
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="py-0.5 text-[0.9375rem] text-[var(--color-ink-soft)] transition-colors hover:text-[var(--color-accent-strong)]"
                >
                  {item.label}
                </Link>
              ))}
              {footerNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="py-0.5 text-[0.9375rem] text-[var(--color-ink-soft)] transition-colors hover:text-[var(--color-accent-strong)]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="col-span-2 flex flex-col gap-2.5">
              <p className="mb-1.5 font-serif text-lg font-semibold text-[var(--color-foreground)]">
                Get in touch
              </p>
              <TrackedLink
                href={`mailto:${site.email}`}
                event="email_click"
                params={{ location: "footer" }}
                className="py-0.5 text-[0.9375rem] text-[var(--color-ink-soft)] transition-colors hover:text-[var(--color-accent-strong)]"
              >
                {site.email}
              </TrackedLink>
              <TrackedLink
                href={site.phoneHref}
                event="phone_click"
                params={{ location: "footer" }}
                className="py-0.5 text-[0.9375rem] text-[var(--color-ink-soft)] transition-colors hover:text-[var(--color-accent-strong)]"
              >
                {site.phone}
              </TrackedLink>
              <Link
                href="/contact"
                className="py-0.5 text-[0.9375rem] text-[var(--color-ink-soft)] transition-colors hover:text-[var(--color-accent-strong)]"
              >
                Get in touch
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 rule border-t pt-6 text-sm text-[var(--color-ink-soft)] sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {year} {site.name}. All rights reserved.
          </span>
          <a
            href="/privacy"
            className="transition-colors hover:text-[var(--color-accent-strong)]"
          >
            Privacy Policy
          </a>
        </div>
      </Container>
    </footer>
  );
}
