"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { Button } from "@/components/ui/Button";
import { prefillLeadMessage } from "@/lib/events";
import { cn } from "@/lib/utils";
import type { ServiceItem } from "@/types";

// Заглушка: реальная логика расчёта стоимости по услугам будет добавлена позже.
// Пока цена не зависит от выбранной услуги — только от площади, срочности и расстояния.
const PLACEHOLDER_BASE_PRICE = 15000;
const URGENT_VISIT_RATE = 0.3;
const TRANSPORT_RATE_PER_KM = 100;

function formatPrice(value: number) {
  return `${new Intl.NumberFormat("ru-RU").format(Math.round(value))} ₽`;
}

export function ServiceCalculator({ services, initialSlug }: { services: ServiceItem[]; initialSlug: string }) {
  const [serviceSlug, setServiceSlug] = useState(initialSlug);
  const [area, setArea] = useState(100);
  const [distanceKm, setDistanceKm] = useState(0);
  const [urgentVisit, setUrgentVisit] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!dropdownOpen) return;
    function handleOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setDropdownOpen(false);
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [dropdownOpen]);

  const selectedService = services.find((service) => service.slug === serviceSlug) ?? services[0];
  const basePrice = PLACEHOLDER_BASE_PRICE;
  const billableDistance = Math.max(0, distanceKm || 0);
  const transportCost = billableDistance * TRANSPORT_RATE_PER_KM;
  const urgencyFee = urgentVisit ? basePrice * URGENT_VISIT_RATE : 0;
  const total = basePrice + urgencyFee + transportCost;

  function handleSubmitClick() {
    if (!selectedService) return;
    prefillLeadMessage(
      `Услуга: ${selectedService.title}\nПлощадь объекта: ${area} м²\nРасчётная стоимость: ${formatPrice(total)}`,
    );
  }

  return (
    <section id="calculator" className="scroll-mt-24 bg-bg py-20 sm:py-28">
      <Container>
        <AnimatedReveal>
          <SectionHeading
            eyebrow="Калькулятор"
            title="Рассчитайте стоимость"
            description="Заполните параметры объекта, чтобы рассчитать примерную стоимость услуги."
            align="center"
            className="mx-auto"
          />
        </AnimatedReveal>

        <AnimatedReveal delay={0.1}>
          <div className="mx-auto mt-12 max-w-md rounded-3xl bg-graphite p-6 text-white shadow-xl sm:p-8">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Рассчитайте стоимость</h3>

            <div className="mt-6 space-y-4">
              <div>
                <label htmlFor="calc-service" className="text-sm text-white/70">
                  Услуга:
                </label>
                <div ref={dropdownRef} className="relative mt-2">
                  <button
                    type="button"
                    id="calc-service"
                    aria-haspopup="listbox"
                    aria-expanded={dropdownOpen}
                    onClick={() => setDropdownOpen((v) => !v)}
                    className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-2xl border border-white/15 bg-white px-3 py-2.5 text-left text-sm font-semibold text-ink outline-none"
                  >
                    <span className="truncate">{selectedService?.title}</span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 shrink-0 text-ink/50 transition-transform",
                        dropdownOpen && "rotate-180",
                      )}
                    />
                  </button>

                  {dropdownOpen && (
                    <ul
                      role="listbox"
                      className="absolute left-0 right-0 top-full z-20 mt-2 max-h-64 overflow-y-auto rounded-2xl border border-black/10 bg-white p-1.5 shadow-2xl"
                    >
                      {services.map((service) => {
                        const isSelected = service.slug === serviceSlug;
                        return (
                          <li key={service.slug} role="option" aria-selected={isSelected}>
                            <button
                              type="button"
                              onClick={() => {
                                setServiceSlug(service.slug);
                                setDropdownOpen(false);
                              }}
                              className={cn(
                                "flex w-full items-start justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-sm leading-snug text-ink transition-colors hover:bg-primary/10",
                                isSelected && "bg-primary/10 font-semibold text-primary-dark",
                              )}
                            >
                              <span>{service.title}</span>
                              {isSelected && <Check className="mt-0.5 h-4 w-4 shrink-0" />}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="calc-area-category" className="text-sm text-white/70">
                    Площадь объекта:
                  </label>
                  <div className="mt-2 flex items-center gap-2 rounded-2xl border border-white/15 bg-white px-3 py-2">
                    <input
                      id="calc-area-category"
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
                  <label htmlFor="calc-distance-category" className="text-sm text-white/70">
                    Расстояние от МКАД:
                  </label>
                  <div className="mt-2 flex items-center gap-2 rounded-2xl border border-white/15 bg-white px-3 py-2">
                    <input
                      id="calc-distance-category"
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
            </div>

            <div className="mt-6 space-y-3 border-t border-white/10 pt-6">
              <div className="rounded-2xl border border-primary bg-primary/10 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-white">{selectedService?.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-white/60">Базовая стоимость услуги</p>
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

            <Button href="#request" onClick={handleSubmitClick} className="mt-6 w-full justify-center">
              Оформить заявку
            </Button>
          </div>
        </AnimatedReveal>
      </Container>
    </section>
  );
}

