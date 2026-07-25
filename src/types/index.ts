export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  slug: string;
  category: string;
  title: string;
  shortDescription: string;
  description: string;
  icon: "key" | "shield" | "search" | "home" | "hammer" | "flask" | "building" | "file" | "scale" | "ruler";
  steps: { title: string; description: string }[];
  benefits: string[];
}

export interface PricingPlan {
  slug: string;
  name: string;
  tagline: string;
  features: string[];
  result: string;
}

export interface Advantage {
  title: string;
  description: string;
  icon: "badge" | "independent" | "eye" | "layers" | "cycle" | "transparency" | "book" | "safety";
  subItems?: string[];
}

export interface DocumentItem {
  title: string;
  description: string;
  type: "СРО" | "Реестр" | "Допуск" | "Устав" | "Страхование";
}

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  category: string;
  date: string;
  coverTone: "orange" | "graphite" | "mixed";
}
