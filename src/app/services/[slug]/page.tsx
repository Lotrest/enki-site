import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { BuildingArt } from "@/components/ui/BuildingArt";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LeadForm } from "@/components/forms/LeadForm";
import { Calculator } from "@/components/sections/Calculator";
import { ServiceFaq } from "@/components/sections/ServiceFaq";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/seo";
import {
  CAT_COMMERCIAL,
  CAT_RESIDENTIAL,
  CAT_SURVEYS,
  categorySlugs,
  getRelatedServices,
  getServiceBySlug,
  services,
} from "@/lib/data/services";
import {
  constructionControlCalcConfig,
  objectCalcConfigs,
  surveysCalcConfig,
} from "@/lib/calculator/configs";
import { SITE_URL } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

function renderTextWithLinks(text: string) {
  const regex = /\[([^\]]+)\]\(([^)]+)\)/g;
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) nodes.push(text.slice(lastIndex, match.index));
    nodes.push(
      <Link
        key={match.index}
        href={match[2]}
        className="font-medium text-accent underline underline-offset-2 hover:text-white"
      >
        {match[1]}
      </Link>,
    );
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < text.length) nodes.push(text.slice(lastIndex));
  return nodes;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  const metaTitle = service.metaTitle ?? service.heroTitle ?? service.title;
  const metaDescription = service.metaDescription ?? service.shortDescription;

  return {
    title: metaTitle,
    description: metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      url: `${SITE_URL}/services/${service.slug}`,
      type: "website",
    },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const related = getRelatedServices(slug);
  const showCalculator = service.category === CAT_COMMERCIAL || service.category === CAT_RESIDENTIAL;

  // Строительный контроль считается по абонементной схеме, изыскания — по своей,
  // остальные услуги используют общий калькулятор с выбором типа объекта.
  const isConstructionControl = service.slug.startsWith("stroykontrol-");
  const calculatorConfigs = isConstructionControl
    ? [constructionControlCalcConfig]
    : service.category === CAT_SURVEYS
      ? [surveysCalcConfig]
      : showCalculator
        ? objectCalcConfigs
        : [];
  const initialConfigId = service.category === CAT_COMMERCIAL ? "commercial" : "apartment";

  const categorySlug = categorySlugs[service.category];
  const backHref = categorySlug ? `/services/category/${categorySlug}` : "/#services";
  const backLabel = categorySlug ? "Все услуги категории" : "Все услуги";

  const relatedHrefs = new Set(related.map((item) => `/services/${item.slug}`));
  const hubLinks = showCalculator
    ? [
        { label: "Инженерные изыскания", href: `/services/category/${categorySlugs[CAT_SURVEYS]}` },
        { label: "Юридическое сопровождение", href: "/services/yuridicheskoe-soprovozhdenie" },
      ].filter((hub) => !relatedHrefs.has(hub.href))
    : [];

  const hasSteps = !!service.steps?.length;
  const hasGroups = !!service.groups?.length;
  const hasSecondary = !!service.secondaryItems?.length;
  const hasChecks = !!service.checks?.length;
  const hasBenefits = !!service.benefits?.length;

  return (
    <>
      <JsonLd data={serviceJsonLd(service)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Главная", url: SITE_URL },
          { name: "Услуги", url: `${SITE_URL}/#services` },
          ...(categorySlug ? [{ name: service.category, url: `${SITE_URL}${backHref}` }] : []),
          { name: service.title, url: `${SITE_URL}/services/${service.slug}` },
        ])}
      />
      {service.faq && service.faq.length > 0 && <JsonLd data={faqJsonLd(service.faq)} />}

      <section className="relative isolate overflow-hidden bg-graphite pt-40 pb-24">
        <div className="absolute inset-0 -z-10 opacity-50">
          <BuildingArt id={`service-hero-${service.slug}`} tone="graphite" />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-graphite via-graphite/85 to-graphite/40" />
        <Container>
          <Link href={backHref} className="inline-flex items-center gap-2 text-sm font-medium text-white/60 hover:text-white">
            <ArrowLeft className="h-4 w-4" /> {backLabel}
          </Link>
          <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-accent">{service.category}</p>
          <h1 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            {service.heroTitle ?? service.title}
          </h1>
          <div className="mt-5 max-w-xl space-y-4 text-lg leading-relaxed text-white/65">
            {service.description.map((paragraph) => (
              <p key={paragraph}>{renderTextWithLinks(paragraph)}</p>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-bg py-20 sm:py-28">
        <Container>
          <div className={cn("grid gap-14", service.hideLeadForm ? "lg:grid-cols-1" : "lg:grid-cols-[1.4fr_1fr]")}>
            <div>
              {hasSteps && (
                <>
                  <AnimatedReveal>
                    <h2 className="text-2xl font-semibold text-ink">Этапы работы</h2>
                  </AnimatedReveal>
                  <div className="mt-8 space-y-6">
                    {service.steps!.map((step, index) => (
                      <AnimatedReveal key={step.title} delay={index * 0.06}>
                        <div className="flex gap-5">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary-dark">
                            {index + 1}
                          </div>
                          <div>
                            <h3 className="text-base font-semibold text-ink">{step.title}</h3>
                            <p className="mt-1 text-sm leading-relaxed text-ink/60">{step.description}</p>
                          </div>
                        </div>
                      </AnimatedReveal>
                    ))}
                  </div>
                </>
              )}

              {hasGroups && (
                <AnimatedReveal delay={0.08}>
                  {service.groupsLabel && (
                    <h2 className={cn("text-2xl font-semibold text-ink", hasSteps && "mt-14")}>{service.groupsLabel}</h2>
                  )}
                  <div className={cn("space-y-8", service.groupsLabel ? "mt-6" : hasSteps && "mt-14")}>
                    {service.groups!.map((group) => (
                      <div key={group.title} className="rounded-2xl border border-black/5 bg-white p-6">
                        <h3 className="text-lg font-semibold text-ink">{group.title}</h3>
                        {group.intro && <p className="mt-2 text-sm leading-relaxed text-ink/60">{group.intro}</p>}
                        <div className="mt-5 grid gap-6 sm:grid-cols-2">
                          {group.work && group.work.length > 0 && (
                            <div>
                              {group.workLabel && <p className="text-sm font-medium text-ink">{group.workLabel}</p>}
                              <ul className="mt-2 space-y-2">
                                {group.work.map((item) => (
                                  <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-ink/70">
                                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
                                    {item}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                          {group.results && group.results.length > 0 && (
                            <div>
                              {group.resultsLabel && <p className="text-sm font-medium text-ink">{group.resultsLabel}</p>}
                              <ul className="mt-2 space-y-2">
                                {group.results.map((item) => (
                                  <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-ink/70">
                                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                                    {item}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                        {group.outro && group.outro.length > 0 && (
                          <div className="mt-5 space-y-3">
                            {group.outro.map((paragraph) => (
                              <p key={paragraph} className="text-sm leading-relaxed text-ink/60">
                                {paragraph}
                              </p>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </AnimatedReveal>
              )}

              {hasSecondary && (
                <AnimatedReveal delay={0.05}>
                  <h2 className={cn("text-2xl font-semibold text-ink", (hasSteps || hasGroups) && "mt-14")}>
                    {service.secondaryLabel}
                  </h2>
                  <ul className="mt-6 space-y-2.5">
                    {service.secondaryItems!.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/70">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </AnimatedReveal>
              )}

              {hasChecks && (
                <AnimatedReveal delay={0.1}>
                  <h2 className={cn("text-2xl font-semibold text-ink", (hasSteps || hasGroups || hasSecondary) && "mt-14")}>
                    {service.checksLabel ?? "Что мы проверяем"}
                  </h2>
                  <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                    {service.checks!.map((check) => (
                      <li key={check} className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary-dark">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span className="text-sm leading-relaxed text-ink/70">{check}</span>
                      </li>
                    ))}
                  </ul>
                </AnimatedReveal>
              )}

              {hasBenefits && (
                <AnimatedReveal delay={0.2}>
                  <h2 className={cn("text-2xl font-semibold text-ink", (hasSteps || hasGroups || hasSecondary || hasChecks) && "mt-14")}>
                    {service.benefitsLabel ?? "Преимущества"}
                  </h2>
                  <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                    {service.benefits!.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-graphite text-accent">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span className="text-sm leading-relaxed text-ink/70">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </AnimatedReveal>
              )}
            </div>

            {!service.hideLeadForm && (
              <AnimatedReveal delay={0.1}>
                <Card className="sticky top-28 flex flex-col items-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary-dark">
                    <Icon name={service.icon} className="h-8 w-8" />
                  </div>
                  <p className="mt-5 text-sm leading-relaxed text-ink/60">
                    Оставьте заявку — уточним детали объекта и предложим подходящий формат сопровождения.
                  </p>
                </Card>
              </AnimatedReveal>
            )}
          </div>
        </Container>
      </section>

      {calculatorConfigs.length > 0 && (
        <Calculator configs={calculatorConfigs} initialConfigId={initialConfigId} />
      )}

      {service.faq && service.faq.length > 0 && (
        <section className="bg-white py-20 sm:py-28">
          <Container>
            <AnimatedReveal>
              <SectionHeading eyebrow="FAQ" title="Частые вопросы" align="center" className="mx-auto" />
            </AnimatedReveal>
            <AnimatedReveal delay={0.1}>
              <div className="mx-auto mt-12 max-w-2xl">
                <ServiceFaq items={service.faq} />
              </div>
            </AnimatedReveal>
          </Container>
        </section>
      )}

      {!service.hideLeadForm && (
        <section id="request" className="bg-white py-20 sm:py-28">
          <Container>
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-semibold text-ink">Оставить заявку на «{service.title.toLowerCase()}»</h2>
              <p className="mt-3 text-ink/60">Мы свяжемся с вами в течение 15 минут и уточним детали.</p>
            </div>
            <Card className="mx-auto mt-10 max-w-3xl">
              <LeadForm serviceSlug={service.slug} />
            </Card>
          </Container>
        </section>
      )}

      {related.length > 0 && (
        <section className="bg-bg py-20 sm:py-28">
          <Container>
            <h2 className="text-2xl font-semibold text-ink">Похожие услуги</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <Link key={item.slug} href={`/services/${item.slug}`} className="group block h-full">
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
              ))}
            </div>
            {hubLinks.length > 0 && (
              <p className="mt-8 text-sm text-ink/60">
                Смотрите также:{" "}
                {hubLinks.map((hub, index) => (
                  <span key={hub.href}>
                    <Link href={hub.href} className="font-medium text-primary-dark hover:underline">
                      {hub.label}
                    </Link>
                    {index < hubLinks.length - 1 ? " · " : ""}
                  </span>
                ))}
              </p>
            )}
          </Container>
        </section>
      )}
    </>
  );
}
