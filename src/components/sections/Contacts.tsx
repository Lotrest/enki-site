import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { Card } from "@/components/ui/Card";
import { LeadForm } from "@/components/forms/LeadForm";

export function Contacts() {
  return (
    <section id="contacts" className="scroll-mt-24 bg-bg py-24 sm:py-32">
      <Container>
        <AnimatedReveal>
          <SectionHeading
            eyebrow="Контакты"
            title="Свяжитесь с нами"
            description="Ответим на вопросы и подберём формат сопровождения под ваш объект."
            align="center"
            className="mx-auto"
          />
        </AnimatedReveal>

        <AnimatedReveal delay={0.1}>
          <Card className="mx-auto mt-16 max-w-3xl">
            <h3 className="text-xl font-semibold text-ink">Оставить заявку</h3>
            <p className="mt-2 text-sm text-ink/60">Мы свяжемся с вами в течение 15 минут.</p>
            <LeadForm className="mt-8" />
          </Card>
        </AnimatedReveal>
      </Container>
    </section>
  );
}
