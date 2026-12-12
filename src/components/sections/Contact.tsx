import { Container } from "@/components/Container";
import { ContactForm } from "@/components/site/ContactForm";
import { Icon } from "@/components/site/Icon";
import { TrackedLink } from "@/components/site/TrackedLink";
import { contact, site } from "@/lib/content";

/**
 * The message form with the other routes beside it. It closes the home page,
 * and it is the whole of /contact, where its heading is the page's h1.
 *
 * The phone number and address are printed as text as well as linked, because
 * on a desktop with no mail or text app the link does nothing.
 */
export function Contact({ as: Heading = "h2" }: { as?: "h1" | "h2" }) {
  const { routes } = contact;
  const rows = [
    { ...routes.book, event: "contact_book" },
    { ...routes.intake, event: "contact_intake" },
    { ...routes.text, href: site.smsHref, event: "text_click" },
    { ...routes.email, href: `mailto:${site.email}`, event: "email_click" },
  ];

  return (
    <section id="contact" className="on-navy bg-[var(--color-navy)] py-16 md:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-x-20">
          <div>
            <Heading className="display-1 text-white">{contact.heading}</Heading>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-white/80">{contact.body}</p>
          </div>

          {/* Second in the source so a phone gets the form straight after the
              heading, with the other routes below it. */}
          <div id="ask" className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <ContactForm />
          </div>

          <div className="lg:self-end">
            <h3 className="text-[0.9375rem] font-semibold text-white">
              {contact.routesHeading}
            </h3>
            <ul className="mt-3 border-t border-white/20">
              {rows.map((row) => (
                <li key={row.label} className="border-b border-white/20">
                  <TrackedLink
                    href={row.href}
                    event={row.event}
                    params={{ location: "contact_section" }}
                    className="group flex min-h-14 flex-wrap items-center gap-x-4 py-3 text-white"
                  >
                    <span className="font-semibold">{row.label}</span>
                    <span className="order-3 w-full text-[0.9375rem] text-white/75 sm:order-none sm:w-auto sm:flex-1 sm:text-right">
                      {row.note}
                    </span>
                    <Icon
                      name="right"
                      className="ml-auto h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 sm:ml-0"
                    />
                  </TrackedLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
