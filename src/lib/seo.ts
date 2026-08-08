import { COMPANY, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/constants";
import type { Article, ServiceItem } from "@/types";

const PLACEHOLDER_SOCIALS = ["https://t.me/", "https://vk.com/", "https://max.ru/"];

function realSocialLinks() {
  return [COMPANY.telegram, COMPANY.vk, COMPANY.max].filter(
    (url) => url && !PLACEHOLDER_SOCIALS.includes(url),
  );
}

function stripMarkdownLinks(text: string) {
  return text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
}

export function organizationJsonLd() {
  const sameAs = realSocialLinks();

  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    // Старый сайт много лет писался латиницей — помогает по брендовым запросам
    alternateName: "ENKI",
    legalName: `ООО «${SITE_NAME}»`,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    logo: `${SITE_URL}/icon.png`,
    image: `${SITE_URL}/opengraph-image`,
    email: COMPANY.email,
    telephone: COMPANY.phone,
    priceRange: "₽₽",
    // Разбито на поля, а не свалено одной строкой: так поисковики
    // достоверно понимают город, а не угадывают его из текста.
    address: {
      "@type": "PostalAddress",
      postalCode: COMPANY.postalCode,
      addressLocality: COMPANY.city,
      addressRegion: COMPANY.region,
      streetAddress: COMPANY.street,
      addressCountry: "RU",
    },
    areaServed: [
      { "@type": "City", name: "Москва" },
      { "@type": "AdministrativeArea", name: "Московская область" },
    ],
    taxID: COMPANY.inn,
    vatID: COMPANY.kpp,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "10:00",
        closes: "19:00",
      },
    ],
    ...(sameAs.length > 0 && { sameAs }),
  };
}

export function serviceJsonLd(service: ServiceItem) {
  const description =
    service.description.length > 0
      ? stripMarkdownLinks(service.description.join(" "))
      : service.metaDescription ?? service.shortDescription;

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description,
    provider: {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
    },
    areaServed: "RU",
    serviceType: service.category,
    url: `${SITE_URL}/services/${service.slug}`,
  };
}

export function articleJsonLd(article: Article) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription ?? article.excerpt,
    image: `${SITE_URL}/articles/${article.slug}/opengraph-image`,
    datePublished: article.date,
    dateModified: article.date,
    articleSection: article.category,
    author: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/icon.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/articles/${article.slug}`,
    },
    url: `${SITE_URL}/articles/${article.slug}`,
  };
}

export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
