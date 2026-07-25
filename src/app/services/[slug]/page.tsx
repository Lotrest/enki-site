import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { BuildingArt } from "@/components/ui/BuildingArt";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { LeadForm } from "@/components/forms/LeadForm";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo";
import { getRelatedServices, getServiceBySlug, services } from "@/lib/data/services";
import { SITE_URL } from "@/lib/constants";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return {
    title: service.title,
    description: service.shortDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: service.title,
      description: service.shortDescription,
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

  return (
    <>
      <JsonLd data={serviceJsonLd(service)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Главная", url: SITE_URL },
          { name: "Услуги", url: `${SITE_URL}/#services` },
          { name: service.title, url: `${SITE_URL}/services/${service.slug}` },
        ])}
      />

      <section className="relative isolate overflow-hidden bg-graphite pt-40 pb-24">
        <div className="absolute inset-0 -z-10 opacity-50">
          <BuildingArt id={`service-hero-${service.slug}`} tone="graphite" />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-graphite via-graphite/85 to-graphite/40" />
        <Container>
          <Link href="/#services" className="inline-flex items-center gap-2 text-sm font-medium text-white/60 hover:text-white">
            <ArrowLeft className="h-4 w-4" /> Все услуги
          </Link>
          <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-accent">{service.category}</p>
          <h1 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            {service.title}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/65">{service.description}</p>
        </Container>
      </section>

      <section className="bg-bg py-20 sm:py-28">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <AnimatedReveal>
                <h2 className="text-2xl font-semibold text-ink">Этапы работы</h2>
              </AnimatedReveal>
              <div className="mt-8 space-y-6">
                {service.steps.map((step, index) => (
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

              <AnimatedReveal delay={0.2}>
                <h2 className="mt-14 text-2xl font-semibold text-ink">Преимущества</h2>
                <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                  {service.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-graphite text-accent">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span className="text-sm leading-relaxed text-ink/70">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </AnimatedReveal>
            </div>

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
          </div>
        </Container>
      </section>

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
          </Container>
        </section>
      )}
    </>
  );
}
