"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const URGENT_VISIT_RATE = 0.3;
const TRANSPORT_RATE_PER_KM = 100;

// Tariff steps by area: ≤50 м² — 25 000 ₽; 50–150 — 35 000 ₽; 150–250 — 42 000 ₽; above 250 — +150 ₽/м².
function getBasePrice(area: number) {
  if (area > 250) return 42000 + (area - 250) * 150;
  if (area > 150) return 42000;
  if (area > 50) return 35000;
  return 25000;
}

function formatPrice(value: number) {
  return `${new Intl.NumberFormat("ru-RU").format(value)} ₽`;
}

export function HouseCalculator() {
  const [area, setArea] = useState(50);
  const [distanceKm, setDistanceKm] = useState(0);
  const [urgentVisit, setUrgentVisit] = useState(false);

  const basePrice = getBasePrice(Math.max(0, area || 0));
  const billableDistance = Math.max(0, distanceKm || 0);
  const transportCost = billableDistance * TRANSPORT_RATE_PER_KM;
  const urgencyFee = urgentVisit ? Math.round(basePrice * URGENT_VISIT_RATE) : 0;
  const total = basePrice + urgencyFee + transportCost;

  return (
    <section id="calculator" className="scroll-mt-24 bg-bg py-24 sm:py-32">
      <Container>
        <AnimatedReveal>
          <SectionHeading eyebrow="Калькулятор" title="Рассчитайте стоимость" align="center" className="mx-auto" />
        </AnimatedReveal>

        <AnimatedReveal delay={0.1}>
          <div className="mx-auto mt-12 max-w-md rounded-3xl bg-graphite p-6 text-white shadow-xl sm:p-8">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Рассчитайте стоимость</h3>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="calc-area" className="text-sm text-white/70">
                  Площадь объекта:
                </label>
                <div className="mt-2 flex items-center gap-2 rounded-2xl border border-white/15 bg-white px-3 py-2">
                  <input
                    id="calc-area"
                    type="number"
                    min={1}
                    value={area}
                    onChange={(event) => setArea(Number(event.target.value))}
                    className="w-full min-w-0 bg-transparent text-right text-sm font-semibold text-ink outline-none"
                  />
                  <span className="shrink-0 text-xs text-ink/40">м²</span>
                </div>
              </div>

              <div>
                <label htmlFor="calc-distance" className="text-sm text-white/70">
                  Расстояние от МКАД:
                </label>
                <div className="mt-2 flex items-center gap-2 rounded-2xl border border-white/15 bg-white px-3 py-2">
                  <input
                    id="calc-distance"
                    type="number"
                    min={0}
                    value={distanceKm}
                    onChange={(event) => setDistanceKm(Number(event.target.value))}
                    className="w-full min-w-0 bg-transparent text-right text-sm font-semibold text-ink outline-none"
                  />
                  <span className="shrink-0 text-xs text-ink/40">км</span>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-3 border-t border-white/10 pt-6">
              <div className="rounded-2xl border border-primary bg-primary/10 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-white">Технический аудит и фиксация состояния</p>
                    <p className="mt-1 text-xs leading-relaxed text-white/60">
                      Комплексный осмотр, инструментальный контроль, сверка с нормативами, официальное экспертное заключение
                    </p>
                  </div>
                  <p className="shrink-0 text-lg font-semibold text-accent">{formatPrice(basePrice)}</p>
                </div>
              </div>

              <label
                className={cn(
                  "flex cursor-pointer items-start justify-between gap-3 rounded-2xl border p-4 transition-colors",
                  urgentVisit ? "border-primary/60 bg-white/5" : "border-white/10",
                )}
              >
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    checked={urgentVisit}
                    onChange={(event) => setUrgentVisit(event.target.checked)}
                    className="mt-1 h-4 w-4 shrink-0 accent-primary"
                  />
                  <div>
                    <p className="text-sm font-semibold text-white">Срочный выезд</p>
                    <p className="mt-1 text-xs leading-relaxed text-white/60">Выезд специалиста в течение 24 часов</p>
                  </div>
                </div>
                <p className="shrink-0 text-sm font-semibold text-accent">
                  {urgentVisit ? `+${formatPrice(urgencyFee)}` : "0 ₽"}
                </p>
              </label>

              {billableDistance > 0 && (
                <div className="flex items-start justify-between gap-3 rounded-2xl border border-white/10 p-4">
                  <div>
                    <p className="text-sm font-semibold text-white">Транспортные расходы</p>
                    <p className="mt-1 text-xs leading-relaxed text-white/60">Выезд за пределы МКАД</p>
                  </div>
                  <p className="shrink-0 text-sm font-semibold text-accent">{formatPrice(transportCost)}</p>
                </div>
              )}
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
