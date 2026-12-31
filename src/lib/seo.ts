import type { Metadata } from "next";
import {
  SITE_CONFIG,
  type EventItem,
  type Initiative,
  type InsightItem,
} from "@/data/foundation";

/**
 * CMS-ready SEO & GEO metadata fields matching the Foundation Admin Dashboard spec.
 */
export interface CmsSeoFields {
  pageTitle: string;
  slug: string;
  metaTitle: string;
  metaDescription: string;
  focusKeyword: string;
  imageAlt: string;
  schemaType: "WebPage" | "Article" | "Event" | "NGO" | "FAQPage";
  authorName: string;
  publishedDate: string;
  updatedDate: string;
  canonicalUrl?: string;
  noIndex?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  keywords,
  canonicalUrl,
  noIndex = false,
  ogType = "website",
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  keywords?: string[];
  canonicalUrl?: string;
  noIndex?: boolean;
  ogType?: "website" | "article";
}): Metadata {
  const resolvedCanonical = canonicalUrl || `${SITE_CONFIG.url}${path}`;
  const fullOgTitle = absoluteTitle ? title : `${title} | ${SITE_CONFIG.name}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    alternates: {
      canonical: resolvedCanonical,
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
    },
    openGraph: {
      title: fullOgTitle,
      description,
      url: resolvedCanonical,
      siteName: SITE_CONFIG.name,
      type: ogType,
      locale: "en_IN",
    },
    twitter: {
      card: "summary_large_image",
      title: fullOgTitle,
      description,
    },
  };
}

/**
 * Organization / NGO JSON-LD schema for Search Engines & AI Answer Engines (GEO).
 */
export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "NGO",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    description: SITE_CONFIG.description,
    email: SITE_CONFIG.email,
    telephone: SITE_CONFIG.phone,
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.address.street,
      addressLocality: SITE_CONFIG.address.city,
      addressRegion: SITE_CONFIG.address.state,
      postalCode: SITE_CONFIG.address.postalCode,
      addressCountry: "IN",
    },
    sameAs: SITE_CONFIG.socialHandles.map((s) => s.href),
  };
}

export function buildBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_CONFIG.url}${item.path}`,
    })),
  };
}

export function buildFaqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildInitiativeArticleSchema(initiative: Initiative) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: initiative.seo.metaTitle || `${initiative.title} — ${SITE_CONFIG.name}`,
    description: initiative.seo.metaDescription || initiative.summary,
    keywords: initiative.seo.focusKeyword,
    articleSection: initiative.category,
    datePublished: initiative.seo.publishedDate,
    dateModified: initiative.seo.updatedDate,
    author: {
      "@type": "Organization",
      name: initiative.seo.authorName || SITE_CONFIG.name,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
    spatialCoverage: initiative.geographicalCoverage.map((place) => ({
      "@type": "Place",
      name: place,
    })),
    mainEntityOfPage: `${SITE_CONFIG.url}/initiatives/${initiative.slug}`,
  };
}

export function buildInsightArticleSchema(insight: InsightItem) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: insight.seo.metaTitle || insight.title,
    description: insight.seo.metaDescription || insight.summary,
    keywords: insight.seo.focusKeyword,
    articleSection: insight.kind,
    datePublished: insight.seo.publishedDate,
    dateModified: insight.seo.updatedDate,
    author: {
      "@type": "Person",
      name: insight.author,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
    mainEntityOfPage: `${SITE_CONFIG.url}/insights/${insight.slug}`,
  };
}

export function buildEventSchema(event: EventItem) {
  const isHybrid = event.location.toLowerCase().includes("live stream");

  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title,
    description: event.summary,
    startDate: event.isoDate,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: isHybrid
      ? "https://schema.org/MixedEventAttendanceMode"
      : "https://schema.org/OfflineEventAttendanceMode",
    location: isHybrid
      ? [
          {
            "@type": "Place",
            name: event.location,
            address: {
              "@type": "PostalAddress",
              addressCountry: "IN",
            },
          },
          {
            "@type": "VirtualLocation",
            url: `${SITE_CONFIG.url}/events`,
          },
        ]
      : {
          "@type": "Place",
          name: event.location,
          address: {
            "@type": "PostalAddress",
            addressCountry: "IN",
          },
        },
    organizer: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
  };
}
