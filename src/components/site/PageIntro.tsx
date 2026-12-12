import type { ReactNode } from "react";

import { Container } from "@/components/Container";

/** The h1 of an inner page on the left, the answer and any actions beside it. */
export function PageIntro({
  heading,
  intro,
  children,
}: {
  heading: string;
  intro: string;
  children?: ReactNode;
}) {
  return (
    <section className="pb-12 pt-12 md:pb-16 md:pt-20">
      <Container>
        <div className="grid gap-x-16 gap-y-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:items-end">
          <h1 className="display-1">{heading}</h1>
          <div className="lg:pb-2">
            <p className="lede max-w-xl">{intro}</p>
            {children}
          </div>
        </div>
      </Container>
    </section>
  );
}
