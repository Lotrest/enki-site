"use client";

import { useMemo, useState } from "react";
import { Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { Button } from "@/components/ui/Button";
import { prefillLeadMessage } from "@/lib/events";
import { cn } from "@/lib/utils";
import {
  computeCalculation,
  createInitialState,
  formatPrice,
  isOptionAvailable,
  needsExactArea,
  selectedChoiceIds,
} from "@/lib/calculator/compute";
import type { CalcConfig, CalcState } from "@/lib/calculator/types";

function NumberField({
  id,
  label,
  value,
  min = 0,
  max,
  unit,
  onChange,
}: {
  id: string;
  label: string;
  value: number;
  min?: number;
  max?: number;
  unit: string;
  onChange: (value: number) => void;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm text-white/70">
        {label}
      </label>
      <div className="mt-2 flex items-center gap-2 rounded-2xl border border-white/15 bg-white px-3 py-2">
        <input
          id={id}
          type="number"
          min={min}
          max={max}
          value={value}
          onChange={(event) => onChange(Number(event.target.value))}
          className="w-full min-w-0 bg-transparent text-right text-sm font-semibold text-ink outline-none"
        />
        <span className="shrink-0 text-xs text-ink/40">{unit}</span>
      </div>
    </div>
  );
}

export function Calculator({
  configs,
  initialConfigId,
  eyebrow = "Калькулятор",
  title = "Рассчитайте стоимость",
  description = "Заполните параметры объекта, чтобы рассчитать примерную стоимость услуги.",
}: {
  configs: CalcConfig[];
  initialConfigId?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
}) {
  const [activeId, setActiveId] = useState(
    () => configs.find((item) => item.id === initialConfigId)?.id ?? configs[0].id,
  );
  const [states, setStates] = useState<Record<string, CalcState>>(() =>
    Object.fromEntries(configs.map((config) => [config.id, createInitialState(config)])),
  );

  const config = configs.find((item) => item.id === activeId) ?? configs[0];
  const state = states[config.id];

  const result = useMemo(() => computeCalculation(config, state), [config, state]);
  const chosenIds = selectedChoiceIds(config, state);
  const showExactArea = needsExactArea(config, state);
  const availableOptions = config.options.filter((option) => isOptionAvailable(option, chosenIds));

  function update(patch: Partial<CalcState>) {
    setStates((prev) => ({ ...prev, [config.id]: { ...prev[config.id], ...patch } }));
  }

  function handleSubmitClick() {
    const parts = [`Услуга: ${config.title}`];

    if (config.multiBase) {
      const picked = config.multiBase.items
        .filter((item) => state.multi.includes(item.id))
        .map((item) => item.label);
      if (picked.length) parts.push(`${config.multiBase.label}: ${picked.join(", ")}`);
    }

    for (const group of config.groups) {
      const choice = group.choices.find((item) => item.id === state.choices[group.id]);
      if (choice) parts.push(`${group.label}: ${choice.label}`);
    }

    if (showExactArea) parts.push(`Точная площадь: ${state.exactArea} м²`);
    if (config.months) parts.push(`${config.months.label}: ${state.months} мес.`);

    const pickedOptions = availableOptions
      .filter((option) => state.options[option.id])
      .map((option) =>
        option.kind === "perUnit"
          ? `${option.label} (${state.units[option.id] ?? 0} ${option.unitLabel})`
          : option.label,
      );
    if (pickedOptions.length) parts.push(`Доп. опции: ${pickedOptions.join(", ")}`);

    parts.push(`Расчётная стоимость: ${formatPrice(result.total)}`);
    prefillLeadMessage(parts.join("\n"));
  }

  return (
    <section id="calculator" className="scroll-mt-24 bg-bg py-20 sm:py-28">
      <Container>
        <AnimatedReveal>
          <SectionHeading eyebrow={eyebrow} title={title} description={description} align="center" className="mx-auto" />
        </AnimatedReveal>

        <AnimatedReveal delay={0.1}>
          <div className="mx-auto mt-12 max-w-4xl rounded-3xl bg-graphite p-6 text-white shadow-xl sm:p-8">
            {configs.length > 1 && (
              <div className="flex flex-wrap gap-2 rounded-2xl bg-white/5 p-1.5">
                {configs.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    className={cn(
                      "flex-1 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-medium transition-colors",
                      item.id === config.id
                        ? "bg-primary text-white shadow-lg shadow-primary/25"
                        : "text-white/60 hover:text-white",
                    )}
                  >
                    {item.title}
                  </button>
                ))}
              </div>
            )}

            {config.subtitle && <p className="mt-6 text-sm text-white/60">{config.subtitle}</p>}

            {/* Мультивыбор услуг — складывается в базу расчёта */}
            {config.multiBase && (
              <div className="mt-8">
                <p className="text-sm font-semibold uppercase tracking-wider text-white/80">
                  {config.multiBase.label}
                </p>
                {config.multiBase.hint && <p className="mt-1 text-xs text-white/50">{config.multiBase.hint}</p>}
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {config.multiBase.items.map((item) => {
                    const checked = state.multi.includes(item.id);
                    return (
                      <label
                        key={item.id}
                        className={cn(
                          "flex cursor-pointer items-start justify-between gap-3 rounded-2xl border p-4 transition-colors",
                          checked ? "border-primary/60 bg-white/5" : "border-white/10 hover:border-white/25",
                        )}
                      >
                        <div className="flex items-start gap-3">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() =>
                              update({
                                multi: checked
                                  ? state.multi.filter((id) => id !== item.id)
                                  : [...state.multi, item.id],
                              })
                            }
                            className="mt-1 h-4 w-4 shrink-0 accent-primary"
                          />
                          <div>
                            <p className="text-sm font-medium text-white">{item.label}</p>
                            {item.hint && <p className="mt-1 text-xs text-white/50">{item.hint}</p>}
                          </div>
                        </div>
                        <p className="shrink-0 text-sm font-semibold text-accent">{formatPrice(item.price)}</p>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Группы выбора: тарифы карточками, остальное «чипсами» */}
            {config.groups.map((group) => (
              <div key={group.id} className="mt-8">
                <p className="text-sm font-semibold uppercase tracking-wider text-white/80">{group.label}</p>
                {group.hint && <p className="mt-1 text-xs text-white/50">{group.hint}</p>}

                {group.layout === "tariffs" ? (
                  <div className="mt-4 grid gap-4 lg:grid-cols-3">
                    {group.choices.map((choice) => {
                      const active = state.choices[group.id] === choice.id;
                      return (
                        <button
                          key={choice.id}
                          type="button"
                          onClick={() => update({ choices: { ...state.choices, [group.id]: choice.id } })}
                          className={cn(
                            "flex h-full flex-col rounded-2xl border p-5 text-left transition-colors",
                            active
                              ? "border-primary bg-primary/10"
                              : "border-white/10 hover:border-white/25",
                          )}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-base font-semibold text-white">{choice.label}</span>
                            {active && (
                              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary">
                                <Check className="h-3 w-3" strokeWidth={3} />
                              </span>
                            )}
                          </div>
                          {choice.basePrice != null && (
                            <span className="mt-1 text-lg font-semibold text-accent">
                              от {formatPrice(choice.basePrice)}
                            </span>
                          )}
                          {choice.hint && <span className="mt-2 text-xs text-white/55">{choice.hint}</span>}
                          {choice.features && (
                            <ul className="mt-4 space-y-1.5">
                              {choice.features.map((feature) => (
                                <li key={feature} className="flex items-start gap-2 text-xs leading-relaxed text-white/70">
                                  <Check className="mt-0.5 h-3 w-3 shrink-0 text-primary" strokeWidth={3} />
                                  {feature}
                                </li>
                              ))}
                            </ul>
                          )}
                          {choice.result && (
                            <span className="mt-4 border-t border-white/10 pt-3 text-xs leading-relaxed text-white/50">
                              {choice.result}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.choices.map((choice) => {
                      const active = state.choices[group.id] === choice.id;
                      return (
                        <button
                          key={choice.id}
                          type="button"
                          title={choice.hint}
                          onClick={() => update({ choices: { ...state.choices, [group.id]: choice.id } })}
                          className={cn(
                            "rounded-full border px-4 py-2 text-sm transition-colors",
                            active
                              ? "border-primary bg-primary text-white"
                              : "border-white/15 text-white/70 hover:border-white/35 hover:text-white",
                          )}
                        >
                          {choice.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}

            {/* Точная площадь нужна только для открытых диапазонов «250+» */}
            {(showExactArea || config.months) && (
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {showExactArea && (
                  <NumberField
                    id={`${config.id}-exact-area`}
                    label="Точная площадь объекта"
                    value={state.exactArea}
                    min={1}
                    unit="м²"
                    onChange={(value) => update({ exactArea: value })}
                  />
                )}
                {config.months && (
                  <NumberField
                    id={`${config.id}-months`}
                    label={config.months.label}
                    value={state.months}
                    min={config.months.min}
                    unit="мес."
                    onChange={(value) => update({ months: value })}
                  />
                )}
              </div>
            )}

            {/* Дополнительные опции */}
            {availableOptions.length > 0 && (
              <div className="mt-8">
                <p className="text-sm font-semibold uppercase tracking-wider text-white/80">
                  Дополнительные опции
                </p>
                <div className="mt-4 space-y-3">
                  {availableOptions.map((option) => {
                    const checked = Boolean(state.options[option.id]);
                    return (
                      <div
                        key={option.id}
                        className={cn(
                          "rounded-2xl border p-4 transition-colors",
                          checked ? "border-primary/60 bg-white/5" : "border-white/10",
                        )}
                      >
                        <label className="flex cursor-pointer items-start justify-between gap-3">
                          <div className="flex items-start gap-3">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={(event) =>
                                update({ options: { ...state.options, [option.id]: event.target.checked } })
                              }
                              className="mt-1 h-4 w-4 shrink-0 accent-primary"
                            />
                            <div>
                              <p className="text-sm font-medium text-white">{option.label}</p>
                              {option.hint && <p className="mt-1 text-xs text-white/50">{option.hint}</p>}
                            </div>
                          </div>
                          <p className="shrink-0 text-sm font-semibold text-accent">
                            {option.kind === "percent"
                              ? `+${Math.round(option.rate * 100)}%`
                              : option.kind === "fixed"
                                ? `+${formatPrice(option.amount)}`
                                : `${formatPrice(option.rate)} / ${option.unitLabel.replace(/ов$/, "")}`}
                          </p>
                        </label>

                        {option.kind === "perUnit" && checked && (
                          <div className="mt-4 max-w-[220px]">
                            <NumberField
                              id={`${config.id}-${option.id}-units`}
                              label="Количество"
                              value={state.units[option.id] ?? 0}
                              min={0}
                              max={option.maxUnits}
                              unit={option.unitLabel}
                              onChange={(value) => update({ units: { ...state.units, [option.id]: value } })}
                            />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Расшифровка расчёта */}
            {result.lines.length > 0 && (
              <div className="mt-8 space-y-2 border-t border-white/10 pt-6">
                {result.lines.map((line) => (
                  <div key={line.id} className="flex items-start justify-between gap-3 text-sm">
                    <div>
                      <p className="text-white/80">{line.label}</p>
                      {line.hint && <p className="text-xs text-white/40">{line.hint}</p>}
                    </div>
                    <p className="shrink-0 font-medium text-white/80">{formatPrice(line.amount)}</p>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-6 border-t border-white/10 pt-6">
              {result.monthly != null && (
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm text-white/70">Цена за месяц:</span>
                  <span className="text-lg font-semibold text-white">{formatPrice(result.monthly)}</span>
                </div>
              )}
              <div className={cn("flex items-center justify-between gap-3", result.monthly != null && "mt-3")}>
                <span className="text-sm text-white/70">
                  {result.monthly != null ? "Итого по проекту:" : "Ориентировочная стоимость:"}
                </span>
                <span className="text-2xl font-semibold text-accent">{formatPrice(result.total)}</span>
              </div>
            </div>

            <Button href="#request" onClick={handleSubmitClick} className="mt-6 w-full justify-center">
              Оформить заявку
            </Button>

            {config.note && <p className="mt-5 text-xs leading-relaxed text-white/45">{config.note}</p>}
            <p className="mt-3 text-xs leading-relaxed text-white/45">
              Предварительный расчёт, не является публичной офертой. Точную стоимость инженер подтвердит после
              уточнения задачи и параметров объекта.
            </p>
          </div>
        </AnimatedReveal>
      </Container>
    </section>
  );
}
