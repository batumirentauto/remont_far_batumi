import {
  MapPin,
  Camera,
  Phone,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import { SITE_CONFIG, type Locale } from "@/config/site";
import type { Dictionary } from "@/i18n/types";
import { buildWhatsappUrl } from "@/lib/links";
import { BeforeAfterSlider } from "./BeforeAfterSlider";

interface HeroProps {
  lang: Locale;
  dict: Dictionary;
}

export function Hero({ lang, dict }: HeroProps) {
  const whatsappUrl = buildWhatsappUrl(dict.hero.whatsappPrefill);

  return (
    <section
      id="top"
      className="beam-glow relative overflow-hidden border-b border-white/10 pt-10 pb-14 sm:pt-14 sm:pb-20"
    >
      {/* Subtle architectural beam line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/50 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Left column: Offer + CTAs */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1.5 text-xs font-semibold text-amber-300">
              <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{dict.hero.badge}</span>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[2.95rem] xl:text-[3.35rem] lg:leading-[1.08]">
              {dict.hero.title}{" "}
              <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-sky-300 bg-clip-text text-transparent">
                {dict.hero.titleAccent}
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {dict.hero.subtitle}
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
                <span>{dict.hero.ctaSecondary}</span>
              </a>
            </div>

            {/* Trust bar */}
            <ul className="mt-7 grid gap-x-5 gap-y-2 text-sm text-slate-300 sm:grid-cols-2">
              {dict.hero.trustBar.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-sky-400"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right column: Interactive Before/After Bi-LED Night Road Slider */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-amber-400/30 bg-[#111520] shadow-2xl shadow-black/60">
              <BeforeAfterSlider
                beforeSrc="/images/cases/biled-road-before.webp"
                afterSrc="/images/cases/biled-road-after.webp"
                beforeAlt={`${dict.hero.sliderTitle} — ${dict.cases.beforeLabel}`}
                afterAlt={`${dict.hero.sliderTitle} — ${dict.cases.afterLabel}`}
                beforeLabel={dict.cases.beforeLabel}
                afterLabel={dict.cases.afterLabel}
                sliderAriaLabel={`${dict.hero.sliderTitle}: ${dict.hero.sliderHint}`}
                initialPosition={48}
                priority
              />
              <div className="flex items-center justify-between gap-3 border-t border-white/10 px-4 py-3 text-xs">
                <span className="font-semibold text-slate-200">
                  {dict.hero.sliderTitle}
                </span>
                <span className="shrink-0 font-semibold text-amber-400">
                  {dict.hero.sliderHint}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Key metrics grid */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {dict.hero.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-[#111520]/90 p-5 backdrop-blur-sm"
            >
              <div className="flex items-center gap-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                <span>{stat.value}</span>
              </div>
              <p className="mt-1.5 text-xs font-medium text-slate-400 sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Hours line */}
        <div className="mt-5 flex items-center gap-2 text-xs text-slate-400">
          <ShieldCheck
            className="h-4 w-4 shrink-0 text-amber-400"
            aria-hidden="true"
          />
          <span>{SITE_CONFIG.hours[lang]}</span>
        </div>
      </div>
    </section>
  );
}
