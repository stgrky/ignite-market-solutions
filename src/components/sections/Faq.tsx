import { Container } from "@/components/Container";
import { Icon } from "@/components/site/Icon";

/**
 * Native <details>, so it works without JavaScript and the answers stay in
 * the page for search engines.
 */
export function Faq({ items, heading = "Good questions" }: { items: { q: string; a: string }[]; heading?: string }) {
  return (
    <section className="rule border-t py-16 md:py-28">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-20">
          <h2 className="display-2 lg:sticky lg:top-32 lg:self-start">{heading}</h2>
          <div className="rule border-t">
            {items.map((item) => (
              <details
                key={item.q}
                className="rule group border-b [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 transition-colors hover:text-[var(--color-accent-strong)] md:py-6">
                  <h3 className="font-serif text-xl font-semibold leading-snug tracking-tight md:text-[1.45rem]">
                    {item.q}
                  </h3>
                  <Icon
                    name="plus"
                    className="h-6 w-6 text-[var(--color-accent)] transition-transform duration-300 group-open:rotate-45"
                  />
                </summary>
                <p className="max-w-2xl pb-7 text-base leading-relaxed text-[var(--color-ink-soft)] md:text-[1.0625rem]">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
