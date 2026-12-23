"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import type { Design } from "@/lib/content";

import { BrowserFrame, PhoneFrame } from "./DeviceFrames";
import { Icon } from "./Icon";

/** Short promises above the websites. Hidden on phones, as they always were. */
const promises = ["Live in a week or two", "You own it", "Edit it yourself"];

/**
 * The hero showpiece: the websites that are actually for sale.
 *
 * The headline promises personality, so this shows it. Each website hangs in
 * a room painted its own colour, on a desktop and a phone, and choosing a
 * different one repaints the room. It replaced a stock photo with grey bars
 * over it, which was hidden on phones.
 *
 * Reads the same list as the shop, so a claimed site leaves both at once.
 *
 * It moves on by itself every six seconds. The thin bar under the current
 * name is the timer (see .stage-progress): it pauses with the button, while
 * someone is pointing at or tabbing through the stage, and off screen. With
 * reduced motion the bar never runs, so the stage only changes when asked.
 */
export function SiteStage({ designs }: { designs: Design[] }) {
  const [{ active, previous }, setShown] = useState({ active: 0, previous: -1 });
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const [inView, setInView] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) =>
      setInView(entry.isIntersecting),
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const current = designs[active];
  if (!current) return null;

  const show = (index: number) =>
    setShown((s) =>
      s.active === index ? s : { active: index, previous: s.active },
    );

  const running = playing && !held && inView;

  /** Current on top and drawn in; the one it replaces stays put beneath it. */
  const layer = (i: number) =>
    i === active
      ? `z-[2] ${previous === -1 ? "" : "stage-in"}`
      : i === previous
        ? "z-[1]"
        : "invisible z-0";

  const stage = (
    <>
      <BrowserFrame>
        <div className="relative aspect-[3/2] overflow-hidden">
          {designs.map((design, i) => {
            const src = design.full?.desktop ?? design.shot;
            return src ? (
              <Image
                key={design.name}
                src={src}
                alt={
                  i === active
                    ? `The ${design.name} website, shown on a desktop screen`
                    : ""
                }
                fill
                priority={i === 0}
                sizes="(max-width: 1024px) 92vw, 46vw"
                className={`object-cover object-top ${layer(i)}`}
              />
            ) : null;
          })}
        </div>
      </BrowserFrame>

      {current.full ? (
        <PhoneFrame className="absolute -bottom-7 -right-[3%] w-[21%] max-w-[170px] sm:-bottom-10">
          {designs.map((design, i) =>
            design.full ? (
              <Image
                key={design.name}
                src={design.full.phone}
                alt=""
                fill
                sizes="(max-width: 1024px) 21vw, 170px"
                className={`object-cover object-top ${layer(i)}`}
              />
            ) : null,
          )}
        </PhoneFrame>
      ) : null}
    </>
  );

  return (
    <div
      ref={rootRef}
      className="flex h-full min-h-[25rem] flex-col justify-between gap-16 overflow-hidden rounded-[1.75rem] p-3 pt-8 transition-colors duration-1000 sm:min-h-[34rem] sm:p-8 lg:rounded-[2.25rem] xl:p-10 xl:pt-8"
      style={{ backgroundColor: current.swatch }}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <ul className="-mb-8 hidden flex-wrap justify-center gap-2 sm:flex">
        {promises.map((promise) => (
          <li
            key={promise}
            className="flex items-center gap-1.5 rounded-full bg-[var(--color-background)] py-1.5 pl-2.5 pr-3.5 text-[0.8125rem] font-semibold text-[var(--color-foreground)]"
          >
            <Icon
              name="check"
              className="h-4 w-4 text-[var(--color-accent)]"
            />
            {promise}
          </li>
        ))}
      </ul>

      <div className="flex flex-1 items-center px-2 sm:px-0">
        {current.href ? (
          <a
            href={current.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View live demo of ${current.name}`}
            className="relative block w-full rounded-xl"
          >
            {stage}
          </a>
        ) : (
          <div className="relative w-full">{stage}</div>
        )}
      </div>

      <div className="relative z-[3] flex items-stretch rounded-2xl bg-[var(--color-background)] p-1 sm:gap-1 sm:p-1.5">
        <div
          role="group"
          aria-label="Choose a website to preview"
          className="flex min-w-0 flex-1"
        >
          {designs.map((design, i) => {
            const selected = i === active;
            return (
              <button
                key={design.name}
                type="button"
                aria-pressed={selected}
                aria-label={`${design.name}: ${design.vibe}`}
                onClick={() => show(i)}
                className={`relative flex min-h-12 min-w-0 flex-auto flex-col items-center justify-center gap-1 rounded-xl transition-colors duration-300 sm:px-1 sm:flex-row sm:gap-2 lg:flex-col lg:gap-1 xl:flex-row xl:gap-2 ${
                  selected
                    ? "text-[var(--color-foreground)]"
                    : "text-[var(--color-ink-soft)] hover:bg-[var(--color-foreground)]/5"
                }`}
              >
                <span
                  aria-hidden
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ background: design.swatch }}
                />
                <span
                  className={`max-w-full truncate text-[11px] tracking-tight sm:text-sm sm:tracking-normal lg:text-xs lg:tracking-tight xl:text-sm xl:tracking-normal ${selected ? "font-semibold" : "font-medium"}`}
                >
                  {design.name}
                </span>
                {selected ? (
                  <span
                    aria-hidden
                    className="absolute inset-x-3 bottom-0.5 h-0.5 overflow-hidden rounded-full bg-[var(--color-foreground)]/10"
                  >
                    <span
                      key={design.name}
                      className="stage-progress block h-full bg-[var(--color-accent)]"
                      style={{ animationPlayState: running ? "running" : "paused" }}
                      onAnimationEnd={() => show((active + 1) % designs.length)}
                    />
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
        {designs.length > 1 ? (
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pause the preview" : "Play the preview"}
            className="flex w-9 shrink-0 items-center justify-center rounded-xl text-[var(--color-ink-soft)] transition-colors hover:bg-[var(--color-foreground)]/5 motion-reduce:hidden sm:w-12"
          >
            <Icon name={playing ? "pause" : "play"} className="h-4 w-4" />
          </button>
        ) : null}
      </div>
    </div>
  );
}
