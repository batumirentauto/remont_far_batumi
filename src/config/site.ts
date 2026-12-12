export type Locale = "ru" | "ka" | "en";

export const LOCALES: Locale[] = ["ru", "ka", "en"];
export const DEFAULT_LOCALE: Locale = "ru";

/**
 * Single Source of Truth for Vladimir's Batumi headlight repair workshop.
 * Replace placeholder contact links & domain via env vars or directly here before launch.
 */
export const SITE_CONFIG = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://farybatumi.ge",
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
    ru: "Батуми, ул. Михаила Джавахишвили, 39",
    ka: "ბათუმი, მიხეილ ჯავახიშვილის ქ. 39",
    en: "39 Mikheil Javakhishvili St, Batumi, Georgia",
    streetAddress: "39 Mikheil Javakhishvili St",
    city: "Batumi",
    region: "Adjara",
    countryCode: "GE",
    coordinates: {
      lat: 41.6416,
      lng: 41.6295,
    },
  },
  hours: {
    ru: "Пн–Сб: 10:00–18:00 · Вс — выходной",
    ka: "ორშ–შაბ: 10:00–18:00 · კვ — დასვენების დღე",
    en: "Mon–Sat: 10:00–18:00 · Sun — Closed",
    schemaOpeningHours: "Mo-Sa 10:00-18:00",
  },
  contacts: {
    // Update with Vladimir's real phone & handles before production deploy
    phoneDisplay: process.env.NEXT_PUBLIC_PHONE_DISPLAY || "+995 5XX XX XX XX",
    phoneHref: process.env.NEXT_PUBLIC_PHONE_HREF || "tel:+995500000000",
    whatsappHref:
      process.env.NEXT_PUBLIC_WHATSAPP_URL ||
      "https://wa.me/995500000000",
    telegramHref:
      process.env.NEXT_PUBLIC_TELEGRAM_URL ||
      "https://t.me/batumi_headlights",
    instagramHref:
      process.env.NEXT_PUBLIC_INSTAGRAM_URL ||
      "https://instagram.com/batumi_headlights",
    googleMapsHref:
      process.env.NEXT_PUBLIC_GOOGLE_MAPS_URL ||
      "https://www.google.com/maps/search/?api=1&query=Mikheil+Javakhishvili+St+39,+Batumi,+Georgia",
    googleMapsEmbedUrl:
      "https://maps.google.com/maps?q=Mikheil%20Javakhishvili%2039%2C%20Batumi%2C%20Georgia&t=&z=16&ie=UTF8&iwloc=&output=embed",
  },
} as const;
