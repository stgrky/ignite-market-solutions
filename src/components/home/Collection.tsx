import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

import { Container } from "@/components/Container";
import { Reveal } from "@/components/motion/Reveal";
import { BrowserFrame, PhoneFrame } from "@/components/site/DeviceFrames";
import { SectionHeading } from "@/components/site/Heading";
import { Icon } from "@/components/site/Icon";
import { TrackedLink } from "@/components/site/TrackedLink";
import { styleDirections, system, type Design } from "@/lib/content";

/* ── What gets tailored ─────────────────────────────────────────────── */

const bar = "block rounded-full bg-[var(--color-foreground)]/15";

/**
 * One small drawing per line of `system.included.items`, in the same order:
 * colours, fonts, images and layout, section sizes. A fifth line would appear
 * with its words and no drawing.
 */
const specimens: ReactNode[] = [
  <div key="palette" className="flex h-full items-end gap-1.5">
    {styleDirections.designs.map((design, i) => (
      <span
        key={design.name}
        className="flex-1 rounded-lg"
        style={{ background: design.swatch, height: `${56 + ((i * 2) % 5) * 11}%` }}
      />
    ))}
  </div>,
  <div key="fonts" className="flex h-full items-center justify-between gap-1 sm:gap-3">
    <span className="font-serif text-[2.1rem] font-semibold sm:text-[3.9rem] lg:text-[3.3rem] xl:text-[3.9rem] leading-none tracking-tight text-[var(--color-foreground)]">
      Aa
    </span>
    <span className="font-serif text-[2.1rem] italic sm:text-[3.9rem] lg:text-[3.3rem] xl:text-[3.9rem] leading-none text-[var(--color-accent)]">
      Aa
    </span>
    <span className="font-sans text-[1.75rem] font-medium sm:text-[3.1rem] lg:text-[2.6rem] xl:text-[3.1rem] leading-none tracking-tight text-[var(--color-foreground)]">
      Aa
    </span>
  </div>,
  <div key="layout" className="grid h-full grid-cols-[1.1fr_1fr] gap-3">
    <span className="rounded-t-full rounded-b-lg bg-[var(--color-accent)]" />
    <span className="flex flex-col justify-center gap-2">
      <span className="block h-2.5 w-11/12 rounded-full bg-[var(--color-foreground)]/70" />
      <span className="block h-2.5 w-2/3 rounded-full bg-[var(--color-foreground)]/70" />
      <span className={`${bar} mt-1.5 h-1.5 w-full`} />
      <span className={`${bar} h-1.5 w-4/5`} />
    </span>
  </div>,
  <div key="sections" className="flex h-full flex-col gap-2">
    <span className="flex-[2.4] rounded-lg bg-[var(--color-navy)]" />
    <span className="flex flex-[1.3] gap-2">
      <span className="flex-1 rounded-lg bg-[var(--color-accent-soft)]" />
      <span className="flex-[1.7] rounded-lg bg-[var(--color-accent-soft)]" />
    </span>
    <span className="flex-1 rounded-lg bg-[var(--color-accent)]" />
  </div>,
];

