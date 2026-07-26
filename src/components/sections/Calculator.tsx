"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const MIN_AREA = 50;
const BASE_PRICE = 6000;
const EXTRA_RATE_PER_M2 = 150;
const DEFECT_PLAN_PRICE = 2000;

function formatPrice(value: number) {
  return `${new Intl.NumberFormat("ru-RU").format(value)} ₽`;
}

export function Calculator() {
  const [area, setArea] = useState(MIN_AREA);
  const [defectPlan, setDefectPlan] = useState(false);
  const [legalSupport, setLegalSupport] = useState(false);

  const billableArea = Math.max(MIN_AREA, area || 0);
  const extraArea = billableArea - MIN_AREA;
  const baseCost = BASE_PRICE + extraArea * EXTRA_RATE_PER_M2;
  const total = baseCost + (defectPlan ? DEFECT_PLAN_PRICE : 0);

  return (
    <section id="calculator" className="scroll-mt-24 bg-bg py-24 sm:py-32">
      <Container>
        <AnimatedReveal>
          <SectionHeading
            eyebrow="Калькулятор"
            title="Рассчитайте стоимость"
            align="center"
            className="mx-auto"
          />
        </AnimatedReveal>

        <AnimatedReveal delay={0.1}>
          <div className="mx-auto mt-12 max-w-md rounded-3xl bg-graphite p-6 text-white shadow-xl sm:p-8">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Рассчитайте стоимость</h3>

            <div className="mt-6 flex items-center justify-between gap-4">
              <label htmlFor="calc-area" className="text-sm text-white/70">
                Площадь объекта:
              </label>
              <div className="flex items-center gap-2 rounded-2xl border border-white/15 bg-white px-3 py-2">
                <input
                  id="calc-area"
                  type="number"
                  min={MIN_AREA}
                  value={area}
                  onChange={(event) => setArea(Number(event.target.value))}
                  className="w-16 bg-transparent text-right text-sm font-semibold text-ink outline-none"
                />
                <span className="text-xs text-ink/40">м²</span>
              </div>
            </div>

            <div className="mt-6 border-t border-white/10 pt-6 space-y-3">
              <div className="rounded-2xl border border-primary bg-primary/10 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-white">Технический аудит и акт осмотра</p>
                    <p className="mt-1 text-xs leading-relaxed text-white/60">
                      Инструментальный контроль, фиксация дефектов по СНиП и ГОСТ
                    </p>
                  </div>
                  <p className="shrink-0 text-lg font-semibold text-accent">{formatPrice(baseCost)}</p>
                </div>
              </div>

              <label
                className={cn(
                  "flex cursor-pointer items-start justify-between gap-3 rounded-2xl border p-4 transition-colors",
                  defectPlan ? "border-primary/60 bg-white/5" : "border-white/10",
                )}
              >
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    checked={defectPlan}
                    onChange={(event) => setDefectPlan(event.target.checked)}
                    className="mt-1 h-4 w-4 shrink-0 accent-primary"
                  />
                  <div>
                    <p className="text-sm font-semibold text-white">План устранения дефектов</p>
                    <p className="mt-1 text-xs leading-relaxed text-white/60">
                      Анализ причин брака и экспертные рекомендации по ремонту
                    </p>
                  </div>
                </div>
                <p className="shrink-0 text-sm font-semibold text-accent">{formatPrice(DEFECT_PLAN_PRICE)}</p>
              </label>

              <label
                className={cn(
                  "flex cursor-pointer items-start justify-between gap-3 rounded-2xl border p-4 transition-colors",
                  legalSupport ? "border-primary/60 bg-white/5" : "border-white/10",
                )}
              >
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    checked={legalSupport}
                    onChange={(event) => setLegalSupport(event.target.checked)}
                    className="mt-1 h-4 w-4 shrink-0 accent-primary"
                  />
                  <div>
                    <p className="text-sm font-semibold text-white">Юридическое сопровождение</p>
                    <p className="mt-1 text-xs leading-relaxed text-white/60">
                      Взыскание компенсации. Разработка сметы на ремонт включена.
                    </p>
                  </div>
                </div>
                <p className="shrink-0 text-sm font-semibold text-accent">По запросу</p>
              </label>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-6">
              <span className="text-sm text-white/70">Ориентировочная стоимость:</span>
              <span className="text-2xl font-semibold text-accent">{formatPrice(total)}</span>
            </div>

            <Button href="#request" className="mt-6 w-full justify-center">
              Оформить заявку
            </Button>
          </div>
        </AnimatedReveal>
      </Container>
    </section>
  );
}
