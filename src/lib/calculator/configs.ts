import type { CalcChoice, CalcConfig } from "./types";

/**
 * Цены и коэффициенты взяты из ТЗ заказчика.
 *
 * Места, где ТЗ неоднозначно, помечены как ДОПУЩЕНИЕ — их нужно подтвердить
 * у заказчика. Менять достаточно чисел в этом файле, логика расчёта в
 * ./compute.ts от них не зависит.
 */

const URGENT_RATE = 0.3;
const MKAD_RATE_PER_KM = 100;

/**
 * Надбавки за площадь для жилых объектов.
 *
 * ТЗ: «от 0 до 50м2 — фиксированный выезд по тарифу. От 100 до 150м2 +10.000р.
 * От 150 до 250м2 +7000р, от 250+ за каждый м2 плюсом по 150 рублей».
 *
 * ДОПУЩЕНИЕ 1: диапазон 50–100 м² в ТЗ пропущен — поставили +5 000 ₽.
 * ДОПУЩЕНИЕ 2: надбавки считаем накопительными, поэтому 150–250 м² это
 *   10 000 + 7 000 = 17 000 ₽. При буквальном чтении (+7 000 вместо +10 000)
 *   дом площадью 200 м² стоил бы дешевле дома в 120 м².
 * ДОПУЩЕНИЕ 3: 150 ₽/м² начисляем за метры СВЫШЕ 250, а не за всю площадь.
 */
const RESIDENTIAL_AREA_CHOICES: CalcChoice[] = [
  { id: "area-50", label: "до 50 м²" },
  { id: "area-100", label: "50–100 м²", surcharge: 5000 },
  { id: "area-150", label: "100–150 м²", surcharge: 10000 },
  { id: "area-250", label: "150–250 м²", surcharge: 17000 },
  {
    id: "area-250plus",
    label: "250 м² и больше",
    surcharge: 17000,
    perSqmAbove: { threshold: 250, rate: 150 },
  },
];

/** Минимальный выезд для жилых объектов — база расчёта. */
const RESIDENTIAL_BASE_PRICE = 25000;

function residentialOptions(): CalcConfig["options"] {
  return [
    {
      kind: "percent",
      id: "urgent",
      label: "Срочный выезд (24 часа)",
      hint: "+30% к стоимости",
      rate: URGENT_RATE,
    },
    { kind: "fixed", id: "revisit", label: "Повторный выезд после устранения", amount: 7000 },
    {
      kind: "perUnit",
      id: "mkad",
      label: "Расстояние от МКАД",
      unitLabel: "км",
      rate: MKAD_RATE_PER_KM,
      defaultUnits: 10,
      maxUnits: 500,
    },
    {
      kind: "perUnit",
      id: "estimate",
      label: "Составление сметы",
      unitLabel: "листов",
      rate: 3000,
      defaultUnits: 1,
      maxUnits: 50,
    },
    {
      kind: "perUnit",
      id: "defects",
      label: "Дефектный лист",
      unitLabel: "листов",
      rate: 1500,
      defaultUnits: 1,
      maxUnits: 50,
    },
  ];
}

export const apartmentCalcConfig: CalcConfig = {
  id: "apartment",
  title: "Квартира или апартаменты",
  subtitle: "Укажите площадь объекта и нужные опции",
  basePrice: RESIDENTIAL_BASE_PRICE,
  basePriceLabel: "Минимальный выезд",
  groups: [
    {
      id: "area",
      label: "Площадь объекта",
      layout: "chips",
      defaultChoiceId: "area-100",
      choices: RESIDENTIAL_AREA_CHOICES,
    },
  ],
  options: residentialOptions(),
};

export const houseCalcConfig: CalcConfig = {
  id: "house",
  title: "Дом или коттедж",
  subtitle: "Укажите площадь объекта и нужные опции",
  basePrice: RESIDENTIAL_BASE_PRICE,
  basePriceLabel: "Минимальный выезд",
  groups: [
    {
      id: "area",
      label: "Площадь объекта",
      layout: "chips",
      defaultChoiceId: "area-150",
      choices: RESIDENTIAL_AREA_CHOICES,
    },
  ],
  options: residentialOptions(),
};

/**
 * Коммерческие и административные объекты.
 *
 * ДОПУЩЕНИЕ 4: коэффициенты площади для коммерции в ТЗ не указаны — есть только
 *   диапазоны и приписка «расчёт брать по схеме базового тарифа до 200 м²».
 *   Поставили лестницу 1,0 / 1,3 / 1,6 / 2,0 / 2,5 по образцу изысканий.
 * ДОПУЩЕНИЕ 5: цена расширенного тепловизионного контроля в ТЗ не указана —
 *   взяли 25 000 ₽ из раздела доп. услуг («до 25 000 ₽ для дома/офиса»).
 * ДОПУЩЕНИЕ 6: процент за экспресс-выезд для коммерции не указан — взяли те же
 *   30%, что и для жилых объектов.
 *
 * Коэффициенты типа здания взяты из таблицы раздела «Конструктор услуг».
 * Обрати внимание: в других разделах ТЗ у ТЦ стоит 1,3, а у кафе 1,2 или 1,4 —
 * расхождение нужно подтвердить у заказчика.
 */
