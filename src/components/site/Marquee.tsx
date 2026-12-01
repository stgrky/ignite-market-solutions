/**
 * Slow ribbon of practice types. Two identical halves slide as one, so the
 * loop has no seam; the second half is hidden from screen readers.
 *
 * Plain CSS and rendered with the page. It used to arrive after the page had
 * loaded, which pushed everything below it down by its own height.
 */
export function Marquee({ items }: { items: string[] }) {
  const half = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {/* Doubled so one half is always wider than the widest screen. */}
      {[...items, ...items].map((item, i) => (
        <li
          key={i}
          aria-hidden={i >= items.length || undefined}
          className="flex items-center whitespace-nowrap font-serif text-2xl italic text-[var(--color-foreground)] md:text-[2rem]"
        >
          {item}
          <span
            aria-hidden
            className="mx-7 h-px w-8 bg-[var(--color-accent)] md:mx-9 md:w-12"
          />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="ribbon-wrap relative overflow-hidden py-8 md:py-11 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <div className="ribbon flex w-max">
        {half(false)}
        {half(true)}
      </div>
    </div>
  );
}
