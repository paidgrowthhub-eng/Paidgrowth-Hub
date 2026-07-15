import { Metadata } from "next";

const SITE_NAME = "Paid Growth Hub";
const SITE_URL = "https://paidgrowthhub.com";
const DEFAULT_DESCRIPTION =
  "Paid Growth Hub helps local businesses in the UK, USA, Australia & Canada get more calls, leads and customers through Google Business Profile Optimization, Local SEO, Website Design, Google Ads & Facebook Ads.";

interface SEOProps {
  title: string;
  description?: string;
  path?: string;
  keywords?: string[];
}

export function buildMetadata({
  title,
  description = DEFAULT_DESCRIPTION,
  path = "",
  keywords = [],
}: SEOProps): Metadata {
  const url = `${SITE_URL}${path}`;
  const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;

  return {
    title: fullTitle,
    description,
    keywords: [
      "local business marketing",
      "Google Business Profile optimization",
      "local SEO agency",
      "digital marketing agency",
      ...keywords,
    ],
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_US",
      type: "website",
      images: [
        {
          url: `${SITE_URL}/og-image.jpg`,
          width: 1200,
          height: 630,
          alt: SITE_NAME,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [`${SITE_URL}/og-image.jpg`],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export const SITE = { name: SITE_NAME, url: SITE_URL, description: DEFAULT_DESCRIPTION };

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "MarketingAgency",
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    description: DEFAULT_DESCRIPTION,
    founder: {
      "@type": "Person",
      name: "Rai Tayyab",
    },
    areaServed: ["United Kingdom", "United States", "Australia", "Canada"],
    sameAs: [
      "https://facebook.com/paidgrowthhub",
      "https://instagram.com/paidgrowthhub",
      "https://linkedin.com/company/paidgrowthhub",
      "https://twitter.com/paidgrowthhub",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      areaServed: ["GB", "US", "AU", "CA"],
      availableLanguage: "English",
    },
  };
}

export function serviceSchema(name: string, description: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: name,
    name,
    description,
    provider: {
      "@type": "MarketingAgency",
      name: SITE_NAME,
      url: SITE_URL,
    },
    areaServed: ["United Kingdom", "United States", "Australia", "Canada"],
    url: `${SITE_URL}${path}`,
  };
}

export function faqSchema(items: { question: string; answer: string }[]) {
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

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}
