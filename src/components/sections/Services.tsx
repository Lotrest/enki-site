import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { BuildingArt } from "@/components/ui/BuildingArt";
import { getServiceBySlug, categorySlugs } from "@/lib/data/services";

const categoryCards = [
  {
    title: "Коммерческие, административные, муниципальные и гос. объекты",
    href: `/services/category/${categorySlugs["Коммерческие, административные, муниципальные и гос. объекты"]}`,
    visual: { type: "image", src: "/images/photos/office-facade.jpg" } as const,
    items: [
      "Обследование зданий и сооружений",
      "Экспертиза контроля качества строительства",
      "Строительный контроль / надзор",
      "Поверочные расчёты несущей способности конструкций",
    ],
  },
  {
    title: "Жилые дома, коттеджи, дачи и квартиры",
    href: `/services/category/${categorySlugs["Жилые дома, коттеджи, дачи и квартиры"]}`,
    visual: { type: "image", src: "/images/photos/apartment-empty.jpg" } as const,
    items: [
      "Экспертиза контроля качества выполненных работ",
      "Приёмка от застройщика",
      "Экспертиза перепланировки",
      "Строительный контроль / надзор",
    ],
  },
  {
    title: "Инженерные изыскания",
    href: `/services/category/${categorySlugs["Инженерные изыскания"]}`,
    visual: { type: "art", tone: "orange" } as const,
    items: [
      "Инженерно-геологические изыскания",
      "Инженерно-экологические изыскания",
      "Инженерно-геодезические изыскания",
      "Инженерно-технические изыскания",
    ],
  },
] as const;

const soloPreviewItems = [
  "Договорная работа с подрядчиком / заказчиком",
  "Представление интересов в суде по спорным вопросам",
  "Юридическое консультирование по вопросам строительства и ремонтов",
];

export function Services() {
  const legalService = getServiceBySlug("yuridicheskoe-soprovozhdenie");

  return (
    <section id="services" className="scroll-mt-24 bg-bg py-24 sm:py-32">
      <Container>
        <AnimatedReveal>
          <SectionHeading
            eyebrow="Услуги"
            title="Экспертиза под любой тип объекта"
            description="От приёмки квартиры до полного технического надзора за строительством — подбираем формат под задачу клиента."
            align="center"
            className="mx-auto"
          />
        </AnimatedReveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categoryCards.map((card, index) => (
            <AnimatedReveal key={card.title} delay={index * 0.08}>
              <Link
                href={card.href}
                className="group relative flex h-full min-h-[360px] flex-col justify-end overflow-hidden rounded-3xl shadow-lg"
              >
                <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-105">
                  {card.visual.type === "image" ? (
                    <Image
                      src={card.visual.src}
                      alt={card.title}
                      fill
                      sizes="(max-width: 1024px) 90vw, 320px"
                      className="object-cover"
                    />
                  ) : (
                    <BuildingArt id={`category-${card.title}`} tone={card.visual.tone} />
                  )}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/70 to-graphite/10" />
                <div className="relative flex flex-1 flex-col justify-between p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-base font-semibold uppercase tracking-wide text-white">{card.title}</h3>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-white/70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                  </div>
                  <ul className="mt-4 space-y-2">
                    {card.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-white/80">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Link>
            </AnimatedReveal>
          ))}

          {legalService && (
            <AnimatedReveal delay={0.32}>
              <Link
                href={`/services/${legalService.slug}`}
                className="group relative flex h-full min-h-[360px] flex-col justify-end overflow-hidden rounded-3xl shadow-lg"
              >
                <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-105">
                  <BuildingArt id={`solo-${legalService.slug}`} tone="mixed" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/60 to-graphite/10" />
                <div className="relative flex flex-1 flex-col justify-between p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-base font-semibold uppercase tracking-wide text-white">{legalService.title}</h3>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-white/70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                  </div>
                  <ul className="mt-4 space-y-2">
                    {soloPreviewItems.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-white/80">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Link>
            </AnimatedReveal>
          )}
        </div>
      </Container>
    </section>
  );
}
