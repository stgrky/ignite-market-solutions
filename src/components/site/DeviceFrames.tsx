import type { ReactNode } from "react";

/**
 * A desktop browser window around whatever is passed in. Both frames are
 * isolated so layers inside one can never paint over the other.
 */
export function BrowserFrame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`isolate overflow-hidden rounded-xl bg-[var(--color-surface)] shadow-[0_30px_70px_-28px_rgb(15_31_61/0.55)] ${className}`}
    >
      <div
        aria-hidden
        className="flex h-6 items-center gap-1.5 border-b border-[var(--color-subtle)] bg-[var(--color-surface)] px-3"
      >
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="h-1.5 w-1.5 rounded-full bg-[var(--color-foreground)]/20"
          />
        ))}
      </div>
      {children}
    </div>
  );
}

/** A phone around whatever is passed in. */
export function PhoneFrame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`isolate overflow-hidden rounded-[1.35rem] border-[5px] border-[var(--color-navy)] bg-[var(--color-navy)] shadow-[0_26px_50px_-18px_rgb(15_31_61/0.7)] ${className}`}
    >
      <div className="relative aspect-[640/1385] overflow-hidden rounded-[1rem]">
        {children}
      </div>
    </div>
  );
}
