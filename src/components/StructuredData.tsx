import { SITE_CONFIG, type Locale } from "@/config/site";
import type { Dictionary } from "@/i18n/types";

interface StructuredDataProps {
  lang: Locale;
  dict: Dictionary;
}

export function StructuredData({ lang, dict }: StructuredDataProps) {
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/$/, "");
  const pageUrl = `${baseUrl}/${lang}`;

  const autoRepairSchema = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    "@id": `${baseUrl}/#workshop`,
    name: SITE_CONFIG.brandName[lang],
    url: pageUrl,
    image: [
      `${baseUrl}${SITE_CONFIG.seo.ogImagePath}`,
      `${baseUrl}/images/workshop/master-vladimir.webp`,
      `${baseUrl}/images/workshop/biled-yard-cutoff.webp`,
      `${baseUrl}/images/workshop/mercedes-rebuilt-pair.webp`,
    ],
    description: dict.meta.description,
    telephone: SITE_CONFIG.contacts.phoneDisplay,
    priceRange: "350 GEL+",
    currenciesAccepted: "GEL",
    paymentAccepted: "Cash, Bank Transfer",
    sameAs: [
      SITE_CONFIG.contacts.instagramHref,
      SITE_CONFIG.contacts.telegramHref,
      SITE_CONFIG.contacts.googleMapsHref,
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.address.streetAddress,
      addressLocality: SITE_CONFIG.address.city,
      addressRegion: SITE_CONFIG.address.region,
      postalCode: SITE_CONFIG.address.postalCode,
      addressCountry: SITE_CONFIG.address.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE_CONFIG.address.coordinates.lat,
      longitude: SITE_CONFIG.address.coordinates.lng,
    },
    openingHours: SITE_CONFIG.hours.schemaOpeningHours,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "10:00",
        closes: "18:00",
      },
    ],
    areaServed: [
      { "@type": "City", name: "Batumi" },
      { "@type": "City", name: "Kobuleti" },
      { "@type": "City", name: "Khelvachauri" },
      { "@type": "City", name: "Poti" },
      { "@type": "AdministrativeArea", name: "Adjara" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: dict.services.title,
      itemListElement: dict.services.items.map((item) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: item.title,
          description: item.description,
        },
      })),
    },
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${baseUrl}/#website`,
    url: baseUrl,
    name: SITE_CONFIG.brandName[lang],
    inLanguage: ["ru", "ka", "en"],
    publisher: {
      "@id": `${baseUrl}/#workshop`,
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: dict.faq.items.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(autoRepairSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
