import Image from "next/image";
import { Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { RotatingBadge } from "@/components/ui/RotatingBadge";
import { Marquee } from "@/components/ui/Marquee";

const checklist = [
  "Независимость (СРО по изысканиям, проектированию, строительству, НОСТРОЙ). Судебные эксперты",
  "Заключения для судов и Гос.органов, которые принимают",
  "Инструментальные обследования — неопровержимые доказательства",
  "Укладываемся в ваш бюджет, соблюдая сроки и качество",
];

const tickerItems = [
  "Приёмка квартир от застройщика",
  "Строительный контроль",
  "Судебная строительная экспертиза",
  "Допуск СРО",
  "НОСТРОЙ",
  "НОПРИЗ",
  "Техническое обследование",
];

export function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden bg-graphite pt-32 sm:pt-36">
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/photos/hero-moscow.jpg"
          alt="Строительство и архитектура Москвы"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center grayscale contrast-125 brightness-[0.75]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/60 to-graphite/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-graphite/70 via-graphite/10 to-transparent" />
      </div>

      <Container>
        <div className="grid gap-12 pb-20 sm:pb-28 lg:grid-cols-[1.3fr_auto] lg:items-center lg:gap-8">
          <div>
            <AnimatedReveal>
              <span className="mb-6 inline-flex items-center rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-accent">
                Независимый строительный контроль
              </span>
            </AnimatedReveal>

            <AnimatedReveal delay={0.08}>
              <h1 className="max-w-2xl text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
                ЭНКИ — Экспертиза, Надзор, Контроль, Инжиниринг
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80">
                Одна компания — полный спектр услуг для строительства и решения споров.
              </p>
              <p className="mt-3 max-w-xl text-sm font-medium text-white/60">
                Работаем по Москве и Московской области, возможно срочное исполнение от 1 дня
              </p>
            </AnimatedReveal>

            <AnimatedReveal delay={0.16}>
              <ul className="mt-8 flex max-w-xl flex-col gap-3">
                {checklist.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-base text-white/85 sm:text-lg">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary">
                      <Check className="h-4 w-4" strokeWidth={2.5} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </AnimatedReveal>
          </div>

          <AnimatedReveal delay={0.24} className="flex justify-start lg:justify-end">
            <div className="flex flex-col items-center gap-3">
              <RotatingBadge text="Вызвать эксперта" />
              <span className="text-xs font-medium uppercase tracking-wider text-white/50">Оставить заявку</span>
            </div>
          </AnimatedReveal>
        </div>
      </Container>

      <Marquee items={tickerItems} />
    </section>
  );
}
