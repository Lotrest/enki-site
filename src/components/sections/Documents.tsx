import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { Carousel } from "@/components/ui/Carousel";
import { DocumentPage } from "@/components/ui/DocumentPage";
import { documents } from "@/lib/data/documents";

export function Documents() {
  return (
    <section id="documents" className="scroll-mt-24 bg-bg py-24 sm:py-32">
      <Container>
        <AnimatedReveal>
          <SectionHeading
            eyebrow="Документы"
            title="Разрешительные документы"
            description="Работаем на основании действующих лицензий и состоим в профильных реестрах специалистов."
            align="center"
            className="mx-auto"
          />
        </AnimatedReveal>

        <AnimatedReveal delay={0.1} className="mt-16">
          <Carousel
            slides={documents.map((doc) => (
              <DocumentPage key={doc.title} title={doc.title} type={doc.type} />
            ))}
            captions={documents.map((doc) => (
              <div key={doc.title}>
                <h3 className="text-base font-semibold text-ink">{doc.title}</h3>
                <p className="mx-auto mt-1.5 max-w-sm text-sm leading-relaxed text-ink/60">{doc.description}</p>
              </div>
            ))}
          />
        </AnimatedReveal>
      </Container>
    </section>
  );
}
