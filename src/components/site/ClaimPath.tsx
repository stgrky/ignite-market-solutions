"use client";

import { sendGAEvent } from "@next/third-parties/google";
import Link from "next/link";

import { Icon } from "@/components/site/Icon";
import { claimPath } from "@/lib/content";

/**
 * The claim path under the hero.
 *
 * Replaces the two buttons that used to sit here. Two buttons offered a
 * choice; this offers a route, which is what someone arriving cold from an
 * ad needs — the first paid traffic averaged eight seconds on this page.
 *
 * Two numbered steps, and the second holds two alternatives rather than
 * being split into a third step. Choosing a site genuinely precedes getting
 * in touch; booking and texting are the same move through different doors,
 * and numbering them in sequence would claim an order that does not exist.
 *
 * Step 1 is the only filled button — three equal buttons is three primary
 * actions, which is none. Every link fires its own event, because the point
 * of a path is that the drop-off tells you which ask is too big.
 */

/** An `sms:` URL is not a route, so next/link has nothing to do with it. */
function StepLink({
  href,
  event,
  className,
  children,
}: {
  href: string;
  event: string;
  className: string;
  children: React.ReactNode;
}) {
  const track = () => sendGAEvent("event", event);
  if (href.startsWith("sms:")) {
    return (
      <a href={href} onClick={track} className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} onClick={track} className={className}>
      {children}
    </Link>
  );
}

function StepNumber({ n, dark }: { n: string; dark?: boolean }) {
  return (
    <span
      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-serif text-lg font-semibold ${
        dark
          ? "bg-white text-[var(--color-accent-strong)]"
          : "bg-[var(--color-accent-soft)] text-[var(--color-accent-strong)]"
      }`}
    >
      {n}
    </span>
  );
}

export function ClaimPath() {
  const { lead, step1, step2 } = claimPath;

  return (
    <div className="max-w-xl">
      <p className="eyebrow">{lead}</p>

      <div className="mt-3.5 overflow-hidden rounded-[1.35rem] border border-[var(--color-foreground)]/15 bg-[var(--color-surface)]">
        <StepLink
          href={step1.href}
          event={step1.event}
          className="group m-1.5 flex items-center gap-3 rounded-2xl bg-[var(--color-accent)] px-3.5 py-3.5 sm:gap-4 text-white transition-colors duration-300 hover:bg-[var(--color-accent-strong)] sm:px-5"
        >
          <StepNumber n={step1.n} dark />
          <span className="flex flex-col text-left leading-snug">
            <span className="font-semibold sm:text-[1.0625rem]">{step1.label}</span>
            <span className="text-sm text-white/90">{step1.hint}</span>
          </span>
          <Icon
            name="right"
            className="ml-auto h-6 w-6 transition-transform duration-300 group-hover:translate-x-1"
          />
        </StepLink>

        <div className="px-5 pb-1.5 pt-3.5 sm:px-6">
          <div className="flex items-center gap-4">
            <StepNumber n={step2.n} />
            <span className="text-[1.0625rem] font-semibold text-[var(--color-foreground)]">
              {step2.label}
            </span>
          </div>
        </div>

        {/* Alternatives, not a sequence: the "or" is what says so. */}
        <div className="grid px-1.5 pb-1.5 sm:grid-cols-[1fr_1.5fr_0.9fr]">
          {step2.options.map((option, i) => (
            <StepLink
              key={option.label}
              href={option.href}
              event={option.event}
              className="group flex min-h-12 flex-wrap items-baseline justify-between gap-x-3 rounded-2xl px-4 py-2.5 transition-colors duration-300 hover:bg-[var(--color-accent-soft)] sm:flex-col sm:justify-start sm:px-[1.1rem]"
            >
              <span className="text-[0.9375rem] font-semibold leading-snug text-[var(--color-accent-strong)]">
                {i > 0 ? (
                  <span className="font-normal text-[var(--color-ink-soft)]">
                    or{" "}
                  </span>
                ) : null}
                <span className="underline decoration-[var(--color-accent)]/35 underline-offset-4 group-hover:decoration-[var(--color-accent)]">
                  {option.label}
                </span>
              </span>
              <span className="text-[0.8125rem] leading-snug text-[var(--color-ink-soft)] sm:mt-1">
                {option.hint}
              </span>
            </StepLink>
          ))}
        </div>
      </div>
    </div>
  );
}
