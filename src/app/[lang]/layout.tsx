import type { Metadata } from "next";
import { Inter, Noto_Sans_Georgian } from "next/font/google";
import { notFound } from "next/navigation";
import { LOCALES, SITE_CONFIG, type Locale } from "@/config/site";
import { getDictionary, isValidLocale } from "@/i18n";
import { Analytics } from "@/components/Analytics";
import "../globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

const notoGeorgian = Noto_Sans_Georgian({
  subsets: ["georgian"],
  variable: "--font-georgian",
  display: "swap",
});

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLocale(lang)) return {};

  const dict = getDictionary(lang);
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/$/, "");
  const pageUrl = `${baseUrl}/${lang}`;
  const ogImageUrl = `${baseUrl}${SITE_CONFIG.seo.ogImagePath}`;

  const ogLocaleMap: Record<Locale, string> = {
    ru: "ru_RU",
    ka: "ka_GE",
    en: "en_US",
  };

  const verification: Metadata["verification"] = {};
  if (SITE_CONFIG.seo.googleVerification) {
    verification.google = SITE_CONFIG.seo.googleVerification;
  }
  if (SITE_CONFIG.seo.yandexVerification) {
    verification.yandex = SITE_CONFIG.seo.yandexVerification;
  }

  return {
    metadataBase: new URL(baseUrl),
    title: dict.meta.title,
    description: dict.meta.description,
    keywords: dict.meta.keywords,
    alternates: {
      canonical: pageUrl,
      languages: {
        ru: `${baseUrl}/ru`,
        ka: `${baseUrl}/ka`,
        en: `${baseUrl}/en`,
        "x-default": `${baseUrl}/ru`,
      },
    },
    openGraph: {
      type: "website",
      url: pageUrl,
      siteName: SITE_CONFIG.brandName[lang],
      title: dict.meta.ogTitle,
      description: dict.meta.ogDescription,
      locale: ogLocaleMap[lang],
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: dict.meta.ogTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.ogTitle,
      description: dict.meta.ogDescription,
      images: [ogImageUrl],
    },
    robots: {
      index: true,
      follow: true,
    },
    ...(Object.keys(verification).length > 0 ? { verification } : {}),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang } = await params;
  if (!isValidLocale(lang)) {
    notFound();
  }

  return (
    <html
      lang={lang}
      className={`${inter.variable} ${notoGeorgian.variable} dark`}
    >
      <body className="min-h-dvh bg-[#080a0f] text-slate-100 antialiased selection:bg-amber-400/30 selection:text-amber-100">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
