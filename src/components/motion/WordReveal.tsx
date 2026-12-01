import { Fragment, type CSSProperties } from "react";

/**
 * Splits a headline into words that rise into place one after another.
 *
 * A CSS animation rather than a JavaScript one, so the headline is in the
 * first paint: the previous version sent the words at zero opacity and waited
 * for the animation library to load before anyone could read them.
 */
export function WordReveal({ text, from = 0 }: { text: string; from?: number }) {
  const words = text.split(/\s+/).filter(Boolean);
  return (
    <>
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <span
            className="word-rise"
            style={{ "--i": from + i } as CSSProperties}
          >
            {word}
          </span>
          {/* The space sits outside the inline-block, or it would be trimmed
              and the words would run together. */}
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </>
  );
}
