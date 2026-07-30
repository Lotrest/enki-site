import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { LeadForm } from "@/components/forms/LeadForm";
import { Calculator } from "@/components/sections/Calculator";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";
import {
  CAT_COMMERCIAL,
  CAT_SURVEYS,
  categorySlugs,
  getCategoryByCategorySlug,
  getServicesByCategorySlug,
} from "@/lib/data/services";
import { objectCalcConfigs, surveysCalcConfig } from "@/lib/calculator/configs";
import { SITE_URL } from "@/lib/constants";

const categoryHeroImages: Record<string, string> = {
  [categorySlugs["Коммерческие, административные, муниципальные и гос. объекты"]]: "/images/photos/office-facade.jpg",
  [categorySlugs["Жилые дома, коттеджи, дачи и квартиры"]]: "/images/photos/apartment-empty.jpg",
  [categorySlugs["Инженерные изыскания"]]: "/images/photos/site-residential.jpg",
};

const categoryMetaTitles: Record<string, string> = {
  ["Коммерческие, административные, муниципальные и гос. объекты"]: "Коммерческие и гос. объекты",
};

const categoryMetaDescriptions: Record<string, string> = {
  ["Коммерческие, административные, муниципальные и гос. объекты"]:
    "Строительная экспертиза и технический надзор для коммерческих, административных и государственных объектов: обследование, стройконтроль, поверочные расчёты.",
  ["Жилые дома, коттеджи, дачи и квартиры"]:
    "Экспертиза и строительный контроль для квартир, домов и коттеджей: приёмка от застройщика, экспертиза залива и пожара, перепланировки, качества ремонта.",
  ["Инженерные изыскания"]:
    "Инженерные изыскания в Москве и области: геологические, геодезические, экологические и технические. Отчёты для проектирования и прохождения экспертизы.",
};

export function generateStaticParams() {
  return Object.values(categorySlugs).map((category) => ({ category }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category: categorySlug } = await params;
  const category = getCategoryByCategorySlug(categorySlug);
  if (!category) return {};

  const metaTitle = categoryMetaTitles[category] ?? category;
  const description =
    categoryMetaDescriptions[category] ?? `Услуги строительного контроля и экспертизы: ${category.toLowerCase()}.`;

  return {
    title: metaTitle,
    description,
    alternates: { canonical: `/services/category/${categorySlug}` },
    openGraph: {
      title: metaTitle,
      description,
      url: `${SITE_URL}/services/category/${categorySlug}`,
      type: "website",
      images: [{ url: `${SITE_URL}/opengraph-image`, width: 1200, height: 630 }],
    },
  };
}

export default async function ServiceCategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category: categorySlug } = await params;
  const category = getCategoryByCategorySlug(categorySlug);
  if (!category) notFound();

  const items = getServicesByCategorySlug(categorySlug);
  const heroImage = categoryHeroImages[categorySlug];

  const calculatorConfigs = category === CAT_SURVEYS ? [surveysCalcConfig] : objectCalcConfigs;
  const initialConfigId = category === CAT_COMMERCIAL ? "commercial" : "apartment";

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Главная", url: SITE_URL },
          { name: "Услуги", url: `${SITE_URL}/#services` },
          { name: category, url: `${SITE_URL}/services/category/${categorySlug}` },
        ])}
      />

      <section className="relative isolate overflow-hidden bg-graphite pt-40 pb-24">
        {heroImage && (
          <div className="absolute inset-0 -z-10">
            <Image
              src={heroImage}
              alt={category}
              fill
              priority
              sizes="100vw"
              className="object-cover object-center grayscale contrast-125 brightness-[0.55]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/80 to-graphite/30" />
            <div className="absolute inset-0 bg-gradient-to-r from-graphite/70 via-graphite/10 to-transparent" />
          </div>
        )}
        <Container>
          <Link href="/#services" className="inline-flex items-center gap-2 text-sm font-medium text-white/60 hover:text-white">
            <ArrowLeft className="h-4 w-4" /> Все услуги
          </Link>
          <h1 className="mt-6 max-w-2xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">{category}</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/65">
            Полный перечень услуг строительного контроля и экспертизы для этого типа объектов.
          </p>
        </Container>
      </section>

      <section className="bg-bg py-20 sm:py-28">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, index) => (
              <AnimatedReveal key={item.slug} delay={index * 0.06}>
                <Link href={`/services/${item.slug}`} className="group block h-full">
                  <Card className="flex h-full flex-col justify-between hover:-translate-y-1 hover:shadow-xl">
                    <div>
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary-dark transition-colors group-hover:bg-primary group-hover:text-white">
                        <Icon name={item.icon} className="h-6 w-6" />
                      </div>
                      <h3 className="mt-5 text-lg font-semibold text-ink">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink/60">{item.shortDescription}</p>
                    </div>
                    <div className="mt-6 flex items-center gap-1.5 text-sm font-medium text-primary-dark">
                      Подробнее
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </Card>
                </Link>
              </AnimatedReveal>
            ))}
          </div>
        </Container>
      </section>

      <Calculator configs={calculatorConfigs} initialConfigId={initialConfigId} />

      <section id="request" className="bg-white py-20 sm:py-28">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-semibold text-ink">Оставить заявку</h2>
            <p className="mt-3 text-ink/60">Расскажите о задаче — подберём подходящую услугу и уточним детали за 15 минут.</p>
          </div>
          <Card className="mx-auto mt-10 max-w-3xl">
            <LeadForm />
          </Card>
        </Container>
      </section>
    </>
  );
}
