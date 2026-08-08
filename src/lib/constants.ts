import type { NavItem } from "@/types";

export const SITE_NAME = "ЭНКИ";
export const SITE_TITLE = "ЭНКИ — строительный контроль и независимая экспертиза";
export const SITE_DESCRIPTION =
  "Независимый строительный контроль, приёмка квартир, техническая экспертиза и юридическое сопровождение в Москве. Инженеры с допуском СРО.";
export const SITE_URL = "https://sk-enkistroy.ru";

export const NAV_ITEMS: NavItem[] = [
  { label: "Главная", href: "/#home" },
  { label: "Услуги", href: "/#services" },
  { label: "Преимущества", href: "/#advantages" },
  { label: "Документы", href: "/#documents" },
  { label: "Статьи", href: "/#articles" },
  { label: "Контакты", href: "/#footer" },
];

export const COMPANY = {
  phone: "+7 (495) 230-11-15",
  phoneHref: "tel:+74952301115",
  email: "expert@sk-enkistroy.ru",
  address: "108811, Москва, Киевское шоссе, 22-й км, 4с1кА",
  // Те же данные по частям — нужны для разметки организации,
  // где город и индекс должны лежать в отдельных полях.
  postalCode: "108811",
  city: "Москва",
  region: "Москва",
  street: "Киевское шоссе, 22-й км, 4с1кА",
  hours: "Пн–Сб 10:00–19:00, Вс — выходной",
  ogrn: "1244000006326",
  inn: "4000016047",
  kpp: "400001001",
  telegram: "https://t.me/+79067000335",
  vk: "https://vk.com/",
  whatsapp: "https://wa.me/74952301115",
  max: "https://max.ru/u/f9LHodD0cOLARh8eHaXl3-N7Hf8-qGOcbCVwNIVosRxr_ZIYV0ChaNbiRaI",
};
