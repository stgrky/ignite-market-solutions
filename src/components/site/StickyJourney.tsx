"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import { Accented } from "./Heading";
import { Icon } from "./Icon";

/**
 * The sticky-column-and-panels layout, extracted so more than one section can
 * use it.
 *
 * This is the shape the process section uses, and the thing people respond to
 * in it: a title and a list of where you are that stay put on the left, while
 * the panels pass on the right and the list keeps up. It suits any section
 * whose parts are genuinely a sequence, and it suits nothing else. Applied to
 * unordered content it invents an order that isn't there, which is worse than
 * a plain stack.
 *
 * Scroll-driven, not scroll-jacked. There is no wheel or touch handler here.
 * What responds to scrolling is which step is marked current and a progress
 * line that fills, both from one IntersectionObserver shared by every panel.
 *
 * Deliberately no animation library. The reveal is a CSS transition keyed off
 * a class the observer sets. A JS animation runtime per panel is what made
 * this page slow enough to need fixing in the first place, and a section like
 * this is many panels long.
 *
 * With JavaScript off every panel is visible and the list is complete: the
 * hidden state lives behind `.journey-ready`, which only exists once this has
 * mounted.
 */

export type JourneyStep = {
  /** Short label for the sticky list. Not necessarily the panel's own heading. */
  label: string;
  content: ReactNode;
};

type Props = {
  /** Left out on a page whose h1 already says what this is. */
  heading?: string;
  /** A phrase from the heading to set in blue. */
  accent?: string;
  intro?: string;
  steps: JourneyStep[];
  /** Panels are wider than the rail; "narrow" gives them most of the width. */
  ratio?: "rail" | "narrow" | "cards";
};

export function StickyJourney({
  heading,
  accent,
  intro,
  steps,
  ratio = "rail",
}: Props) {
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    // Marked on the node rather than through state: this only switches on the
    // hidden-until-revealed CSS, and nothing in the render depends on it, so a
    // re-render would be wasted work.
    sectionRef.current?.classList.add("journey-ready");

    const panels = panelRefs.current.filter(Boolean) as HTMLLIElement[];
    if (panels.length === 0) return;

    // Which panels are currently in the band. Kept as a set rather than a
    // single index because during a transition two panels touch it at once,
    // and entries arrive in no particular order.
    const inBand = new Set<number>();

    // One observer for every panel. The middle band of the viewport is what
    // counts as "current", which is why the margins are asymmetric.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const index = panels.indexOf(entry.target as HTMLLIElement);
          if (index === -1) continue;
          if (entry.isIntersecting) {
            // The reveal is one-way on purpose. Only the current marker
            // follows the scroll back up; panels do not un-reveal.
            entry.target.classList.add("journey-shown");
            inBand.add(index);
          } else {
            inBand.delete(index);
          }
        }
        // Topmost panel in the band, so scrolling back up moves the marker
        // back up with it. This used to keep whichever step was furthest
        // reached, which left the last one marked current forever.
        if (inBand.size > 0) setActive(Math.min(...inBand));
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: 0.01 },
    );

    panels.forEach((panel) => observer.observe(panel));
    return () => observer.disconnect();
  }, []);

  const progress = ((active + 1) / steps.length) * 100;
  // "cards" gives the panel the most room of the three. Three priced cards
  // side by side need roughly 320px each to stay readable; at the "narrow"
  // split they came out at 257px, which wrapped the blurbs to three words a
  // line and pushed "$330+" to within 10px of the card edge.
  const columns =
    ratio === "cards"
      ? "lg:grid-cols-[minmax(0,0.38fr)_minmax(0,1.45fr)]"
      : ratio === "narrow"
        ? "lg:grid-cols-[minmax(0,0.5fr)_minmax(0,1.15fr)]"
        : "lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]";

  return (
    <div ref={sectionRef}>
      <div className={`grid gap-12 ${columns} lg:gap-16`}>
        {/* Left: sticky title, progress, step list */}
        <div className={`lg:sticky lg:top-32 lg:self-start ${heading ? "" : "hidden lg:block"}`}>
          {heading ? (
            <>
              <h2 className={ratio === "narrow" || ratio === "cards" ? "display-2 lg:text-[2.9rem]" : "display-2"}>
                <Accented text={heading} phrase={accent} />
              </h2>
              {intro ? (
                <p className="mt-6 max-w-md text-[1.0625rem] leading-relaxed text-[var(--color-ink-soft)]">
                  {intro}
                </p>
              ) : null}
            </>
          ) : null}

          <div className={`hidden lg:block ${heading ? "mt-10" : ""}`}>
            <div className="flex gap-5">
              <div
                className="relative w-0.5 shrink-0 overflow-hidden rounded-full bg-[var(--color-foreground)]/12"
                aria-hidden
              >
                <div
                  className="absolute inset-x-0 top-0 rounded-full transition-[height] duration-500 ease-out"
                  style={{ height: `${progress}%`, background: "var(--ignite-gradient)" }}
                />
              </div>
              <ol className="space-y-3 text-[0.9375rem]">
                {steps.map((step, i) => (
                  <li
                    key={step.label}
                    className={`flex items-center gap-2.5 transition-colors duration-300 ${
                      i === active
                        ? "font-semibold text-[var(--color-foreground)]"
                        : "text-[var(--color-ink-soft)]"
                    }`}
                  >
                    <span className="flex h-4 w-4 shrink-0 items-center justify-center text-[var(--color-accent)]">
                      {i === active ? (
                        <Icon name="right" className="h-4 w-4" />
                      ) : i < active ? (
                        <Icon name="check" className="h-4 w-4" />
                      ) : (
                        <span
                          aria-hidden
                          className="h-1 w-1 rounded-full bg-current"
                        />
                      )}
                    </span>
                    {step.label}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        {/* Right: the panels */}
        <ol className="journey-panels relative space-y-6 border-l border-[var(--color-foreground)]/15 pl-6 lg:space-y-10 lg:border-0 lg:pl-0">
          {steps.map((step, i) => (
            <li
              key={step.label}
              ref={(el) => {
                panelRefs.current[i] = el;
              }}
              className="journey-panel relative"
            >
              {/* Timeline dot, small screens only */}
              <span
                aria-hidden
                className="absolute -left-[31px] top-7 h-2.5 w-2.5 rounded-full bg-[var(--color-accent)] lg:hidden"
              />
              {/* Wrapped so the content is an only child. Passed as a sibling
                  of the dot, elements handed over by a server component are
                  treated as an unkeyed list and React warns about it. */}
              <div>{step.content}</div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