export const commercialCalcConfig: CalcConfig = {
  id: "commercial",
  title: "Коммерческий объект",
  subtitle: "Офисы, ТЦ, склады, кафе, административные здания",
  basePrice: 45000,
  basePriceLabel: "Базовая стоимость обследования",
  groups: [
    {
      id: "building",
      label: "Тип здания",
      layout: "chips",
      choices: [
        { id: "office", label: "Офис / БЦ", coefficient: 1 },
        { id: "mall", label: "ТЦ / ТРЦ", coefficient: 1.2, hint: "больше инженерии, пожарные нормы" },
        { id: "warehouse", label: "Склад / производство", coefficient: 1.1, hint: "полы, ворота" },
        { id: "cafe", label: "Кафе / ресторан", coefficient: 1.3, hint: "вентиляция, СанПиН" },
        { id: "admin", label: "Административное", coefficient: 1 },
      ],
    },
    {
      id: "area",
      label: "Площадь здания",
      layout: "chips",
      choices: [
        { id: "c-area-200", label: "до 200 м²", coefficient: 1 },
        { id: "c-area-500", label: "200–500 м²", coefficient: 1.3 },
        { id: "c-area-1000", label: "500–1000 м²", coefficient: 1.6 },
        { id: "c-area-3000", label: "1000–3000 м²", coefficient: 2 },
        { id: "c-area-3000plus", label: "3000 м² и больше", coefficient: 2.5 },
      ],
    },
  ],
  options: [
    {
      kind: "percent",
      id: "urgent",
      label: "Экспресс-выезд (24 часа)",
      hint: "+30% к стоимости",
      rate: URGENT_RATE,
    },
    {
      kind: "percent",
      id: "recheck",
      label: "Повторный осмотр после устранения",
      hint: "+30% к стоимости",
      rate: 0.3,
    },
    {
      kind: "fixed",
      id: "thermal",
      label: "Расширенный тепловизионный контроль",
      hint: "термография всего фасада",
      amount: 25000,
    },
    { kind: "fixed", id: "tender", label: "Подготовка техзадания для тендера", amount: 30000 },
    {
      kind: "perUnit",
      id: "mkad",
      label: "Расстояние от МКАД",
      unitLabel: "км",
      rate: MKAD_RATE_PER_KM,
      defaultUnits: 10,
      maxUnits: 500,
    },
  ],
  note: "Для юридических лиц работаем по договору с закрывающими документами.",
};

/**
 * Инженерные изыскания.
 *
 * Единственный калькулятор, полностью описанный в ТЗ, включая проверочный
 * пример: 255 000 × 1,3 × 1,4 + 15 000 = 479 100 ₽.
 *
 * ВНИМАНИЕ: в ТЗ перечислены гидрометеорологические изыскания, которых нет
 * среди услуг сайта, и не указаны инженерно-технические, которые есть.
 */
export const surveysCalcConfig: CalcConfig = {
  id: "surveys",
  title: "Инженерные изыскания",
  subtitle: "Выберите виды изысканий и параметры участка",
  multiBase: {
    id: "kinds",
    label: "Что нужно провести",
    hint: "Для прохождения госэкспертизы чаще всего требуется полный комплекс",
    items: [
      { id: "geodesy", label: "Инженерно-геодезические", hint: "топосъёмка, план", price: 35000 },
      { id: "geology", label: "Инженерно-геологические", hint: "бурение, лаборатория", price: 90000 },
      { id: "ecology", label: "Инженерно-экологические", hint: "почва, вода, радиация, газ", price: 70000 },
      { id: "hydro", label: "Инженерно-гидрометеорологические", price: 60000 },
    ],
  },
  groups: [
    {
      id: "building",
      label: "Тип объекта",
      layout: "chips",
      choices: [
        { id: "office", label: "Офис / административное", coefficient: 1 },
        { id: "warehouse", label: "Склад / производство", coefficient: 1.1 },
        { id: "mall", label: "Торговый центр", coefficient: 1.3 },
        { id: "cafe", label: "Кафе / ресторан", coefficient: 1.4 },
      ],
    },
    {
      id: "plot",
      label: "Площадь участка",
      hint: "Влияет на число скважин, точек отбора проб и объём топосъёмки",
      layout: "chips",
      choices: [
        { id: "plot-10", label: "до 10 соток", coefficient: 1 },
        { id: "plot-30", label: "10–30 соток", coefficient: 1.2 },
        { id: "plot-50", label: "30–50 соток", coefficient: 1.4 },
        { id: "plot-1ga", label: "0,5–1 га", coefficient: 1.6 },
        { id: "plot-3ga", label: "1–3 га", coefficient: 2 },
        { id: "plot-3plus", label: "более 3 га", coefficient: 2.5 },
      ],
    },
  ],
  options: [
    {
      kind: "percent",
      id: "urgent",
      label: "Срочное выполнение",
      hint: "срок в 2 раза меньше, +30%",
      rate: URGENT_RATE,
    },
    {
      kind: "percent",
      id: "court",
      label: "Заключение для суда",
      hint: "усиленная юридическая форма, +20%",
      rate: 0.2,
    },
    { kind: "fixed", id: "bim", label: "3D-модель участка для BIM", amount: 15000 },
  ],
  note: "Выезд в другой регион (более 100 км от офиса) и получение технических условий на подключение сетей считаются индивидуально.",
};

