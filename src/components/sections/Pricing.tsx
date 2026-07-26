import { Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { pricingPlans } from "@/lib/data/pricing";

export function Pricing({ showCta = true }: { showCta?: boolean }) {
  return (
    <section id="pricing" className="scroll-mt-24 bg-graphite py-24 sm:py-32">
      <Container>
        <AnimatedReveal>
          <SectionHeading
            eyebrow="Тарифы"
            title="Три уровня сопровождения"
            description="От разового технического аудита до полного юридического сопровождения спора — выбирайте объём под свою задачу."
            align="center"
            tone="light"
            className="mx-auto"
          />
        </AnimatedReveal>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {pricingPlans.map((plan, index) => (
            <AnimatedReveal key={plan.slug} delay={index * 0.1}>
              <Card className="flex h-full flex-col bg-white">
                <h3 className="text-2xl font-semibold">{plan.name}</h3>
                <p className="mt-2 text-sm text-ink/60">{plan.tagline}</p>

                <ul className="mt-8 flex-1 space-y-4">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span className="text-ink/75">{feature}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-8 rounded-2xl bg-primary/5 px-4 py-3 text-sm font-medium text-primary-dark">
                  {plan.result}
                </p>

                {showCta && (
                  <Button href="/#contacts" variant="primary" className="mt-8 justify-center">
                    Оставить заявку
                  </Button>
                )}
              </Card>
            </AnimatedReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
