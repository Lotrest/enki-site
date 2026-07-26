export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  slug: string;
  category: string;
  title: string;
  shortDescription: string;
  description: string[];
  icon: "key" | "shield" | "search" | "home" | "hammer" | "flask" | "building" | "file" | "scale" | "ruler" | "palette";
  steps?: { title: string; description: string }[];
  secondaryLabel?: string;
  secondaryItems?: string[];
  groupsLabel?: string;
  groups?: {
    title: string;
    intro?: string;
    workLabel?: string;
    work?: string[];
    resultsLabel?: string;
    results?: string[];
    outro?: string[];
  }[];
  checksLabel?: string;
  checks?: string[];
  benefitsLabel?: string;
  benefits?: string[];
  hideLeadForm?: boolean;
  heroTone?: "orange" | "graphite" | "mixed";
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
  image: string;
}

export interface FaqItem {
  question: string;
  intro?: string;
  bulletsLabel?: string;
  bullets?: string[];
  outro?: string;
}

export interface ChecklistGroup {
  title: string;
  subtitle: string;
  items: { label?: string; text: string }[];
}

export type ArticleBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | { type: "divider" };

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  content: ArticleBlock[];
  category: string;
  date: string;
  coverTone: "orange" | "graphite" | "mixed";
  icon: "cable" | "ceiling" | "window" | "calculator" | "landmark" | "scroll";
}
