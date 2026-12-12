"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { AnnouncementBar } from "@/components/site/AnnouncementBar";
import { Container } from "@/components/Container";
import { Icon } from "@/components/site/Icon";
import { Logo } from "@/components/site/Logo";
import { TrackedLink } from "@/components/site/TrackedLink";
import { claimCta, nav } from "@/lib/content";

export function Header() {
  const pathname = usePathname();
  const isCurrent = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-[var(--color-foreground)]/10 bg-[var(--color-background)]"
          : "border-b border-transparent bg-[var(--color-background)]"
      }`}
    >
      {/* Inside the sticky container, not beside it: a second `sticky top-0`
          sibling would sit on top of this header instead of above it. */}
      <AnnouncementBar />

      <Container className="flex h-[4.5rem] items-center justify-between">
        {/* "/" rather than "#top": a bare hash only resolves on the home page,
            so from /get-started or /about this did nothing but add #top to the
            address bar. */}
        <Link href="/" className="shrink-0">
          <Logo priority />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex lg:gap-8 xl:gap-9">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isCurrent(item.href) ? "page" : undefined}
              className="whitespace-nowrap aria-[current=page]:bg-[length:100%_1.5px] bg-[linear-gradient(var(--color-accent),var(--color-accent))] bg-[length:0_1.5px] bg-[position:0_100%] bg-no-repeat py-1.5 text-[0.9375rem] font-medium text-[var(--color-foreground)] transition-[background-size] duration-300 hover:bg-[length:100%_1.5px]"
            >
              {item.label}
            </Link>
          ))}
          <TrackedLink
            href={claimCta.href}
            event="header_claim"
            params={{ location: "desktop" }}
            className="btn btn-primary min-h-11 whitespace-nowrap px-5 py-2"
          >
            {claimCta.label}
          </TrackedLink>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
        <TrackedLink
          href={claimCta.href}
          event="header_claim"
          params={{ location: "phone" }}
          className="btn btn-primary min-h-11 whitespace-nowrap px-4 py-2 text-[0.9375rem]"
        >
          {claimCta.short}
        </TrackedLink>
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="-mr-2 flex h-11 w-11 items-center justify-center rounded-full text-[var(--color-foreground)]"
        >
          <Icon name={open ? "x" : "menu"} className="h-6 w-6" />
        </button>
        </div>
      </Container>

      {open ? (
        <div className="border-t border-[var(--color-foreground)]/10 bg-[var(--color-background)] lg:hidden">
          <Container className="flex flex-col py-5">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isCurrent(item.href) ? "page" : undefined}
                onClick={() => setOpen(false)}
                className="rule border-b py-3.5 font-serif text-2xl font-semibold tracking-tight text-[var(--color-foreground)] aria-[current=page]:text-[var(--color-accent-strong)]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="btn btn-quiet mt-6"
            >
              Get in touch
            </Link>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
