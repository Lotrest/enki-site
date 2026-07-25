import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { advantages } from "@/lib/data/advantages";

export function Advantages() {
  return (
    <section id="advantages" className="scroll-mt-24 bg-bg py-24 sm:py-32">
      <Container>
        <AnimatedReveal>
          <SectionHeading
            eyebrow="Преимущества"
            title="Почему выбирают «ЭНКИ»"
            align="center"
            className="mx-auto"
          />
        </AnimatedReveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {advantages.map((advantage, index) => (
            <AnimatedReveal key={advantage.title} delay={(index % 4) * 0.08}>
              <Card className="h-full hover:-translate-y-1">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-graphite text-accent">
                  <Icon name={advantage.icon} className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-base font-semibold text-ink">{advantage.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">{advantage.description}</p>
                {advantage.subItems && (
                  <ul className="mt-3 space-y-1.5">
                    {advantage.subItems.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-ink/60">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </Card>
            </AnimatedReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
