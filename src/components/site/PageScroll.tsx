"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/**
 * A tall picture of a real page that scrolls inside its frame, so a design can
 * be seen from top to bottom without opening it. The parent needs `.page-frame`
 * and a `.specimen` somewhere above it.
 *
 * With a mouse it scrolls while pointed at (see `.page-scroll` in globals.css).
 * A touch screen has nothing to point with, so there it scrolls while it is in
 * the middle of the screen. With reduced motion it stays still.
 */
export function PageScroll({
  src,
  alt,
  width,
  height,
  sizes,
  priority,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  priority?: boolean;
}) {
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (!window.matchMedia("(hover: none)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => el.toggleAttribute("data-in-view", entry.isIntersecting),
      // The frame, not the picture: the picture is several screens tall.
      { threshold: 0.85 },
    );
    const frame = el.closest(".page-frame");
    if (!frame) return;
    io.observe(frame);
    return () => io.disconnect();
  }, []);

  return (
    <Image
      ref={ref}
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      priority={priority}
      className="page-scroll absolute inset-x-0 top-0 h-auto w-full max-w-none"
    />
  );
}