export function System() {
  return (
    <section className="py-20 md:py-36">
      <Container>
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-2 lg:items-end">
          <SectionHeading
            eyebrow={system.eyebrow}
            heading={system.heading}
            accent="real website,"
          />
          <Reveal delay={0.12}>
            <p className="lede max-w-xl">{system.intro}</p>
          </Reveal>
        </div>

        <Reveal className="mt-14 md:mt-20">
          <h3 className="display-4">{system.included.title}</h3>
        </Reveal>
        <ul className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {system.included.items.map((item, i) => (
            <li key={item}>
              <Reveal delay={0.07 * i} className="h-full">
                <div className="flex h-full flex-col rounded-[1.35rem] bg-[var(--color-surface)] p-4 sm:p-6">
                  {specimens[i] ? (
                    <div aria-hidden className="h-24 sm:h-32">
                      {specimens[i]}
                    </div>
                  ) : null}
                  <p className="mt-4 text-[0.9375rem] font-semibold leading-snug sm:mt-6 sm:text-base text-[var(--color-foreground)]">
                    {item}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-16">
          <Reveal>
            <h3 className="display-4 max-w-md">{system.excluded.title}</h3>
            <ul className="mt-4 space-y-2">
              {system.excluded.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-base leading-relaxed text-[var(--color-ink-soft)]"
                >
                  <Icon name="minus" className="mt-[3px] h-5 w-5" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="border-l-2 border-[var(--color-accent)] pl-6 text-lg leading-relaxed text-[var(--color-foreground)]">
              {system.note}
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

/* ── The shelf ──────────────────────────────────────────────────────── */

/**
 * Large cards first, then smaller ones, with no gap in the last row however
 * many websites are on the shelf: rows of three, and the leftovers (two, or
 * four as two pairs) go on top at half width. A single leftover takes the
 * whole row.
 */
function spanFor(index: number, total: number): 2 | 3 | 6 {
  const wide = total % 3 === 1 && total > 1 ? 4 : total % 3;
  if (index >= wide) return 2;
  return wide === 1 ? 6 : 3;
}

const spanClass = {
  2: "lg:col-span-2",
  3: "lg:col-span-3",
  6: "lg:col-span-6",
} as const;

const spanSizes = {
  2: "(max-width: 640px) 80vw, (max-width: 1024px) 42vw, 340px",
  3: "(max-width: 640px) 80vw, (max-width: 1024px) 42vw, 520px",
  6: "(max-width: 1280px) 85vw, 1080px",
} as const;

/**
 * One website. Pointing at it scrolls through the real home page inside the
 * frame and paints the wall behind it in the site's own colour.
 */
function Specimen({ design, span }: { design: Design; span: 2 | 3 | 6 }) {
  const still = design.full?.page ?? design.shot;

  const body = (
    <>
      <div className="specimen-mat relative overflow-hidden rounded-[1.35rem] px-6 pb-12 pt-8 sm:px-8 sm:pb-14 sm:pt-10">
        {still ? (
          <BrowserFrame>
            <div className="page-frame relative aspect-[3/2] overflow-hidden">
              {design.full ? (
                <Image
                  src={design.full.page}
                  alt={`The ${design.name} website, shown on a desktop screen`}
                  width={1200}
                  height={4333}
                  sizes={spanSizes[span]}
                  className="page-scroll absolute inset-x-0 top-0 h-auto w-full max-w-none"
                />
              ) : (
                <Image
                  src={still}
                  alt={`The ${design.name} website, shown on a desktop screen`}
                  fill
                  sizes={spanSizes[span]}
                  className="object-cover object-top"
                />
              )}
            </div>
          </BrowserFrame>
        ) : (
          <span
            aria-hidden
            className="block aspect-[3/2] rounded-xl"
            style={{ background: design.swatch }}
          />
        )}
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

      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2 px-1 pt-5">
        <div>
          <h3 className="display-3">{design.name}</h3>
          <p className="mt-1 text-base text-[var(--color-ink-soft)]">
            {design.vibe}
          </p>
        </div>
        {design.href ? (
          <span className="inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold text-[var(--color-accent-strong)]">
            View live demo
            <Icon
              name="out"
              className="h-[1.1rem] w-[1.1rem] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </span>
        ) : (
          <span className="text-[0.9375rem] font-medium text-[var(--color-ink-soft)]">
            In progress
          </span>
        )}
      </div>
    </>
  );

  const style = { "--swatch": design.swatch } as CSSProperties;

  return design.href ? (
    <a
      href={design.href}
      target="_blank"
      rel="noopener noreferrer"
      className="specimen group block rounded-[1.35rem]"
      style={style}
    >
      {body}
    </a>
  ) : (
    <div style={style}>{body}</div>
  );
}

export function Shop({ bare = false }: { bare?: boolean }) {
  const { designs } = styleDirections;

  return (
    <section id="shop" className="rule border-t py-20 md:py-36">
      <Container>
        <div className={bare ? "max-w-3xl" : "grid gap-x-16 gap-y-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end"}>
          {bare ? null : (
          <SectionHeading
            eyebrow={styleDirections.eyebrow}
            heading={`${styleDirections.headingCount}${styleDirections.headingRest}`}
            accent={styleDirections.headingCount}
          />
          )}
          <div>
            <Reveal delay={0.12}>
              <p className="text-base leading-relaxed text-[var(--color-ink-soft)] md:text-[1.0625rem]">
                {styleDirections.intro}
              </p>
            </Reveal>
            <Reveal delay={0.16}>
              <a
                href="/pricing"
                className="mt-4 inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-[var(--color-accent-strong)] hover:text-[var(--color-accent)]"
              >
                {styleDirections.scopeLinkLabel}
                <Icon name="right" className="h-4 w-4" />
              </a>
            </Reveal>
          </div>
        </div>

        <ul className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 md:mt-20 lg:grid-cols-6 lg:gap-x-7 lg:gap-y-16">
          {designs.map((design, i) => {
            const span = spanFor(i, designs.length);
            return (
              <li key={design.name} className={spanClass[span]}>
                <Reveal delay={0.06 * (i % 3)}>
                  <Specimen design={design} span={span} />
                </Reveal>
              </li>
            );
          })}
        </ul>

        <Reveal delay={0.1}>
          <p className="mt-14 text-base text-[var(--color-ink-soft)]">
            {styleDirections.note}
          </p>
        </Reveal>

        {/* The decision point. Someone who has just scrolled the shelf has
            done the choosing, so this is the moment to invite them into the
            intake rather than the hero. Before this, /get-started — which
            converts at 24% against the homepage's 1.4% — was reachable
            from one footer link and nothing else. */}
        <Reveal delay={0.14}>
          <div className="mt-8 grid gap-7 rounded-[1.35rem] bg-[var(--color-accent-soft)] p-7 md:grid-cols-[1fr_auto] md:items-center md:gap-12 md:p-11">
            <div>
              <p className="display-3">Seen one you like?</p>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--color-foreground)]">
                Tell me which, and what your practice does. Five minutes, and
                it replaces the discovery call.
              </p>
              <p className="mt-2 max-w-2xl text-base leading-relaxed text-[var(--color-ink-soft)]">
                {styleDirections.scratchNote}
              </p>
            </div>
            <TrackedLink
              href="/get-started"
              event="shop_intake_click"
              className="btn btn-primary px-7 py-4"
            >
              Start the Getting Started form
            </TrackedLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
