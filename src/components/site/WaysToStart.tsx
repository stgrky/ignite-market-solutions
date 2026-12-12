import Link from "next/link";

import { Icon } from "@/components/site/Icon";

/**
 * The ways into a conversation, offered side by side.
 *
 * Ranked by what they cost the visitor in time rather than by what they're
 * called. Nobody weighs "intake form" against "contact form" — those are our
 * words for our things. Everybody can weigh fifteen minutes against ten
 * against one, and picks without stalling.
 *
 * Two cards, not three. Write or talk is a clean either/or; adding the intake
 * made it a three-way choice in which one option was visibly the most work,
 * and a card is an invitation to click. Clicking into a six-step form before
 * you have decided anything is how people leave.
 *
 * The intake still exists and is still linked, as a line of text under the
 * contact form and from the booking page. That is the right weight for it: a
 * ten-minute form is a qualifying tool, not a first-touch one, and the people
 * who want it are already looking for it.
 *
 * `tone` exists because this sits on both the cream page body and the dark
 * closing band, and the dark one needs its own colors rather than a tinted
 * version of the light ones.
 */

type Props = {
  heading?: string;
  intro?: string;
  tone?: "light" | "dark";
  /** Hide a card on the page that already is that thing. */
  omit?: "ask" | "book";
  /** Quieter type, for where this is the alternative rather than the ask. */
  compact?: boolean;
};

const ways = [
  {
    id: "ask",
    label: "Send me a message",
    time: "1 minute",
    body: "Your name, your email, and a sentence about what you need. I read every one myself and reply the same day.",
    href: "/contact",
  },
  {
    id: "book",
    // No duration here on purpose. On the other two it reads as "this is
    // cheap"; on a call it reads as "this will take fifteen minutes of your
    // day", which is the opposite of the nudge we want.
    label: "Book a call",
    body: "Rather talk it through? Pick a time that suits you. No pressure and no pitch.",
    href: "/book",
  },
];

/**
 * The default heading counts the cards actually rendered rather than stating
 * a number. A hardcoded count drifts: the home page's closing band shipped
 * "Three ways to start" above these two cards on 2026-12-01 and ran that way
 * until 2026-12-06. `omit` can drop one too, so the count is only knowable
 * here. Callers that pass their own heading should not put a number in it.
 */
const COUNT_WORDS = ["No", "One", "Two", "Three", "Four"];

export function WaysToStart({
  heading,
  intro = "Whichever suits you. They all reach me.",
  tone = "light",
  omit,
  compact = false,
}: Props) {
  const dark = tone === "dark";
  const items = ways.filter((w) => w.id !== omit);
  const countWord = COUNT_WORDS[items.length] ?? String(items.length);
  const resolvedHeading =
    heading ??
    `${countWord} way${items.length === 1 ? "" : "s"} to start`;

  return (
    <div className={`w-full ${dark ? "on-navy" : ""}`}>
      <h2
        className={`${compact ? "display-4" : "display-3"} ${dark ? "text-white" : ""}`}
      >
        {resolvedHeading}
      </h2>
      <p
        className={`mt-2.5 text-base leading-relaxed ${
          dark ? "text-white/75" : "text-[var(--color-ink-soft)]"
        }`}
      >
        {intro}
      </p>

      <ul className={`mt-7 grid gap-3 ${dark ? "" : "md:grid-cols-2"}`}>
        {items.map((way) => {
          const featured = way.id === "ask";
          const card = [
            "group flex h-full flex-col rounded-[1.35rem] border p-6 text-left transition-colors duration-300",
            dark
              ? featured
                ? "border-white/45 bg-white/10 hover:bg-white/15"
                : "border-white/25 hover:border-white/60 hover:bg-white/5"
              : featured
                ? "border-[var(--color-accent)] bg-[var(--color-surface)] hover:bg-[var(--color-accent-soft)]"
                : "border-[var(--color-foreground)]/15 bg-[var(--color-surface)] hover:border-[var(--color-accent)]",
          ].join(" ");

          return (
            <li key={way.id}>
              <Link href={way.href} className={card}>
                <span className="flex items-baseline justify-between gap-4">
                  <span
                    className={`display-4 ${dark ? "text-white" : ""}`}
                  >
                    {way.label}
                  </span>
                  {way.time ? (
                    <span
                      className={`whitespace-nowrap text-sm font-semibold ${
                        dark ? "text-[#8ec5ff]" : "text-[var(--color-accent-strong)]"
                      }`}
                    >
                      {way.time}
                    </span>
                  ) : null}
                </span>
                <span
                  className={`mt-2.5 flex-1 text-base leading-relaxed ${
                    dark ? "text-white/75" : "text-[var(--color-ink-soft)]"
                  }`}
                >
                  {way.body}
                </span>
                <span
                  className={`mt-5 inline-flex items-center gap-2 text-[0.9375rem] font-semibold ${
                    dark ? "text-white" : "text-[var(--color-accent-strong)]"
                  }`}
                >
                  {way.id === "book"
                    ? "See available times"
                    : way.id === "ask"
                      ? "Write to me"
                      : "Go"}
                  <Icon
                    name="right"
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