/**
 * Строительный контроль и технический надзор — абонементная услуга.
 *
 * Полностью описан в ТЗ, включая три проверочных примера:
 *   склад 2000 м², базовый:   30 000 × 1,1 × 1,4 = 46 200 ₽/мес
 *   ТЦ 8000 м², стандартный + срочный старт: 55 000 × 1,3 × 1,8 × 1,2 ≈ 154 440 ₽/мес
 *   офис 300 м², полное:      95 000 × 1,0 × 0,7 = 66 500 ₽/мес
 *
 * Базовая цена дана для площади 500–1500 м² и типа «Офис» — поэтому эти
 * варианты выбраны по умолчанию.
 */
export const constructionControlCalcConfig: CalcConfig = {
  id: "construction-control",
  title: "Строительный контроль и технический надзор",
  subtitle: "Без юридического пакета — только контроль стройки",
  groups: [
    {
      id: "tariff",
      label: "Объём контроля",
      layout: "tariffs",
      choices: [
        {
          id: "cc-basic",
          label: "Базовый",
          hint: "30 000 ₽/мес",
          basePrice: 30000,
          features: ["Выезд инженера 2 раза в месяц", "Фотофиксация", "Акты скрытых работ"],
        },
        {
          id: "cc-standard",
          label: "Стандартный",
          hint: "55 000 ₽/мес",
          basePrice: 55000,
          features: [
            "Выезд 1 раз в неделю + удалённый контроль",
            "Ведомость дефектов",
            "Проверка документации",
          ],
        },
        {
          id: "cc-full",
          label: "Полное сопровождение",
          hint: "95 000 ₽/мес",
          basePrice: 95000,
          features: [
            "Выезд 3 и более раз в неделю",
            "Онлайн-чат для подрядчика",
            "Круглосуточный мониторинг",
          ],
        },
      ],
    },
    {
      id: "building",
      label: "Тип объекта",
      layout: "chips",
      choices: [
        { id: "office", label: "Офис / административное", coefficient: 1 },
        { id: "warehouse", label: "Склад / производство", coefficient: 1.1 },
        { id: "mall", label: "Торговый центр", coefficient: 1.3 },
        { id: "cafe", label: "Кафе / ресторан", coefficient: 1.2 },
      ],
    },
    {
      id: "area",
      label: "Площадь объекта",
      layout: "chips",
      defaultChoiceId: "cc-area-1500",
      choices: [
        { id: "cc-area-500", label: "до 500 м²", coefficient: 0.7 },
        { id: "cc-area-1500", label: "500–1500 м²", coefficient: 1 },
        { id: "cc-area-5000", label: "1500–5000 м²", coefficient: 1.4 },
        { id: "cc-area-15000", label: "5000–15 000 м²", coefficient: 1.8 },
        { id: "cc-area-15000plus", label: "более 15 000 м²", coefficient: 2.2 },
      ],
    },
  ],
  months: { label: "Срок строительства", hint: "минимум 2 месяца", min: 2, default: 6 },
  options: [
    {
      kind: "percent",
      id: "urgent-start",
      label: "Срочный старт (выезд за 48 часов)",
      hint: "+20% к стоимости",
      rate: 0.2,
    },
    {
      kind: "fixed",
      id: "extended-docs",
      label: "Расширенная документация",
      hint: "еженедельный отчёт со всеми фото и замерами",
      amount: 15000,
      perMonth: true,
    },
    {
      kind: "fixed",
      id: "revisit",
      label: "Повторный выезд после устранения дефектов",
      hint: "разово, контроль исправлений",
      amount: 7000,
    },
  ],
  note: "При договоре на срок от 6 месяцев — скидка 10% на весь период. Скидка не учтена в расчёте.",
};

/** Калькуляторы для блока «объектная экспертиза» — переключаются вкладками. */
export const objectCalcConfigs = [apartmentCalcConfig, houseCalcConfig, commercialCalcConfig];
