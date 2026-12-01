/**
 * The site's one icon set: 24-unit grid, round caps, a single stroke weight.
 *
 * Replaces the text glyphs (ticks, crosses, arrows, a lightning bolt) that
 * used to stand in for icons. Glyphs are drawn by whatever font the visitor
 * has, and some devices swap them for emoji.
 *
 * Always decorative. The words beside an icon carry the meaning, so a button
 * that shows only an icon needs its own aria-label.
 */
const paths = {
  check: "M5 12.5l4.5 4.5L19 7.5",
  x: "M6 6l12 12M18 6L6 18",
  minus: "M6 12h12",
  plus: "M12 5v14M5 12h14",
  right: "M4 12h15M13 6l6 6-6 6",
  up: "M12 20V5M6 11l6-6 6 6",
  out: "M7 17L17 7M8.5 7H17v8.5",
  menu: "M4 8h16M4 16h16",
  pause: "M9 6v12M15 6v12",
  play: "M8 5.5v13l10-6.5z",
} as const;

export type IconName = keyof typeof paths;

export function Icon({
  name,
  className = "h-5 w-5",
  strokeWidth = 1.75,
}: {
  name: IconName;
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon icon-${name} shrink-0 ${className}`}
    >
      <path d={paths[name]} />
    </svg>
  );
}

/** A ticked list. Used wherever the site lists what is included. */
export function CheckList({
  items,
  className = "",
  tone = "light",
}: {
  items: readonly string[];
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <ul className={className}>
      {items.map((item) => (
        <li
          key={item}
          className={`flex items-start gap-3 text-base leading-relaxed ${
            tone === "dark" ? "text-white/85" : "text-[var(--color-foreground)]"
          }`}
        >
          <Icon
            name="check"
            className={`mt-[3px] h-5 w-5 ${
              tone === "dark" ? "text-[#8ec5ff]" : "text-[var(--color-accent)]"
            }`}
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
