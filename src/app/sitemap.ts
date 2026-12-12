import type { MetadataRoute } from "next";
import { LOCALES, SITE_CONFIG } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/$/, "");
  const now = new Date();

  const languages = Object.fromEntries(
    LOCALES.map((loc) => [loc, `${baseUrl}/${loc}`])
  );

  return LOCALES.map((lang) => ({
    url: `${baseUrl}/${lang}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: lang === "ru" ? 1.0 : 0.9,
    alternates: {
      languages: {
        ...languages,
        "x-default": `${baseUrl}/ru`,
      },
    },
  }));
}
