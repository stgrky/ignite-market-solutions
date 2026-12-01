import type { CSSProperties } from "react";

import { Container } from "@/components/Container";
import { Reveal } from "@/components/motion/Reveal";
import { WordReveal } from "@/components/motion/WordReveal";
import { ClaimPath } from "@/components/site/ClaimPath";
import { Accented } from "@/components/site/Heading";
import { Icon } from "@/components/site/Icon";
import { SiteStage } from "@/components/site/SiteStage";
import { hero, manifesto, problems, styleDirections } from "@/lib/content";

/** Headline and route on the left, the websites themselves on the right. */
export function Hero() {
  const leadWords = hero.headlineLead.split(" ").length;

  return (
    <section id="top" className="overflow-hidden">
      <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        {/* Left edge lines up with every other section; the stage runs out to
            the edge of the screen. */}
        <div className="flex items-center px-6 pb-12 pt-10 sm:px-8 md:pt-14 lg:pb-6 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-10 lg:pt-6 xl:pr-14">
          <div className="w-full">
            <p className="eyebrow">{hero.eyebrow}</p>

            <h1 className="display-1 mt-4">
              <WordReveal text={hero.headlineLead} />{" "}
              <em className="text-[var(--color-accent)]">
                <WordReveal text={hero.headlineAccent1} from={leadWords} />
              </em>{" "}
              <WordReveal text={hero.headlineMid} from={leadWords + 1} />{" "}
              <WordReveal
                text={hero.headlineAccent2}
                from={leadWords + 1 + hero.headlineMid.split(" ").length}
              />
            </h1>

            <p className="lede mt-5 max-w-xl xl:text-[1.125rem]">{hero.subhead}</p>

            <div className="mt-6">
              <ClaimPath />
            </div>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[var(--color-ink-soft)]">
              {hero.trustLine}
            </p>
          </div>
        </div>

        <div className="px-3 sm:px-5 lg:pb-3 lg:pl-0 lg:pr-3">
          <SiteStage designs={styleDirections.designs} />
        </div>
      </div>
    </section>
  );
}

/** Four complaints, set large enough to be read as someone's own words. */
export function Problems() {
  return (
    <section className="pb-20 pt-12 md:pb-36 md:pt-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Reveal>
              <h2 className="display-2">
                <Accented text={problems.heading} phrase="familiar?" />
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="lede mt-6 max-w-md">{problems.intro}</p>
            </Reveal>
          </div>

          <div>
            <ul className="rule border-t">
              {problems.items.map((item) => (
                <li key={item} className="rule border-b">
                  <Reveal className="flex gap-5 py-7 md:gap-7 md:py-9">
                    <Icon
                      name="x"
                      className="mt-1 h-6 w-6 text-[var(--color-accent)] md:mt-1.5"
                    />
                    <p className="font-serif text-xl leading-snug tracking-[-0.01em] text-[var(--color-foreground)] [text-wrap:pretty] md:text-[1.7rem] md:leading-[1.3]">
                      {item}
                    </p>
                  </Reveal>
                </li>
              ))}
            </ul>
            <Reveal delay={0.1}>
              <p className="display-3 mt-10 md:mt-14">{problems.closer}</p>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** One sentence, given a whole screen. The words darken in as it passes. */
export function Manifesto() {
  return (
    <section className="px-3 sm:px-5 lg:px-3">
      <div className="rounded-[1.75rem] bg-[var(--color-navy)] py-28 md:py-44 lg:rounded-[2.25rem]">
        <Container>
          <p className="ink-line display-1 max-w-5xl text-white">
            {manifesto.line.split(" ").map((word, i) => (
              <span
                key={`${word}-${i}`}
                className="ink-word"
                style={{ "--i": i } as CSSProperties}
              >
                {word}{" "}
              </span>
            ))}
          </p>
          <Reveal>
            <p className="mt-10 max-w-xl text-lg leading-relaxed text-white/80 md:ml-auto md:mt-16 md:text-xl">
              {manifesto.sub}
            </p>
          </Reveal>
        </Container>
      </div>
    </section>
  );
}
