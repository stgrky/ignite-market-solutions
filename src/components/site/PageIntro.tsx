import { Container } from "@/components/Container";

/** The h1 and one-line answer at the top of an inner page. */
export function PageIntro({ heading, intro }: { heading: string; intro: string }) {
  return (
    <section className="page-intro pt-12 md:pt-20">
      <Container>
        <h1 className="display-1 max-w-4xl">{heading}</h1>
        <p className="lede mt-6 max-w-2xl">{intro}</p>
      </Container>
    </section>
  );
}
