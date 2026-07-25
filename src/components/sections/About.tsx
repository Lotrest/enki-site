import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";

const photos = [
  { src: "/images/photos/site-residential.jpg", alt: "Строительная площадка с кранами" },
  { src: "/images/photos/apartment-empty.jpg", alt: "Приёмка квартиры перед ремонтом" },
  { src: "/images/photos/office-facade.jpg", alt: "Современный фасад здания" },
  { src: "/images/photos/facade-toronto.jpg", alt: "Архитектура делового центра" },
];

export function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-graphite py-24 sm:py-32">
      <Container>
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
          <AnimatedReveal>
            <div className="grid grid-cols-2 gap-4">
              {photos.map((photo, index) => (
                <div
                  key={photo.src}
                  className={`relative overflow-hidden rounded-3xl ${index % 2 === 1 ? "mt-8" : ""}`}
                  style={{ aspectRatio: "1 / 1.1" }}
                >
                  <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 1024px) 45vw, 320px" className="object-cover" />
                </div>
              ))}
            </div>
          </AnimatedReveal>

          <AnimatedReveal delay={0.12}>
            <SectionHeading eyebrow="О компании" title="О нас" tone="light" />
            <div className="mt-6 space-y-5 text-base leading-relaxed text-white/70">
              <p>
                Мы — команда специалистов, инженеров, проектировщиков и экспертов, объединённых общей целью:
                обеспечивать качество и надёжность строительства на каждом этапе.
              </p>
              <p>
                Наш подход основан на точных расчётах, внимании к деталям и строгом соблюдении нормативов. Мы
                сопровождаем объекты от идеи до ввода в эксплуатацию, контролируя процесс и защищая интересы
                заказчика.
              </p>
              <p>
                Благодаря опыту, системности и ответственности наших специалистов, мы создаём решения, которые
                выдерживают время и повышают ценность каждого реализованного проекта.
              </p>
              <p className="font-medium text-white">
                Для нас важно не просто выполнить задачу — а гарантировать результат, которому можно доверять.
              </p>
            </div>
          </AnimatedReveal>
        </div>
      </Container>
    </section>
  );
}
