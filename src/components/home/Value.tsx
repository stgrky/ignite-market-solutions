import type { ReactNode } from "react";

import { Container } from "@/components/Container";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/site/Heading";
import { value } from "@/lib/content";

const line = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const svg = {
  "aria-hidden": true,
  viewBox: "0 0 200 120",
  className: "h-full w-auto max-w-full",
} as const;

/**
 * One line drawing per card, in the order of `value.cards`. Decorative: every
 * card says the same thing in words, and a card without a drawing still works.
 */
const drawings: ReactNode[] = [
  // Designed around your practice: one page, three different arrangements.
  <svg key="designed" {...svg} viewBox="0 0 300 120">
    <g {...line}>
      <rect x="2" y="12" width="84" height="96" rx="9" />
      <path d="M16 84V50a16 16 0 0 1 32 0v34zM58 42h16M58 54h16M58 66h10" />
      <rect x="108" y="12" width="84" height="96" rx="9" />
      <circle cx="150" cy="48" r="19" />
      <path d="M130 82h40M138 93h24" />
      <rect x="214" y="12" width="84" height="96" rx="9" />
      <rect x="226" y="25" width="60" height="30" rx="5" />
      <path d="M226 70h26M226 82h26M262 70h24M262 82h24" />
    </g>
  </svg>,
  // Calm by design: still water.
  <svg key="calm" {...svg}>
    <g {...line}>
      <ellipse cx="100" cy="72" rx="96" ry="42" opacity="0.3" />
      <ellipse cx="100" cy="72" rx="68" ry="29" opacity="0.5" />
      <ellipse cx="100" cy="72" rx="40" ry="16" opacity="0.75" />
      <ellipse cx="100" cy="72" rx="14" ry="5" />
      <path d="M100 8v30" />
    </g>
  </svg>,
  // You own it: the key.
  <svg key="own" {...svg}>
    <g {...line}>
      <circle cx="52" cy="60" r="34" />
      <circle cx="40" cy="60" r="8" />
      <path d="M86 60h108v24M168 60v18M144 60v12" />
    </g>
  </svg>,
  // Edit it yourself: a line of text with the cursor in it.
  <svg key="edit" {...svg} viewBox="0 0 300 120">
    <g {...line}>
      <rect x="2" y="12" width="296" height="96" rx="11" />
      <path d="M2 40h296" />
      <path d="M18 26h22M52 26h14" />
      <path d="M22 62h132M22 86h84" opacity="0.45" />
      <path d="M170 52v21M164 52h12M164 73h12" strokeWidth="2.5" />
      <rect x="226" y="77" width="54" height="19" rx="9.5" />
      <path d="M245 86.5l5 4.5 9-9" />
    </g>
  </svg>,
  // Fast and found on Google: a search box and a page arriving.
  <svg key="found" {...svg} viewBox="0 0 300 120">
    <g {...line}>
      <rect x="2" y="12" width="296" height="38" rx="19" />
      <circle cx="26" cy="30" r="7" />
      <path d="M31 35l6 6M52 31h104" />
      <path d="M22 72h126M22 88h210M22 104h168" opacity="0.6" />
      <path d="M276 72h-34M286 88h-24" />
    </g>
  </svg>,
  // A real human: two sides of one conversation.
  <svg key="human" {...svg}>
    <g {...line}>
      <path d="M14 10h104a12 12 0 0 1 12 12v28a12 12 0 0 1-12 12H40L20 78V62h-6A12 12 0 0 1 2 50V22a12 12 0 0 1 12-12z" />
      <path d="M22 29h78M22 43h48" opacity="0.6" />
      <path d="M150 42h36a12 12 0 0 1 12 12v28a12 12 0 0 1-12 12h-4v16l-20-16h-52a12 12 0 0 1-12-12v-2" />
      <path d="M128 76h48" opacity="0.6" />
    </g>
  </svg>,
];

const wide = [true, false, false, true, true, false];

export function Value() {
  return (
    <section
      id="value"
      className="bg-[var(--color-accent-soft)] py-20 md:py-36"
    >
      <Container>
        <SectionHeading
          heading={value.heading}
          accent="earns its place"
          intro={value.intro}
          className="max-w-4xl"
        />

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 md:mt-20 lg:grid-cols-3">
          {value.cards.map((card, i) => {
            // One deep panel, so the group has a centre instead of six equals.
            const deep = i === 3;
            return (
              <li
                key={card.title}
                className={wide[i] ? "lg:col-span-2" : undefined}
              >
                <Reveal delay={0.06 * (i % 3)} className="h-full">
                  <div
                    className={`flex h-full flex-col justify-between gap-8 md:min-h-[23rem] md:gap-10 rounded-[1.35rem] p-7 md:p-9 ${
                      deep
                        ? "bg-[var(--color-navy)]"
                        : "bg-[var(--color-surface)]"
                    }`}
                  >
                    <div
                      className={`h-20 md:h-36 ${
                        deep ? "text-[#8ec5ff]" : "text-[var(--color-accent)]"
                      }`}
                    >
                      {drawings[i]}
                    </div>
                    <div>
                      <h3 className={`display-3 ${deep ? "text-white" : ""}`}>
                        {card.title}
                      </h3>
                      <p
                        className={`mt-3 max-w-lg text-base leading-relaxed ${
                          deep
                            ? "text-white/80"
                            : "text-[var(--color-ink-soft)]"
                        }`}
                      >
                        {card.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
