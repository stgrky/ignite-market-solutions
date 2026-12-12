import { Container } from "@/components/Container";
import { Faq } from "@/components/sections/Faq";
import { NextStep } from "@/components/sections/NextStep";
import { CheckList } from "@/components/site/Icon";
import { JourneyVisual } from "@/components/site/JourneyVisual";
import { PageIntro } from "@/components/site/PageIntro";
import { faqs, nextSteps, process } from "@/lib/content";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta({
  title: "How a therapy website gets built",
  description:
    "How a therapy practice website gets built: the four phases, the timeline, what you do, what I do and what you own at the end.",
  path: "/how-it-works",
});

export default function HowItWorksPage() {
  return (
    <>
      <PageIntro heading={process.heading} intro={process.intro} />

      <section className="pb-16 md:pb-28">
        <Container>
          <ol>
            {process.phases.map((phase, i) => (
              <li
                key={phase.name}
                className="rule grid gap-x-12 gap-y-6 border-t py-9 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:py-14 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)_11rem] lg:gap-x-16"
              >
                <div>
                  <p className="eyebrow">{phase.time}</p>
                  <h2 className="display-2 mt-2">
                    <span className="text-[var(--color-accent)]">{i + 1}.</span> {phase.name}
                  </h2>
                </div>
                <ul className="space-y-6">
                  {phase.steps.map((step) => (
                    <li key={step.title}>
                      <h3 className="display-4">{step.title}</h3>
                      <p className="mt-1.5 max-w-xl text-base leading-relaxed text-[var(--color-ink-soft)] md:text-[1.0625rem]">
                        {step.body}
                      </p>
                    </li>
                  ))}
                </ul>
                <div className="hidden items-center justify-center self-start rounded-[1.35rem] bg-[var(--color-accent-soft)] p-5 lg:flex">
                  <JourneyVisual kind={phase.visual} />
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-[var(--color-accent-soft)] py-16 md:py-24">
        <Container>
          <h2 className="display-2">{process.split.heading}</h2>
          <div className="mt-9 grid gap-4 md:mt-12 md:grid-cols-2">
            {[process.split.you, process.split.me].map((side) => (
              <div key={side.title} className="rounded-[1.35rem] bg-[var(--color-surface)] p-7 md:p-10">
                <h3 className="display-3">{side.title}</h3>
                <CheckList items={side.items} className="mt-6 space-y-3.5" />
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-28">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-20">
            <h2 className="display-2">{process.get.heading}</h2>
            <dl className="grid gap-x-12 sm:grid-cols-2">
              {process.get.items.map((item) => (
                <div key={item.title} className="rule border-t py-6">
                  <dt className="display-4">{item.title}</dt>
                  <dd className="mt-2 text-base leading-relaxed text-[var(--color-ink-soft)]">{item.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      <Faq items={faqs.process} />
      <NextStep {...nextSteps.process} />
    </>
  );
}
