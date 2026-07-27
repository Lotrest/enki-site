import type { ServiceItem } from "@/types";

export const CAT_COMMERCIAL = "Коммерческие, административные, муниципальные и гос. объекты";
export const CAT_RESIDENTIAL = "Жилые дома, коттеджи, дачи и квартиры";
export const CAT_SURVEYS = "Инженерные изыскания";

export const services: ServiceItem[] = [
  {
    slug: "obsledovanie-do-posle-rekonstrukcii-kommercheskih",
    category: CAT_COMMERCIAL,
    title: "Обследование зданий и сооружений до или после реконструкции (сноса)",
    shortDescription: "Фиксируем техническое состояние объекта перед началом или после завершения реконструкции либо демонтажа.",
    description: ["Фиксируем техническое состояние объекта перед началом или после завершения реконструкции либо демонтажа."],
    icon: "search",
  },
  {
    slug: "obsledovanie-kategorii-tehnicheskogo-sostoyaniya-kommercheskih",
    category: CAT_COMMERCIAL,
    title: "Обследование зданий и сооружений на предмет определения категории технического состояния",
    shortDescription: "Определяем категорию технического состояния здания или сооружения в соответствии с нормативными требованиями.",
    description: ["Определяем категорию технического состояния здания или сооружения в соответствии с нормативными требованиями."],
    icon: "search",
  },
  {
    slug: "obsledovanie-pered-kapremontom-kommercheskih",
    category: CAT_COMMERCIAL,
    title: "Обследование зданий и сооружений перед капитальным ремонтом",
    shortDescription: "Оцениваем состояние конструкций объекта перед капитальным ремонтом, чтобы точно определить объём необходимых работ.",
    description: ["Оцениваем состояние конструкций объекта перед капитальным ремонтом, чтобы точно определить объём необходимых работ."],
    icon: "search",
  },
  {
    slug: "ekspertiza-kontrolya-kachestva-kommercheskih",
    category: CAT_COMMERCIAL,
    title: "Экспертиза контроля качества строительства, ремонта, устройства инженерных сетей с расчётом сметной стоимости устранения недостатков",
    shortDescription: "Проверяем качество строительных, ремонтных и инженерных работ и рассчитываем стоимость устранения выявленных недостатков.",
    description: ["Проверяем качество строительных, ремонтных и инженерных работ и рассчитываем стоимость устранения выявленных недостатков."],
    icon: "shield",
  },
  {
    slug: "audit-obyoma-i-stoimosti-rabot-kommercheskih",
    category: CAT_COMMERCIAL,
    title: "Аудит объёма и стоимости выполненных работ",
    shortDescription: "Проверяем фактически выполненные объёмы работ и их стоимость на соответствие смете и договору.",
    description: ["Проверяем фактически выполненные объёмы работ и их стоимость на соответствие смете и договору."],
    icon: "file",
  },
  {
    slug: "ekspertiza-kapitalnosti-kommercheskih",
    category: CAT_COMMERCIAL,
    title: "Экспертиза на предмет капитальности/некапитальности строения",
    shortDescription: "Определяем, относится ли строение к капитальным объектам, с юридически значимым экспертным заключением.",
    description: ["Определяем, относится ли строение к капитальным объектам, с юридически значимым экспертным заключением."],
    icon: "building",
  },
  {
    slug: "ekspertiza-pered-pokupkoy-kommercheskih",
    category: CAT_COMMERCIAL,
    title: "Экспертиза перед покупкой",
    shortDescription: "Технический аудит коммерческого, административного или государственного объекта перед сделкой купли-продажи.",
    description: ["Технический аудит коммерческого, административного или государственного объекта перед сделкой купли-продажи."],
    icon: "key",
  },
  {
    slug: "vydel-doli-v-nature-kommercheskih",
    category: CAT_COMMERCIAL,
    title: "Выдел доли в натуре (раздел имущества)",
    shortDescription: "Готовим техническое обоснование для выдела доли в натуре при разделе имущества по нежилым объектам.",
    description: ["Готовим техническое обоснование для выдела доли в натуре при разделе имущества по нежилым объектам."],
    icon: "scale",
  },
  {
    slug: "ekspertiza-neotdelimyh-uluchsheniy-kommercheskih",
    category: CAT_COMMERCIAL,
    title: "Экспертиза неотделимых улучшений",
    shortDescription: "Оцениваем и документально подтверждаем неотделимые улучшения коммерческого или административного объекта.",
    description: ["Оцениваем и документально подтверждаем неотделимые улучшения коммерческого или административного объекта."],
    icon: "building",
  },
  {
    slug: "ekspertiza-pozharnyh-norm-kommercheskih",
    category: CAT_COMMERCIAL,
    title: "Экспертиза на соответствие пожарных норм строений на ЗУ",
    shortDescription: "Проверяем соответствие строений на земельном участке требованиям пожарной безопасности.",
    description: ["Проверяем соответствие строений на земельном участке требованиям пожарной безопасности."],
    icon: "shield",
  },
  {
    slug: "poverochnye-raschety-kommercheskih",
    category: CAT_COMMERCIAL,
    title: "Поверочные расчёты несущей способности конструкций (любых)",
    shortDescription: "Выполняем поверочные расчёты несущей способности строительных конструкций любого типа.",
    description: ["Выполняем поверочные расчёты несущей способности строительных конструкций любого типа."],
    icon: "ruler",
  },
  {
    slug: "proektnye-resheniya-usileniya-kommercheskih",
    category: CAT_COMMERCIAL,
    title: "Проектные решения по усилению строительных конструкций",
    shortDescription: "Разрабатываем проектные решения по усилению несущих конструкций на основании результатов обследования.",
    description: ["Разрабатываем проектные решения по усилению несущих конструкций на основании результатов обследования."],
    icon: "ruler",
  },
  {
    slug: "stroykontrol-nadzor-kommercheskih",
    category: CAT_COMMERCIAL,
    title: "Строительный контроль/надзор",
    shortDescription: "Независимый строительный контроль и технический надзор на объектах коммерческого и государственного назначения.",
    description: ["Независимый строительный контроль и технический надзор на объектах коммерческого и государственного назначения."],
    icon: "hammer",
  },
  {
    slug: "recenziya-otcheta-kommercheskih",
    category: CAT_COMMERCIAL,
    title: "Рецензия на строительный отчёт/экспертизу",
    shortDescription: "Готовим рецензию на существующий строительный отчёт или экспертное заключение с проверкой обоснованности выводов.",
    description: ["Готовим рецензию на существующий строительный отчёт или экспертное заключение с проверкой обоснованности выводов."],
    icon: "file",
  },

  {
    slug: "ekspertiza-kontrolya-kachestva-zhilyh",
    category: CAT_RESIDENTIAL,
    title: "Экспертиза контроля качества выполненных работ (строительство, ремонт, отделка)",
    shortDescription: "Проверяем качество строительных, ремонтных и отделочных работ в доме, коттедже, даче или квартире.",
    description: ["Проверяем качество строительных, ремонтных и отделочных работ в доме, коттедже, даче или квартире."],
    icon: "shield",
  },
  {
    slug: "ekspertiza-pri-pokupke-materinskiy-kapital",
    category: CAT_RESIDENTIAL,
    title: "Строительно-техническая экспертиза при покупке дома с использованием материнского капитала",
    shortDescription: "Готовим экспертное заключение о техническом состоянии дома для сделки с использованием средств материнского капитала.",
    description: ["Готовим экспертное заключение о техническом состоянии дома для сделки с использованием средств материнского капитала."],
    icon: "key",
  },
  {
    slug: "audit-obyoma-i-stoimosti-zhilyh",
    category: CAT_RESIDENTIAL,
    title: "Аудит объёма и стоимости выполненных работ и затраченных материалов",
    shortDescription: "Проверяем фактические объёмы и стоимость выполненных работ и использованных материалов на соответствие смете.",
    description: ["Проверяем фактические объёмы и стоимость выполненных работ и использованных материалов на соответствие смете."],
    icon: "file",
  },
  {
    slug: "ekspertiza-zaliva-pozhara-zhilyh",
    category: CAT_RESIDENTIAL,
    title: "Экспертиза залива (пожара, от арендаторов), определение причины/виновника, оценка",
    shortDescription: "Устанавливаем причину и виновника залива или пожара, оцениваем причинённый ущерб.",
    description: ["Устанавливаем причину и виновника залива или пожара, оцениваем причинённый ущерб."],
    icon: "search",
  },
  {
    slug: "ekspertiza-pereplanirovki-zhilyh",
    category: CAT_RESIDENTIAL,
    title: "Экспертиза перепланировки",
    shortDescription: "Проверяем перепланировку на соответствие нормативным требованиям и готовим документы для узаконивания.",
    description: ["Проверяем перепланировку на соответствие нормативным требованиям и готовим документы для узаконивания."],
    icon: "ruler",
  },
  {
    slug: "ekspertiza-kapitalnosti-zhilyh",
    category: CAT_RESIDENTIAL,
    title: "Экспертиза капитальности/некапитальности строения",
    shortDescription: "Определяем, относится ли жилое строение к капитальным объектам, с экспертным заключением.",
    description: ["Определяем, относится ли жилое строение к капитальным объектам, с экспертным заключением."],
    icon: "building",
  },
  {
    slug: "ekspertiza-zhiloe-nezhiloe-zhilyh",
    category: CAT_RESIDENTIAL,
    title: "Экспертиза «жилое/нежилое строение» (аварийное, ветхое, самовольное строение)",
    shortDescription: "Определяем статус строения — жилое или нежилое, аварийное, ветхое или самовольное — с экспертным заключением.",
    description: ["Определяем статус строения — жилое или нежилое, аварийное, ветхое или самовольное — с экспертным заключением."],
    icon: "building",
  },
  {
    slug: "ekspertiza-pered-pokupkoy-zhilyh",
    category: CAT_RESIDENTIAL,
    title: "Экспертиза перед покупкой",
    shortDescription: "Технический аудит дома, коттеджа, дачи или квартиры перед сделкой купли-продажи.",
    description: ["Технический аудит дома, коттеджа, дачи или квартиры перед сделкой купли-продажи."],
    icon: "key",
  },
  {
    slug: "priemka-ot-zastroyshchika-zhilyh",
    category: CAT_RESIDENTIAL,
    title: "Приёмка от застройщика",
    shortDescription: "Профессиональная приёмка дома или квартиры от застройщика с фиксацией дефектов до подписания акта.",
    description: ["Профессиональная приёмка дома или квартиры от застройщика с фиксацией дефектов до подписания акта."],
    icon: "key",
  },
  {
    slug: "vydel-doli-v-nature-zhilyh",
    category: CAT_RESIDENTIAL,
    title: "Выдел доли в натуре (раздел имущества)",
    shortDescription: "Готовим техническое обоснование для выдела доли в натуре при разделе жилого имущества.",
    description: ["Готовим техническое обоснование для выдела доли в натуре при разделе жилого имущества."],
    icon: "scale",
  },
  {
    slug: "ekspertiza-tehnicheskogo-sostoyaniya-zhilyh",
    category: CAT_RESIDENTIAL,
    title: "Экспертиза технического состояния",
    shortDescription: "Комплексная оценка технического состояния дома, коттеджа, дачи или квартиры.",
    description: ["Комплексная оценка технического состояния дома, коттеджа, дачи или квартиры."],
    icon: "search",
  },
  {
    slug: "ekspertiza-neotdelimyh-uluchsheniy-zhilyh",
    category: CAT_RESIDENTIAL,
    title: "Экспертиза неотделимых улучшений",
    shortDescription: "Оцениваем и документально подтверждаем неотделимые улучшения жилого объекта.",
    description: ["Оцениваем и документально подтверждаем неотделимые улучшения жилого объекта."],
    icon: "home",
  },
  {
    slug: "ekspertiza-pozharnyh-norm-zhilyh",
    category: CAT_RESIDENTIAL,
    title: "Экспертиза на соответствие пожарных норм строений на ЗУ",
    shortDescription: "Проверяем соответствие жилых строений на участке требованиям пожарной безопасности.",
    description: ["Проверяем соответствие жилых строений на участке требованиям пожарной безопасности."],
    icon: "shield",
  },
  {
    slug: "poverochnye-raschety-zhilyh",
    category: CAT_RESIDENTIAL,
    title: "Поверочные расчёты несущей способности конструкций (любых)",
    shortDescription: "Выполняем поверочные расчёты несущей способности конструкций жилого дома любого типа.",
    description: ["Выполняем поверочные расчёты несущей способности конструкций жилого дома любого типа."],
    icon: "ruler",
  },
  {
    slug: "proektnye-resheniya-zhilyh",
    category: CAT_RESIDENTIAL,
    title: "Проектные решения",
    shortDescription: "Разрабатываем проектные решения по итогам обследования жилого объекта.",
    description: ["Разрабатываем проектные решения по итогам обследования жилого объекта."],
    icon: "ruler",
  },
  {
    slug: "stroykontrol-nadzor-zhilyh",
    category: CAT_RESIDENTIAL,
    title: "Строительный контроль/надзор",
    shortDescription: "Независимый строительный контроль и технический надзор при строительстве или ремонте жилого объекта.",
    description: ["Независимый строительный контроль и технический надзор при строительстве или ремонте жилого объекта."],
    icon: "hammer",
  },

  {
    slug: "inzhenerno-geologicheskie-izyskaniya",
    category: CAT_SURVEYS,
    title: "Инженерно-геологические изыскания",
    shortDescription: "Исследуем грунты участка, определяем риски просадки, подтопления и агрессивность грунтов.",
    description: ["Исследуем грунты участка, определяем риски просадки, подтопления и агрессивность грунтов."],
    icon: "flask",
  },
  {
    slug: "inzhenerno-ekologicheskie-izyskaniya",
    category: CAT_SURVEYS,
    title: "Инженерно-экологические изыскания",
    shortDescription: "Оцениваем экологическое состояние территории и определяем риски для безопасного строительства.",
    description: ["Оцениваем экологическое состояние территории и определяем риски для безопасного строительства."],
    icon: "flask",
  },
  {
    slug: "inzhenerno-geodezicheskie-izyskaniya",
    category: CAT_SURVEYS,
    title: "Инженерно-геодезические изыскания",
    shortDescription: "Выполняем топографическую съёмку и геодезическую разбивку для проектирования и строительства.",
    description: ["Выполняем топографическую съёмку и геодезическую разбивку для проектирования и строительства."],
    icon: "ruler",
  },
  {
    slug: "inzhenerno-tehnicheskie-izyskaniya",
    category: CAT_SURVEYS,
    title: "Инженерно-технические изыскания",
    shortDescription: "Комплексно обследуем инженерные условия участка перед проектированием и строительством.",
    description: ["Комплексно обследуем инженерные условия участка перед проектированием и строительством."],
    icon: "search",
  },

  {
    slug: "yuridicheskoe-soprovozhdenie",
    category: "Сопутствующие услуги",
    title: "Юридическое сопровождение",
    shortDescription: "Помогаем оформить претензии и защитить интересы в спорах о качестве строительства.",
    description: [],
    icon: "scale",
    checksLabel: "Что входит в услугу:",
    checks: [
      "Договорная работа с подрядчиком / заказчиком",
      "Представление интересов в суде по спорным вопросам",
      "Юридическое консультирование по вопросам строительства и ремонтов",
      "Анализ договоров долевого участия, сопровождение сделок",
      "Досудебное урегулирование споров с Застройщиками",
      "Взыскание неустойки при нарушении сроков передачи объекта",
      "Разрешение споров с Застройщиками по выявленным строительным недостаткам",
      "Защита при банкротстве Застройщиков",
    ],
    benefitsLabel: "Стоимость услуг:",
    benefits: [
      "Консультации — от 3 000 руб.",
      "Составление досудебных претензий и исков — от 5 000 руб.",
      "Сопровождение — от 25 000 руб.",
    ],
    hideLeadForm: true,
  },
];

export const categorySlugs: Record<string, string> = {
  [CAT_COMMERCIAL]: "kommercheskie-i-gos-obyekty",
  [CAT_RESIDENTIAL]: "zhilye-doma-i-kvartiry",
  [CAT_SURVEYS]: "inzhenernye-izyskaniya",
};

export function getCategoryByCategorySlug(categorySlug: string) {
  return Object.entries(categorySlugs).find(([, slug]) => slug === categorySlug)?.[0];
}

export function getServicesByCategorySlug(categorySlug: string) {
  const category = getCategoryByCategorySlug(categorySlug);
  if (!category) return [];
  return services.filter((service) => service.category === category);
}

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function getRelatedServices(slug: string, limit = 3) {
  const current = getServiceBySlug(slug);
  if (!current) return services.slice(0, limit);
  return services.filter((s) => s.slug !== slug && s.category === current.category).slice(0, limit);
}
