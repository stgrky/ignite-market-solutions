"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/**
 * A tall picture of a real page that scrolls inside its frame, so a design can
 * be seen from top to bottom without opening it. The parent needs `.page-frame`
 * and a `.specimen` somewhere above it.
 *
 * With a mouse it scrolls while pointed at (see `.page-scroll` in globals.css).
 * A touch screen has nothing to point with, so there it scrolls while it is in
 * the middle of the screen. With reduced motion it stays still.
 *
 * Give it a `poster`, a short picture of the top of the same page, and the tall
 * one is only downloaded when it is about to scroll. The poster must be the
 * same page at the same width, or the picture jumps when one replaces the other.
 */
export function PageScroll({
  src,
  alt,
  width,
  height,
  sizes,
  priority,
  poster,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  priority?: boolean;
  poster?: { src: string; height: number };
}) {
  const ref = useRef<HTMLImageElement>(null);
  const [inView, setInView] = useState(false);
  const [wanted, setWanted] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const hasPoster = Boolean(poster);

  useEffect(() => {
    const frame = ref.current?.closest(".page-frame");
    if (!frame) return;
    // Nothing scrolls with reduced motion, so the tall picture is never needed.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const want = () => setWanted(true);
    const specimen = frame.closest(".specimen");
    if (hasPoster) {
      // The pointer can already be resting here before this runs.
      if (specimen?.matches(":hover, :focus-visible")) want();
      specimen?.addEventListener("pointerenter", want);
      specimen?.addEventListener("focus", want);
    }

    let io: IntersectionObserver | undefined;
    if (
      typeof IntersectionObserver !== "undefined" &&
      window.matchMedia("(hover: none)").matches
    ) {
      io = new IntersectionObserver(
        ([entry]) => {
          setInView(entry.isIntersecting);
          if (entry.isIntersecting) want();
        },
        // The frame, not the picture: the picture is several screens tall.
        { threshold: 0.85 },
      );
      io.observe(frame);
    }

    return () => {
      specimen?.removeEventListener("pointerenter", want);
      specimen?.removeEventListener("focus", want);
      io?.disconnect();
    };
  }, [hasPoster]);

  const className = "absolute inset-x-0 top-0 h-auto w-full max-w-none";

  return (
    <>
      {poster ? (
        <Image
          ref={ref}
          src={poster.src}
          alt={alt}
          width={width}
          height={poster.height}
          sizes={sizes}
          priority={priority}
          className={className}
        />
      ) : null}
      {!poster || wanted ? (
        <Image
          ref={poster ? undefined : ref}
          src={src}
          alt={poster ? "" : alt}
          width={width}
          height={height}
          sizes={sizes}
          priority={poster ? undefined : priority}
          loading={poster ? "eager" : undefined}
          onLoad={poster ? () => setLoaded(true) : undefined}
          // Held at the top and out of sight until it has arrived, so the
          // scroll starts from the beginning rather than partway down.
          data-waiting={poster && !loaded ? "" : undefined}
          data-in-view={inView ? "" : undefined}
          className={`page-scroll ${className}`}
        />
      ) : null}
    </>
  );
}
