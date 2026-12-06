import { Container } from "@/components/Container";
import { Reveal } from "@/components/motion/Reveal";
import { ContactForm } from "@/components/site/ContactForm";
import { Icon } from "@/components/site/Icon";
import { TrackedLink } from "@/components/site/TrackedLink";
import { WaysToStart } from "@/components/site/WaysToStart";
import { faqs, finalCta, referral, site } from "@/lib/content";

/**
 * Native <details>, so it works without JavaScript and the answers stay in
 * the page for search engines. The first one is open to show how it works.
 */
export function Faq() {
  return (
    <section className="rule border-t py-20 md:py-36">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-20">
          <Reveal className="lg:sticky lg:top-32 lg:self-start">
            <h2 className="display-2">
              {faqs.heading}
            </h2>
          </Reveal>
          <div className="rule border-t">
            {faqs.items.map((item, i) => (
              <details
                key={item.q}
                open={i === 0}
                className="rule group border-b [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 transition-colors hover:text-[var(--color-accent-strong)] md:py-7">
                  <h3 className="font-serif text-xl font-semibold leading-snug tracking-tight md:text-[1.6rem]">
                    {item.q}
                  </h3>
                  <Icon
                    name="plus"
                    className="h-6 w-6 text-[var(--color-accent)] transition-transform duration-300 group-open:rotate-45"
                  />
                </summary>
                <p className="max-w-2xl pb-8 text-base leading-relaxed text-[var(--color-ink-soft)] md:text-[1.0625rem]">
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

export function Referral() {
  return (
    <section className="pb-24 md:pb-36">
      <Container>
        <Reveal>
          <div className="grid gap-10 rounded-[1.35rem] bg-[var(--color-accent-strong)] p-7 text-white md:p-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="display-2 text-white">{referral.heading}</h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-white/90">
                {referral.body}
              </p>
            </div>
            <div className="grid content-end gap-x-8 sm:grid-cols-2">
              {referral.cards.map((card) => (
                <div key={card.label} className="border-t border-white/35 py-6">
                  <p className="text-base text-white/85">{card.label}</p>
                  <p className="display-3 mt-3 text-white">{card.amount}</p>
                  <p className="mt-1.5 text-base text-white/85">{card.note}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export function Contact() {
  return (
    <section
      id="contact"
      className="on-navy bg-[var(--color-navy)] py-20 md:py-36"
    >
      <Container>
        <h2 className="display-1 max-w-5xl text-white">{finalCta.heading}</h2>

        <div className="mt-14 grid grid-cols-1 gap-16 md:mt-20 lg:grid-cols-2 lg:gap-20">
          {/* Ranked by what each costs in time. Each address below is also
              plain, selectable text: select-all grabs the whole thing in one
              click, and it is the fallback on desktop, where sms: links do
              nothing. */}
          <div>
            <p className="max-w-xl text-lg leading-relaxed text-white/80 md:text-xl">
              {finalCta.body}
            </p>
            <div className="mt-12">
              {/* No heading: WaysToStart counts its own cards. This said
                  "Three ways to start" above two cards from 2026-12-01 to
                  2026-12-06. */}
              <WaysToStart
                tone="dark"
                intro="Whichever suits you. They all reach me directly."
              />
            </div>
            <p className="mt-8 text-base leading-loose text-white/75">
              Prefer to text or email?{" "}
              <a
                href={site.smsHref}
                className="select-all whitespace-nowrap text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
              >
                {site.phone}
              </a>{" "}
              &middot;{" "}
              <TrackedLink
                href={`mailto:${site.email}`}
                event="email_click"
                params={{ location: "home_footer_cta" }}
                className="select-all whitespace-nowrap text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
              >
                {site.email}
              </TrackedLink>
            </p>
          </div>

          <div id="ask">
            <p className="mb-5 flex items-center gap-4 text-base text-white/75">
              Or send a message
              <span className="h-px flex-1 bg-white/25" aria-hidden />
            </p>
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
