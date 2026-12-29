import type { Locale } from "@/config/site";
import { biledPage } from "./biled";
import { defoggingPage } from "./defogging";
import { drlRepairPage } from "./drl-repair";
import type { ServicePageData } from "./types";

export const SERVICE_SLUGS = ["defogging", "bi-led", "drl-repair"] as const;
export type ServiceSlug = (typeof SERVICE_SLUGS)[number];

const SERVICE_REGISTRY: Record<ServiceSlug, Record<Locale, ServicePageData>> = {
  defogging: defoggingPage,
  "bi-led": biledPage,
  "drl-repair": drlRepairPage,
};

const CARD_ID_TO_SLUG: Record<string, ServiceSlug> = {
  defogging: "defogging",
  biled: "bi-led",
  drl: "drl-repair",
};

export const SERVICE_DETAILS_LABEL: Record<Locale, string> = {
  ru: "Подробнее об услуге",
  ka: "დეტალურად სერვისზე",
  en: "Service details",
};

export function isValidServiceSlug(value: string): value is ServiceSlug {
  return (SERVICE_SLUGS as readonly string[]).includes(value);
}

export function getServiceSlugForCard(cardId: string): ServiceSlug | null {
  return CARD_ID_TO_SLUG[cardId] ?? null;
}

export function getServicePage(
  slug: ServiceSlug,
  lang: Locale
): ServicePageData {
  return SERVICE_REGISTRY[slug][lang];
}
