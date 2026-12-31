import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Camera,
  Check,
  ChevronDown,
  ChevronRight,
  Film,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldAlert,
} from "lucide-react";
import { LOCALES, SITE_CONFIG, type Locale } from "@/config/site";
import { getDictionary, isValidLocale } from "@/i18n";
import {
  SERVICE_SLUGS,
  getServicePage,
  isValidServiceSlug,
} from "@/i18n/services";
import { buildWhatsappUrl } from "@/lib/links";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StickyMobileBar } from "@/components/StickyMobileBar";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";

export function generateStaticParams() {
  return LOCALES.flatMap((lang) =>
    SERVICE_SLUGS.map((slug) => ({ lang, slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isValidLocale(lang) || !isValidServiceSlug(slug)) return {};

  const service = getServicePage(slug, lang);
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/$/, "");
  const pageUrl = `${baseUrl}/${lang}/services/${slug}`;
  const ogImageUrl = `${baseUrl}${SITE_CONFIG.seo.ogImagePath}`;

  const ogLocaleMap: Record<Locale, string> = {
    ru: "ru_RU",
    ka: "ka_GE",
    en: "en_US",
  };

  return {
    title: service.meta.title,
    description: service.meta.description,
    keywords: service.meta.keywords,
    alternates: {
      canonical: pageUrl,
      languages: {
        ru: `${baseUrl}/ru/services/${slug}`,
        ka: `${baseUrl}/ka/services/${slug}`,
        en: `${baseUrl}/en/services/${slug}`,
        "x-default": `${baseUrl}/ru/services/${slug}`,
      },
    },
    openGraph: {
      type: "website",
      url: pageUrl,
      siteName: SITE_CONFIG.brandName[lang],
      title: service.meta.ogTitle,
      description: service.meta.ogDescription,
      locale: ogLocaleMap[lang],
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: service.meta.ogTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: service.meta.ogTitle,
      description: service.meta.ogDescription,
      images: [ogImageUrl],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (!isValidLocale(lang) || !isValidServiceSlug(slug)) {
    notFound();
  }

  const dict = getDictionary(lang);
  const service = getServicePage(slug, lang);
  const whatsappUrl = buildWhatsappUrl(service.hero.whatsappPrefill);
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/$/, "");
  const pageUrl = `${baseUrl}/${lang}/services/${slug}`;
  const pathSuffix = `/services/${slug}`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.breadcrumbs.current,
    description: service.meta.description,
    url: pageUrl,
    serviceType: service.breadcrumbs.current,
    provider: {
      "@type": "AutoRepair",
      "@id": `${baseUrl}/#workshop`,
      name: SITE_CONFIG.brandName[lang],
      telephone: SITE_CONFIG.contacts.phoneDisplay,
      address: {
        "@type": "PostalAddress",
        streetAddress: SITE_CONFIG.address.streetAddress,
        addressLocality: SITE_CONFIG.address.city,
        addressRegion: SITE_CONFIG.address.region,
        postalCode: SITE_CONFIG.address.postalCode,
        addressCountry: SITE_CONFIG.address.countryCode,
      },
    },
    areaServed: [
      { "@type": "City", name: "Batumi" },
      { "@type": "City", name: "Kobuleti" },
      { "@type": "AdministrativeArea", name: "Adjara" },
    ],
    offers: {
      "@type": "Offer",
      priceCurrency: "GEL",
      ...(slug === "defogging" || slug === "us-import-rebuild"
        ? { price: String(SITE_CONFIG.basePriceGel) }
        : {}),
      url: pageUrl,
      availability: "https://schema.org/InStock",
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: service.breadcrumbs.home,
        item: `${baseUrl}/${lang}`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: service.breadcrumbs.services,
        item: `${baseUrl}/${lang}#services`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: service.breadcrumbs.current,
        item: pageUrl,
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faq.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Header lang={lang} dict={dict} pathSuffix={pathSuffix} />

      <main id="top">
        {/* Breadcrumbs */}
        <div className="border-b border-white/10 bg-[#0a0d14]">
          <nav
            aria-label="Breadcrumb"
            className="mx-auto flex max-w-7xl flex-wrap items-center gap-1.5 px-4 py-3 text-xs text-slate-400 sm:px-6 lg:px-8"
          >
            <Link
              href={`/${lang}`}
              className="transition-colors hover:text-amber-300"
            >
              {service.breadcrumbs.home}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
            <Link
              href={`/${lang}#services`}
              className="transition-colors hover:text-amber-300"
            >
              {service.breadcrumbs.services}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
            <span className="font-medium text-slate-200">
              {service.breadcrumbs.current}
            </span>
          </nav>
        </div>

        {/* Hero */}
        <section className="beam-glow relative overflow-hidden border-b border-white/10 pt-10 pb-14 sm:pt-14 sm:pb-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1.5 text-xs font-semibold text-amber-300">
                  <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{service.hero.badge}</span>
                </div>

                <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:leading-[1.1]">
                  {service.hero.title}{" "}
                  <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-sky-300 bg-clip-text text-transparent">
                    {service.hero.titleAccent}
                  </span>
                </h1>

                <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                  {service.hero.subtitle}
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-amber-400 px-6 py-4 text-base font-bold text-slate-950 shadow-lg shadow-amber-500/20 transition-all hover:bg-amber-300"
                  >
                    <Camera className="h-5 w-5" aria-hidden="true" />
                    <span>{dict.hero.ctaPrimary}</span>
                  </a>

                  <a
                    href={SITE_CONFIG.contacts.phoneHref}
                    className="inline-flex items-center justify-center gap-2.5 rounded-2xl border border-white/15 bg-white/5 px-6 py-4 text-base font-semibold text-white transition-colors hover:border-white/25 hover:bg-white/10"
                  >
                    <Phone className="h-5 w-5 text-amber-400" aria-hidden="true" />
                    <span>{SITE_CONFIG.contacts.phoneDisplay}</span>
                  </a>
                </div>

                <div className="mt-8 grid grid-cols-3 gap-3">
                  <div className="rounded-2xl border border-white/10 bg-[#111520]/90 p-4">
                    <div className="text-xl font-extrabold text-amber-400 sm:text-2xl">
                      {service.hero.priceValue}
                    </div>
                    <p className="mt-1 text-xs text-slate-400">
                      {service.hero.priceLabel}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-[#111520]/90 p-4">
                    <div className="text-xl font-extrabold text-white sm:text-2xl">
                      {service.hero.durationValue}
                    </div>
                    <p className="mt-1 text-xs text-slate-400">
                      {service.hero.durationLabel}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-[#111520]/90 p-4">
                    <div className="text-xl font-extrabold text-sky-300 sm:text-2xl">
                      {service.hero.warrantyValue}
                    </div>
                    <p className="mt-1 text-xs text-slate-400">
                      {service.hero.warrantyLabel}
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-3xl border border-amber-400/30 bg-[#111520] shadow-2xl shadow-black/60">
                  <BeforeAfterSlider
                    beforeSrc={service.hero.beforeImage}
                    afterSrc={service.hero.afterImage}
                    beforeAlt={`${service.hero.sliderTitle} — ${dict.cases.beforeLabel}`}
                    afterAlt={`${service.hero.sliderTitle} — ${dict.cases.afterLabel}`}
                    beforeLabel={dict.cases.beforeLabel}
                    afterLabel={dict.cases.afterLabel}
                    sliderAriaLabel={`${service.hero.sliderTitle}: ${service.hero.sliderHint}`}
                    initialPosition={50}
                    priority
                  />
                  <div className="flex items-center justify-between gap-3 border-t border-white/10 px-4 py-3 text-xs">
                    <span className="font-semibold text-slate-200">
                      {service.hero.sliderTitle}
                    </span>
                    <span className="shrink-0 font-semibold text-amber-400">
                      {service.hero.sliderHint}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Causes */}
        <section className="border-b border-white/10 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-bold tracking-widest text-amber-400 uppercase">
                {service.causes.eyebrow}
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-4xl">
                {service.causes.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                {service.causes.subtitle}
              </p>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {service.causes.items.map((item) => (
                <article
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-[#111520] p-6"
                >
                  <span className="inline-block rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-300">
                    {item.tag}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {item.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Process Steps */}
        <section className="border-b border-white/10 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-bold tracking-widest text-sky-400 uppercase">
                {service.steps.eyebrow}
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-4xl">
                {service.steps.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                {service.steps.subtitle}
              </p>
            </div>

            <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
              {service.steps.items.map((step) => (
                <li
                  key={step.step}
                  className="rounded-2xl border border-white/10 bg-[#111520] p-5"
                >
                  <span className="text-2xl font-extrabold text-amber-400">
                    {step.step}
                  </span>
                  <h3 className="mt-3 text-base font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {step.body}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Before / After Cases */}
        <section className="border-b border-white/10 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-bold tracking-widest text-amber-400 uppercase">
                {service.cases.eyebrow}
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-4xl">
                {service.cases.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                {service.cases.subtitle}
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {service.cases.items.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111520]"
                >
                  <BeforeAfterSlider
                    beforeSrc={item.beforeImage}
                    afterSrc={item.afterImage}
                    beforeAlt={`${item.car} — ${dict.cases.beforeLabel}`}
                    afterAlt={`${item.car} — ${dict.cases.afterLabel}`}
                    beforeLabel={dict.cases.beforeLabel}
                    afterLabel={dict.cases.afterLabel}
                    sliderAriaLabel={`${item.car}: ${dict.cases.sliderHint}`}
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-lg font-bold text-white">{item.car}</h3>
                    <dl className="mt-4 space-y-2.5 text-sm">
                      <div>
                        <dd className="text-slate-400">{item.problem}</dd>
                      </div>
                      <div>
                        <dd className="text-slate-200">{item.solution}</dd>
                      </div>
                      <div className="border-t border-white/10 pt-2.5">
                        <dd className="font-medium text-amber-300">
                          {item.result}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </article>
              ))}
            </div>

            {service.showBiLedVideos && (
              <div className="mt-14 border-t border-white/10 pt-12">
                <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-sky-400 uppercase">
                  <Film className="h-4 w-4" aria-hidden="true" />
                  <span>{dict.cases.videosTitle}</span>
                </div>
                <p className="mt-2 text-sm text-slate-300">
                  {dict.cases.videosSubtitle}
                </p>

                <div className="mt-6 grid gap-5 sm:grid-cols-3">
                  {dict.cases.videos.map((vid) => (
                    <div
                      key={vid.id}
                      className="overflow-hidden rounded-2xl border border-white/10 bg-[#111520]"
                    >
                      <div className="relative aspect-[9/14] w-full bg-black">
                        <video
                          controls
                          muted
                          playsInline
                          preload="none"
                          poster={vid.posterSrc}
                          className="h-full w-full object-cover"
                        >
                          <source src={vid.videoSrc} type="video/mp4" />
                        </video>
                      </div>
                      <div className="p-4">
                        <h3 className="text-sm font-bold text-white">
                          {vid.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-400">
                          {vid.caption}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Pricing */}
        <section className="border-b border-white/10 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <p className="text-xs font-bold tracking-widest text-amber-400 uppercase">
                  {service.pricing.eyebrow}
                </p>
                <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-4xl">
                  {service.pricing.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-300">
                  {service.pricing.subtitle}
                </p>
                <div className="mt-6 text-4xl font-extrabold text-amber-400">
                  {service.pricing.basePrice}
                </div>
                {service.pricing.priceHint && (
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {service.pricing.priceHint}
                  </p>
                )}

                <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-amber-400 px-5 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-amber-500/20 transition-colors hover:bg-amber-300"
                  >
                    <Camera className="h-4 w-4" aria-hidden="true" />
                    <span>{dict.hero.ctaPrimary}</span>
                  </a>
                  <a
                    href={SITE_CONFIG.contacts.telegramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-sky-400/30 bg-sky-400/10 px-5 py-3.5 text-sm font-semibold text-sky-200 transition-colors hover:bg-sky-400/20"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Telegram</span>
                  </a>
                </div>
              </div>

              <div className="space-y-4 lg:col-span-7">
                <div className="rounded-2xl border border-white/10 bg-[#111520] p-6 sm:p-8">
                  <h3 className="text-lg font-bold text-white">
                    {service.pricing.includedTitle}
                  </h3>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {service.pricing.included.map((line) => (
                      <li
                        key={line}
                        className="flex items-start gap-2.5 text-sm text-slate-200"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
                          aria-hidden="true"
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-start gap-3.5 rounded-2xl border border-sky-400/25 bg-sky-400/[0.05] p-5">
                  <ShieldAlert
                    className="mt-0.5 h-5 w-5 shrink-0 text-sky-300"
                    aria-hidden="true"
                  />
                  <p className="text-sm leading-relaxed text-slate-200">
                    {service.pricing.honestNote}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Service FAQ */}
        <section className="border-b border-white/10 py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-bold tracking-widest text-amber-400 uppercase">
              {service.faq.eyebrow}
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-4xl">
              {service.faq.title}
            </h2>

            <div className="mt-8 space-y-3">
              {service.faq.items.map((item) => (
                <details
                  key={item.question}
                  className="group rounded-2xl border border-white/10 bg-[#111520] p-5"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-bold text-white">
                    <span>{item.question}</span>
                    <ChevronDown
                      className="h-5 w-5 shrink-0 text-amber-400 transition-transform group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-6 rounded-3xl border border-amber-400/25 bg-gradient-to-r from-[#161b29] via-[#111520] to-[#0f1420] p-6 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {service.cta.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {service.cta.subtitle}
                </p>
                <div className="mt-4">
                  <Link
                    href={`/${lang}#services`}
                    className="text-sm font-semibold text-sky-300 transition-colors hover:text-sky-200"
                  >
                    {service.cta.backToAll}
                  </Link>
                </div>
              </div>

              <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-amber-400 px-6 py-4 text-sm font-bold text-slate-950 shadow-lg shadow-amber-500/20 transition-colors hover:bg-amber-300"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{dict.photoEstimate.btnWhatsapp}</span>
                </a>
                <a
                  href={SITE_CONFIG.contacts.telegramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-sky-400/30 bg-sky-400/10 px-6 py-4 text-sm font-semibold text-sky-200 transition-colors hover:bg-sky-400/20"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{dict.photoEstimate.btnTelegram}</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer lang={lang} dict={dict} pathSuffix={pathSuffix} />
      <StickyMobileBar dict={dict} />
    </>
  );
}
