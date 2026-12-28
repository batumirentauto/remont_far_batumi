import type { Locale } from "@/config/site";
import { defoggingPage } from "./defogging";
import type { ServicePageData } from "./types";

export const SERVICE_SLUGS = ["defogging"] as const;
export type ServiceSlug = (typeof SERVICE_SLUGS)[number];

const SERVICE_REGISTRY: Record<ServiceSlug, Record<Locale, ServicePageData>> = {
  defogging: defoggingPage,
};

export const SERVICE_DETAILS_LABEL: Record<Locale, string> = {
  ru: "Подробнее об услуге",
  ka: "დეტალურად სერვისზე",
  en: "Service details",
};

export function isValidServiceSlug(value: string): value is ServiceSlug {
  return (SERVICE_SLUGS as readonly string[]).includes(value);
}

export function getServicePage(
  slug: ServiceSlug,
  lang: Locale
): ServicePageData {
  return SERVICE_REGISTRY[slug][lang];
}
