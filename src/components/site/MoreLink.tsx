import Link from "next/link";

import { Icon } from "@/components/site/Icon";

/** The quiet "read more" under or beside a section heading. */
export function MoreLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-semibold text-[var(--color-accent-strong)] hover:text-[var(--color-accent)] ${className}`}
    >
      {children}
      <Icon
        name="right"
        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
      />
    </Link>
  );
}
