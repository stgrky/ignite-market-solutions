"use client";

import { useState } from "react";

import { supervisees } from "@/lib/content";

type Plan = (typeof supervisees.plans)["yearly" | "monthly"];
type Card = Plan["cards"][number] & {
  sub?: string;
  was?: string;
  unit?: string;
  extra?: string;
  under?: string;
};

/**
 * Yearly / monthly switch for the supervisee prices.
 *
 * Yearly is the default because it is the cheaper of the two. Defaulting to
 * monthly would make the headline number look smaller, which is the trick this
 * page spends the rest of its length arguing against.
 *
 * Both routes render the same two cards, so switching swaps numbers rather
 * than reflowing the section. The alternative, stacking both, is what this
 * replaced: it put four sentences of payment-plan explanation directly under
 * the price the page exists to show.
 */
export function PriceToggle() {
  const [planId, setPlanId] = useState<"yearly" | "monthly">("yearly");
  const plan: Plan = supervisees.plans[planId];
  const options = [supervisees.plans.yearly, supervisees.plans.monthly];

  return (
    <div>
      <div
        role="group"
        aria-label="Payment schedule"
        className="inline-flex rounded-full bg-white/10 p-1"
      >
        {options.map((option) => {
          const selected = option.id === planId;
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={selected}
              onClick={() => setPlanId(option.id as "yearly" | "monthly")}
              className={`min-h-11 rounded-full px-5 py-2 text-[0.9375rem] font-semibold transition-colors ${
                selected
                  ? "bg-white text-[var(--color-navy)]"
                  : "text-white/80 hover:text-white"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      <div className="mt-9 grid gap-x-10 gap-y-6 sm:grid-cols-2">
        {(plan.cards as Card[]).map((card) => (
          // Each card owns the line beneath it, so the comparison stays with
          // the price it compares against instead of floating under the row.
          <div key={card.label} className="flex flex-col">
            <div
              className={`flex-1 border-t pt-5 ${
                card.featured ? "border-white" : "border-white/30"
              }`}
            >
              <p
                className={`text-base font-medium ${
                  card.featured ? "text-white" : "text-white/80"
                }`}
              >
                {card.label}
              </p>
              <p className="price mt-6 text-[3.5rem] text-white xl:text-[4rem]">
                {card.amount}
                {card.unit ? (
                  <span className="ml-1 text-xl font-normal tracking-normal text-white/80">
                    {card.unit}
                  </span>
                ) : null}
              </p>
              {card.extra ? (
                <p className="mt-4 font-serif text-xl font-semibold text-white">
                  {card.extra}
                </p>
              ) : null}
              {card.sub ? (
                <p className="mt-4 text-base text-white/80">{card.sub}</p>
              ) : null}
            </div>
            {/* Rendered on every card, blank where there is nothing to say.
                Without the placeholder the column carrying this line gives up
                the height to it and that card ends shorter than its neighbor. */}
            <p className="mt-2 text-base text-white/80" aria-hidden={!card.under}>
              {card.under ? (
                <>
                  <span className="line-through">{card.under.split(" ")[0]}</span>{" "}
                  {card.under.split(" ").slice(1).join(" ")}
                </>
              ) : (
                <>&nbsp;</>
              )}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-6 border-t border-white/20 pt-5 text-base leading-relaxed text-white/80">
        {plan.note}
      </p>
    </div>
  );
}
