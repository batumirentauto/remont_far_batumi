import type { MetadataRoute } from "next";
import { LOCALES, SITE_CONFIG } from "@/config/site";
import { SERVICE_SLUGS } from "@/i18n/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/$/, "");
  const now = new Date();

  const homeLanguages = Object.fromEntries(
    LOCALES.map((loc) => [loc, `${baseUrl}/${loc}`])
  );

  const homeEntries: MetadataRoute.Sitemap = LOCALES.map((lang) => ({
    url: `${baseUrl}/${lang}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: lang === "ru" ? 1.0 : 0.9,
    alternates: {
      languages: {
        ...homeLanguages,
        "x-default": `${baseUrl}/ru`,
      },
    },
  }));

  const serviceEntries: MetadataRoute.Sitemap = SERVICE_SLUGS.flatMap((slug) => {
    const serviceLanguages = Object.fromEntries(
      LOCALES.map((loc) => [loc, `${baseUrl}/${loc}/services/${slug}`])
    );

    return LOCALES.map((lang) => ({
      url: `${baseUrl}/${lang}/services/${slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: lang === "ru" ? 0.9 : 0.8,
      alternates: {
        languages: {
          ...serviceLanguages,
          "x-default": `${baseUrl}/ru/services/${slug}`,
        },
      },
    }));
  });

  return [...homeEntries, ...serviceEntries];
}
