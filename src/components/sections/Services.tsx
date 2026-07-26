import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { ServiceArt } from "@/components/ui/ServiceArt";
import { getServiceBySlug, categorySlugs } from "@/lib/data/services";

const categoryCards = [
  {
    title: "Квартиры и апартаменты",
    image: "/images/photos/apartment-empty.jpg",
    slug: categorySlugs["Квартиры и апартаменты"],
    items: [
      "приёмка объектов от застройщика",
      "строительный контроль ремонтных работ",
      "судебно-строительная экспертиза",
      "техническое обследование выполненных работ",
    ],
  },
  {
    title: "Дома, коттеджи, таунхаусы, особняки",
    image: "/images/photos/site-residential.jpg",
    slug: categorySlugs["Дома, коттеджи, таунхаусы, особняки"],
    items: [
      "техническое обследование перед покупкой",
      "полное сопровождение строительных работ под ключ / строительный контроль",
      "техническое обследование выполненных работ",
      "строительная лаборатория",
    ],
  },
  {
    title: "Коммерческие и административные здания",
    image: "/images/photos/office-facade.jpg",
    slug: categorySlugs["Коммерческие здания"],
    items: [
      "техническая оценка перед покупкой / продажей",
      "сопровождение строительных работ «под ключ» / строительный контроль",
      "техническое обследование выполненных работ",
      "строительная лаборатория",
    ],
  },
] as const;

const soloSlugs = [
  "razrabotka-dokumentacii",
  "yuridicheskoe-soprovozhdenie",
  "proektirovanie",
  "dizayn-pomeshcheniy",
] as const;
const soloPreviewItems: string[][] = [
  ["Сметы", "Акты скрытых работ, дефектные ведомости", "Исполнительные схемы КС-2, КС-3", "Тех. карты, ППР, чертежи и пр."],
  [
    "Договорная работа с подрядчиком / заказчиком",
    "Представление интересов в суде по спорным вопросам",
    "Юридическое консультирование по вопросам строительства и ремонтов",
  ],
  [
    "Архитектурные решения (АР)",
    "Конструктивные решения (КР)",
    "Инженерные сети и системы (ИОС)",
    "Проект организации строительства (ПОС)",
  ],
  ["Дизайн-концепция и 3D-визуализация", "Подбор материалов и цветовых решений", "Рабочие чертежи для подрядчика"],
];

export function Services() {
  const soloCards = soloSlugs
    .map((slug, index) => ({ service: getServiceBySlug(slug), items: soloPreviewItems[index] }))
    .filter(
      (entry): entry is { service: NonNullable<ReturnType<typeof getServiceBySlug>>; items: string[] } => Boolean(entry.service),
    );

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

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {categoryCards.map((card, index) => (
            <AnimatedReveal key={card.title} delay={index * 0.08}>
              <Link
                href={`/services/category/${card.slug}`}
                className="group relative flex h-full min-h-[420px] flex-col justify-end overflow-hidden rounded-3xl shadow-lg"
              >
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(max-width: 1024px) 90vw, 400px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/70 to-graphite/10" />
                <div className="relative flex flex-1 flex-col justify-between p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-semibold uppercase tracking-wide text-white">{card.title}</h3>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-white/70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                  </div>
                  <ul className="mt-6 space-y-2.5">
                    {card.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-white/80">
                        <span className="h-1 w-1 shrink-0 rounded-full bg-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Link>
            </AnimatedReveal>
          ))}
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {soloCards.map(({ service, items }, index) => (
            <AnimatedReveal key={service.slug} delay={index * 0.08}>
              <Link
                href={`/services/${service.slug}`}
                className="group relative flex h-full min-h-[280px] flex-col justify-end overflow-hidden rounded-3xl shadow-lg"
              >
                <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-105">
                  <ServiceArt icon={service.icon} tone={service.heroTone} />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/60 to-graphite/10" />
                <div className="relative flex flex-1 flex-col justify-between p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-semibold uppercase tracking-wide text-white">{service.title}</h3>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-white/70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                  </div>
                  <ul className="mt-4 space-y-2">
                    {items.map((item) => (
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
        </div>
      </Container>
    </section>
  );
}
