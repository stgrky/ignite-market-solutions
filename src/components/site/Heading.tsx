import { Reveal } from "@/components/motion/Reveal";

/**
 * Sets one phrase of a headline in Ignite Blue italic, the brand's headline
 * pattern, without splitting the sentence up in content.ts.
 *
 * If the copy changes and the phrase is no longer in it, the headline simply
 * renders plain, so an edit to the words can never break the page.
 */
export function Accented({ text, phrase }: { text: string; phrase?: string }) {
  const at = phrase ? text.indexOf(phrase) : -1;
  if (!phrase || at === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <em className="text-[var(--color-accent)]">{phrase}</em>
      {text.slice(at + phrase.length)}
    </>
  );
}

/** Section opening: optional small label, large headline, optional intro. */
export function SectionHeading({
  eyebrow,
  heading,
  accent,
  intro,
  className = "",
}: {
  eyebrow?: string;
  heading: string;
  accent?: string;
  intro?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      {eyebrow ? (
        <Reveal>
          <p className="eyebrow mb-4">{eyebrow}</p>
        </Reveal>
      ) : null}
      <Reveal delay={eyebrow ? 0.06 : 0}>
        <h2 className="display-2">
          <Accented text={heading} phrase={accent} />
        </h2>
      </Reveal>
      {intro ? (
        <Reveal delay={0.12}>
          <p className="lede mt-6 max-w-2xl">{intro}</p>
        </Reveal>
      ) : null}
    </div>
  );
}
