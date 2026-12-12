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
