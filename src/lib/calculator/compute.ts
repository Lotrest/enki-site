import type { CalcConfig, CalcLine, CalcOption, CalcResult, CalcState } from "./types";

export function formatPrice(value: number) {
  return `${new Intl.NumberFormat("ru-RU").format(Math.round(value))} ₽`;
}

function formatCoefficient(value: number) {
  return `×${new Intl.NumberFormat("ru-RU", { minimumFractionDigits: 1 }).format(value)}`;
}

/** Собирает id всех выбранных вариантов — нужно для опций с ограничением по тарифу. */
export function selectedChoiceIds(config: CalcConfig, state: CalcState) {
  return config.groups
    .map((group) => state.choices[group.id])
    .filter((id): id is string => Boolean(id));
}

/** Опция доступна, если у неё нет ограничения либо выбран один из требуемых вариантов. */
export function isOptionAvailable(option: CalcOption, chosenIds: string[]) {
  if (!option.requiresChoice?.length) return true;
  return option.requiresChoice.some((id) => chosenIds.includes(id));
}

/** Нужен ли точный ввод площади при текущем выборе. */
export function needsExactArea(config: CalcConfig, state: CalcState) {
  return config.groups.some((group) => {
    const choice = group.choices.find((item) => item.id === state.choices[group.id]);
    return Boolean(choice?.perSqmAbove);
  });
}

export function createInitialState(config: CalcConfig): CalcState {
  const choices: Record<string, string> = {};
  for (const group of config.groups) {
    const preselected =
      group.choices.find((item) => item.id === group.defaultChoiceId) ?? group.choices[0];
    if (preselected) choices[group.id] = preselected.id;
  }

  const units: Record<string, number> = {};
  for (const option of config.options) {
    if (option.kind === "perUnit") units[option.id] = option.defaultUnits ?? 0;
  }

  return {
    choices,
    multi: config.multiBase ? config.multiBase.items.slice(0, 1).map((item) => item.id) : [],
    options: {},
    units,
    exactArea: 300,
    months: config.months?.default ?? 0,
  };
}

export function computeCalculation(config: CalcConfig, state: CalcState): CalcResult {
  const lines: CalcLine[] = [];
  let base = 0;
  let individual = false;

  // 1. Фиксированная база, если уровней обслуживания нет.
  if (config.basePrice) {
    base += config.basePrice;
    lines.push({
      id: "base",
      label: config.basePriceLabel ?? "Базовая стоимость",
      amount: config.basePrice,
    });
  }

  // 2. Мультивыбор услуг — цены складываются в базу.
  if (config.multiBase) {
    for (const item of config.multiBase.items) {
      if (!state.multi.includes(item.id)) continue;
      base += item.price;
      lines.push({ id: item.id, label: item.label, amount: item.price });
    }
  }

  // 2. Базовая цена, фиксированные надбавки и доплата за метры свыше порога.
  const coefficients: { id: string; label: string; value: number }[] = [];

  for (const group of config.groups) {
    const choice = group.choices.find((item) => item.id === state.choices[group.id]);
    if (!choice) continue;
    if (choice.individual) individual = true;

    if (choice.basePrice != null) {
      base += choice.basePrice;
      lines.push({ id: `${group.id}-base`, label: choice.label, hint: group.label, amount: choice.basePrice });
    }

    if (choice.surcharge) {
      base += choice.surcharge;
      lines.push({ id: `${group.id}-surcharge`, label: `Надбавка: ${choice.label}`, amount: choice.surcharge });
    }

    if (choice.perSqmAbove) {
      const extraSqm = Math.max(0, state.exactArea - choice.perSqmAbove.threshold);
      const amount = extraSqm * choice.perSqmAbove.rate;
      base += amount;
      lines.push({
        id: `${group.id}-persqm`,
        label: `Площадь свыше ${choice.perSqmAbove.threshold} м²`,
        hint: `${extraSqm} м² × ${formatPrice(choice.perSqmAbove.rate)}`,
        amount,
      });
    }

    if (choice.coefficient != null && choice.coefficient !== 1) {
      coefficients.push({ id: group.id, label: `${group.label}: ${choice.label}`, value: choice.coefficient });
    }
  }

  // 3. Коэффициенты — показываем прирост каждого, чтобы строки складывались в итог.
  let core = base;
  for (const coefficient of coefficients) {
    const next = core * coefficient.value;
    lines.push({
      id: `${coefficient.id}-coef`,
      label: coefficient.label,
      hint: `коэффициент ${formatCoefficient(coefficient.value)}`,
      amount: next - core,
    });
    core = next;
  }

  const chosenIds = selectedChoiceIds(config, state);

  // 4. Процентные опции считаются от ядра расчёта, а не от суммы с транспортом.
  const coreBeforePercent = core;
  let percentTotal = 0;
  for (const option of config.options) {
    if (option.kind !== "percent") continue;
    if (!state.options[option.id]) continue;
    if (!isOptionAvailable(option, chosenIds)) continue;
    const amount = coreBeforePercent * option.rate;
    percentTotal += amount;
    lines.push({ id: option.id, label: option.label, hint: option.hint, amount, percent: option.rate });
  }
  core = coreBeforePercent + percentTotal;

  // 5. Фиксированные опции и опции с количеством.
  let monthlyExtras = 0;
  let oneTimeExtras = 0;

  for (const option of config.options) {
    if (!isOptionAvailable(option, chosenIds)) continue;

    if (option.kind === "fixed") {
      if (!state.options[option.id]) continue;
      if (option.perMonth && config.months) {
        monthlyExtras += option.amount;
        lines.push({ id: option.id, label: option.label, hint: option.hint, amount: option.amount });
      } else {
        oneTimeExtras += option.amount;
        lines.push({ id: option.id, label: option.label, hint: option.hint, amount: option.amount });
      }
      continue;
    }

    if (option.kind === "perUnit") {
      if (!state.options[option.id]) continue;
      const units = Math.max(0, state.units[option.id] ?? 0);
      if (units <= 0) continue;
      const amount = units * option.rate;
      oneTimeExtras += amount;
      lines.push({
        id: option.id,
        label: option.label,
        hint: `${units} ${option.unitLabel} × ${formatPrice(option.rate)}`,
        amount,
      });
    }
  }

  // 6. Абонементные услуги: цена за месяц × срок, разовые опции добавляются один раз.
  if (config.months) {
    const months = Math.max(config.months.min, state.months || config.months.min);
    const monthly = core + monthlyExtras;
    return { individual, lines, monthly, total: monthly * months + oneTimeExtras };
  }

  return { individual, lines, total: core + monthlyExtras + oneTimeExtras };
}
