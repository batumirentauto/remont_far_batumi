export type Locale = "ru" | "ka" | "en";

export const LOCALES: Locale[] = ["ru", "ka", "en"];
export const DEFAULT_LOCALE: Locale = "ru";

/**
 * Single Source of Truth for Vladimir's Batumi headlight repair workshop.
 * Replace placeholder contact links & domain via env vars or directly here before launch.
 */
export const SITE_CONFIG = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://prolightbatumi.ge",
  brandName: {
    ru: "Автосвет Батуми — Мастер Владимир",
    ka: "ავტოგანათება ბათუმი — ოსტატი ვლადიმირი",
    en: "Batumi Headlight Lab — Master Vladimir",
  },
  masterName: {
    ru: "Владимир",
    ka: "ვლადიმირი",
    en: "Vladimir",
  },
  experienceYears: 6,
  carsRestored: 3000,
  basePriceGel: 350,
  warrantyMonths: 12,
  address: {
    ru: "Батуми, ул. Михаила Джавахишвили, 39 (6400)",
    ka: "ბათუმი, მ. ჯავახიშვილის ქუჩა 39 (6400)",
    en: "39 Mikheil Javakhishvili St, 6400 Batumi, Georgia",
    streetAddress: "39 Mikheil Javakhishvili St",
    postalCode: "6400",
    plusCode: "8HH3JJ3C+Q3",
    city: "Batumi",
    region: "Adjara",
    countryCode: "GE",
    coordinates: {
      lat: 41.6044034,
      lng: 41.6202205,
    },
  },
  hours: {
    ru: "Пн–Сб: 10:00–18:00 · Вс — выходной",
    ka: "ორშ–შაბ: 10:00–18:00 · კვ — დასვენების დღე",
    en: "Mon–Sat: 10:00–18:00 · Sun — Closed",
    schemaOpeningHours: "Mo-Sa 10:00-18:00",
  },
  contacts: {
    phoneDisplay: process.env.NEXT_PUBLIC_PHONE_DISPLAY || "+995 591 66 61 77",
    phoneHref: process.env.NEXT_PUBLIC_PHONE_HREF || "tel:+995591666177",
    whatsappHref:
      process.env.NEXT_PUBLIC_WHATSAPP_URL || "https://wa.me/995591666177",
    telegramHref:
      process.env.NEXT_PUBLIC_TELEGRAM_URL || "https://t.me/Georgia_vov",
    instagramHref:
      process.env.NEXT_PUBLIC_INSTAGRAM_URL ||
      "https://instagram.com/batumi_headlights",
    googleMapsHref:
      process.env.NEXT_PUBLIC_GOOGLE_MAPS_URL ||
      "https://www.google.com/maps/search/?api=1&query=41.6044034,41.6202205",
    googleMapsEmbedUrl:
      "https://maps.google.com/maps?q=41.6044034,41.6202205&z=17&output=embed",
  },
  seo: {
    ogImagePath: "/images/og-cover.jpg",
    gaMeasurementId:
      process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-DYJTDDVNRF",
    yandexMetricaId: process.env.NEXT_PUBLIC_YANDEX_METRICA_ID || "115545984",
    googleVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION || "",
    yandexVerification: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION || "",
  },
} as const;
