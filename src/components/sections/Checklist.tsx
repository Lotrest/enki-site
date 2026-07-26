import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { Card } from "@/components/ui/Card";
import { LeadForm } from "@/components/forms/LeadForm";
import { checklistGroups } from "@/lib/data/checklist";

export function Checklist() {
  return (
    <section id="checklist" className="scroll-mt-24 bg-graphite py-24 sm:py-32">
      <Container>
        <AnimatedReveal>
          <SectionHeading
            eyebrow="Памятка"
            title="Памятка от эксперта «ЭНКИ»"
            description="Пошаговый план проверки, который мы используем при работе с клиентами."
            align="center"
            tone="light"
            className="mx-auto"
          />
        </AnimatedReveal>

        <div className="mx-auto mt-16 max-w-3xl space-y-10">
          {checklistGroups.map((group, index) => (
            <AnimatedReveal key={group.title} delay={(index % 4) * 0.06}>
              <div className="flex gap-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/15 text-sm font-semibold text-accent">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-white">{group.title}</h3>
                  <p className="mt-1 text-sm text-white/50">{group.subtitle}</p>
                  <ul className="mt-4 space-y-3">
                    {group.items.map((item) => (
                      <li key={item.text} className="flex items-start gap-2.5 text-sm leading-relaxed text-white/70">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        <span>
                          {item.label && <span className="font-medium text-white/90">{item.label}: </span>}
                          {item.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </AnimatedReveal>
          ))}
        </div>

        <AnimatedReveal delay={0.1}>
          <div id="request" className="scroll-mt-24">
            <Card className="mx-auto mt-16 max-w-3xl bg-white">
              <h3 className="text-xl font-semibold text-ink">Оставить заявку</h3>
              <p className="mt-2 text-sm text-ink/60">Мы свяжемся с вами в течение 15 минут.</p>
              <LeadForm compact className="mt-8" />
            </Card>
          </div>
        </AnimatedReveal>
      </Container>
    </section>
  );
}
