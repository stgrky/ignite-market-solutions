"use client";

import dynamic from "next/dynamic";

/**
 * Decoration that loads after the page is interactive.
 *
 * The scroll-progress hairline animates continuously and carries no
 * information, so it should not compete with a visitor's first click. (The
 * drifting backdrop and the ribbon used to be here too: the first is gone and
 * the second is now plain CSS.)
 *
 * This lives in a client component because `next/dynamic` with `ssr: false`
 * isn't allowed from a Server Component, and the layout is one.
 */
export const DeferredScrollProgress = dynamic(
  () => import("./ScrollProgress").then((m) => m.ScrollProgress),
  { ssr: false },
);
