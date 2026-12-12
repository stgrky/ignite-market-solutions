import { Container } from "@/components/Container";
import { Icon } from "@/components/site/Icon";
import { TrackedLink } from "@/components/site/TrackedLink";

type Action = { label: string; href: string; event: string };

/** How every inner page ends: one heading, one line, two ways forward. */
export function NextStep({
  heading,
  body,
  primary,
  secondary,
}: {
  heading: string;
  body: string;
  primary: Action;
  secondary: Action;
}) {
  return (
    <section className="on-navy px-3 pb-3 sm:px-5 sm:pb-5 lg:px-3 lg:pb-3">
      <div className="rounded-[1.75rem] bg-[var(--color-navy)] py-16 md:py-24 lg:rounded-[2.25rem]">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16">
            <div>
              <h2 className="display-2 text-white">{heading}</h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80">{body}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <TrackedLink
                href={primary.href}
                event={primary.event}
                className="btn bg-white px-7 text-[var(--color-navy)] hover:bg-[var(--color-accent-soft)]"
              >
                {primary.label}
                <Icon name="right" className="h-4 w-4" />
              </TrackedLink>
              <TrackedLink
                href={secondary.href}
                event={secondary.event}
                className="btn border border-white/40 px-7 text-white hover:border-white"
              >
                {secondary.label}
              </TrackedLink>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
