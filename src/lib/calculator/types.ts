/**
 * Единая модель расчёта для всех калькуляторов сайта.
 *
 * Все пять калькуляторов из ТЗ сводятся к одной формуле:
 *
 *   база   = сумма выбранных услуг (мультивыбор) либо базовая цена выбранного варианта
 *   база  += фиксированные надбавки выбранных вариантов (например, за площадь)
 *   база  += доплата за каждый м² свыше порога (для открытых диапазонов «250+»)
 *   ядро   = база × произведение коэффициентов выбранных вариантов
 *   ядро   = ядро × (1 + сумма процентных опций)
 *   итого  = ядро + фиксированные опции + опции с количеством (км, листы)
 *
 * Для абонементных услуг (стройконтроль) итог умножается на число месяцев,
 * при этом опции делятся на ежемесячные и разовые.
 */

/** Один вариант внутри группы выбора. */
export interface CalcChoice {
  id: string;
  label: string;
  hint?: string;
  /** Что входит в тариф — для карточек тарифов. */
  features?: string[];
  /** Что клиент получает на выходе. */
  result?: string;
  /** Задаёт базовую цену (тариф либо площадь-как-база). */
  basePrice?: number;
  /** Множитель к базе (коэффициент типа объекта, площади, срочности). */
  coefficient?: number;
  /** Фиксированная надбавка к базе. */
  surcharge?: number;
  /** Доплата за каждый м² свыше порога — требует точного ввода площади. */
  perSqmAbove?: { threshold: number; rate: number };
  /** Цена обсуждается индивидуально — итог не показываем. */
  individual?: boolean;
}

/** Группа выбора «один из» (тариф, тип объекта, диапазон площади). */
export interface CalcGroup {
  id: string;
  label: string;
  hint?: string;
  /** Вариант по умолчанию; если не задан — берётся первый. */
  defaultChoiceId?: string;
  /** Рендерить группу карточками тарифов, а не строкой переключателей. */
  layout?: "tariffs" | "chips";
  choices: CalcChoice[];
}

/** Мультивыбор услуг, цены которых складываются в базу (инженерные изыскания). */
export interface CalcMultiBase {
  id: string;
  label: string;
  hint?: string;
  items: { id: string; label: string; price: number; hint?: string }[];
}

export type CalcOption =
  /** Процентная надбавка к ядру расчёта: срочность, заключение для суда. */
  | {
      kind: "percent";
      id: string;
      label: string;
      hint?: string;
      rate: number;
      /** Опция доступна только при этих выбранных вариантах. */
      requiresChoice?: string[];
    }
  /** Фиксированная сумма поверх расчёта. */
  | {
      kind: "fixed";
      id: string;
      label: string;
      hint?: string;
      amount: number;
      /** Сумма начисляется за каждый месяц (для абонементов). */
      perMonth?: boolean;
      requiresChoice?: string[];
    }
  /** Сумма за количество единиц: км от МКАД, листы сметы. */
  | {
      kind: "perUnit";
      id: string;
      label: string;
      hint?: string;
      unitLabel: string;
      rate: number;
      defaultUnits?: number;
      maxUnits?: number;
      requiresChoice?: string[];
    };

export interface CalcConfig {
  id: string;
  title: string;
  subtitle?: string;
  /** Фиксированная база расчёта, когда уровней обслуживания нет. */
  basePrice?: number;
  /** Подпись фиксированной базы в расшифровке расчёта. */
  basePriceLabel?: string;
  groups: CalcGroup[];
  multiBase?: CalcMultiBase;
  options: CalcOption[];
  /** Абонементная услуга: итог умножается на число месяцев. */
  months?: { label: string; hint?: string; min: number; default: number };
  /** Пояснение под расчётом. */
  note?: string;
}

export interface CalcState {
  /** id группы -> id выбранного варианта. */
  choices: Record<string, string>;
  /** Выбранные позиции мультивыбора. */
  multi: string[];
  /** id опции -> включена. */
  options: Record<string, boolean>;
  /** id опции -> количество единиц. */
  units: Record<string, number>;
  /** Точная площадь для открытых диапазонов. */
  exactArea: number;
  months: number;
}

export interface CalcLine {
  id: string;
  label: string;
  hint?: string;
  amount: number;
  /** Строка выводится как процент, а не как сумма. */
  percent?: number;
}

export interface CalcResult {
  /** Расчёт невозможен — цена индивидуальная. */
  individual: boolean;
  lines: CalcLine[];
  /** Итог за месяц (только для абонементных конфигов). */
  monthly?: number;
  total: number;
}
