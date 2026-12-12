"use client";

import Link from "next/link";

import { Container } from "@/components/Container";

import { JourneyVisual } from "./JourneyVisual";
import { StickyJourney } from "./StickyJourney";

/**
 * The client journey, from browsing the collection to ongoing care.
 *
 * Scroll-driven, not scroll-jacked: the page scrolls at whatever speed the
 * visitor's device scrolls. No wheel or touch handler exists here. What
 * responds to scrolling is which step is marked current, and a progress line
 * that fills — both driven by one IntersectionObserver.
 *
 * Layout: at ≥1024px the left column sticks (title, progress line, step list)
 * while panels pass on the right. Below that it's a single vertical timeline.
 *
 * Deliberately no animation library. The reveal is a CSS transition keyed off a
 * class the observer sets — the same approach used by Reveal, and for the same
 * reason: this section is eight panels long, and a JS animation runtime per
 * panel is what made the page slow in the first place.
 *
 * With JavaScript off, every panel is visible and the list is complete: the
 * hidden state lives behind `.journey-ready`, which only exists once this
 * component has mounted.
 */

type Step = {
  title: string;
  body: string;
  badge?: string;
  visual?: string;
  marker?: string;
  cta?: { label: string; href: string };
};

type Props = {
  process: {
    heading: string;
    intro: string;
    steps: Step[];
    notes?: { marker: string; note: string }[];
    primaryCta?: { label: string; href: string };
    secondaryCta?: { label: string; href: string };
  };
};

/** Stops a line breaking inside a hyphenated word ("15-" / "minute"). */
function keepHyphenated(text: string) {
  return text.split(/(\S+-\S+)/).map((part, i) =>
    i % 2 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

export function ProcessSection({ process, bare = false }: Props & { bare?: boolean }) {
  // The layout, the observer and the progress rail live in StickyJourney now,
  // so the pricing section can use the same mechanism rather than a copy of it
  // that quietly drifts. What stays here is what is particular to this
  // section: the panel itself, the closing actions and the footnotes.
  const steps = process.steps.map((step, i) => ({
    label: step.title,
    content: (
      <article className="grid overflow-hidden rounded-[1.35rem] bg-[var(--color-surface)] sm:grid-cols-[minmax(0,1fr)_13rem] md:grid-cols-[minmax(0,1fr)_15rem]">
        <div className="p-6 md:p-9">
          <p className="eyebrow">Step {i + 1}</p>
          <h3 className="display-3 mt-2 md:text-[1.75rem]">
            {keepHyphenated(step.title)}
            {step.marker ? (
              <sup className="ml-0.5 text-base text-[var(--color-accent-strong)]">
                {step.marker}
              </sup>
            ) : null}
          </h3>

          <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-soft)]">
            {step.body}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            {step.badge ? (
              <span className="rounded-full bg-[var(--color-accent-soft)] px-3.5 py-1.5 text-sm font-medium text-[var(--color-accent-strong)]">
                {step.badge}
              </span>
            ) : null}
            {step.cta ? (
              <Link href={step.cta.href} className="text-link text-[0.9375rem]">
                {step.cta.label}
              </Link>
            ) : null}
          </div>
        </div>
        {step.visual ? (
          <div className="hidden items-center justify-center bg-[var(--color-accent-soft)] p-5 sm:flex">
            <JourneyVisual kind={step.visual} />
          </div>
        ) : null}
      </article>
    ),
  }));

  return (
    <section id="process" className="py-20 md:py-36">
      <Container>
        <StickyJourney heading={bare ? undefined : process.heading} intro={process.intro} steps={steps} />

        {/* Closing actions */}
        <div className="mt-14 flex flex-wrap items-center gap-5 lg:mt-16">
          {process.primaryCta ? (
            <Link
              href={process.primaryCta.href}
              className="btn btn-primary px-7"
            >
              {process.primaryCta.label}
            </Link>
          ) : null}
          {process.secondaryCta ? (
            <Link
              href={process.secondaryCta.href}
              className="text-link text-[0.9375rem]"
            >
              {process.secondaryCta.label}
            </Link>
          ) : null}
        </div>

        {/* Footnotes, as before */}
        {(process.notes ?? []).length > 0 ? (
          <div className="mt-10 space-y-3 rule border-t pt-6">
            {(process.notes ?? []).map((note) => (
              <p key={note.marker} className="max-w-3xl text-[0.9375rem] leading-relaxed text-[var(--color-ink-soft)]">
                <sup className="mr-1 text-[var(--color-accent-strong)]">{note.marker}</sup>
                {note.note}
              </p>
            ))}
          </div>
        ) : null}
      </Container>
    </section>
  );
}
