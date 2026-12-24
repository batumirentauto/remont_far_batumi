import Image from "next/image";
import { Camera, MessageCircle, Send, Package } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import type { Dictionary } from "@/i18n/types";
import { buildWhatsappUrl } from "@/lib/links";

interface PhotoEstimateProps {
  dict: Dictionary;
}

export function PhotoEstimate({ dict }: PhotoEstimateProps) {
  const whatsappUrl = buildWhatsappUrl(dict.hero.whatsappPrefill);

  return (
    <section
      id="photo-estimate"
      aria-labelledby="photo-estimate-heading"
      className="border-b border-white/10 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-amber-400/30 bg-gradient-to-br from-[#161b29] via-[#111520] to-[#0d111a]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-amber-400/10 blur-3xl"
          />

          <div className="grid lg:grid-cols-12">
            {/* Left column: 3 steps + CTA */}
            <div className="relative p-6 sm:p-10 lg:col-span-8 lg:p-12">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-bold tracking-wider text-amber-300 uppercase">
                <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{dict.photoEstimate.eyebrow}</span>
              </div>

              <h2
                id="photo-estimate-heading"
                className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-4xl"
              >
                {dict.photoEstimate.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                {dict.photoEstimate.subtitle}
              </p>

              <div className="mt-7 grid gap-3.5 sm:grid-cols-3">
                {dict.photoEstimate.steps.map((step) => (
                  <div
                    key={step.title}
                    className="rounded-2xl border border-white/10 bg-[#080a0f]/60 p-4"
                  >
                    <h3 className="text-sm font-bold text-amber-300">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                      {step.text}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-amber-400 px-6 py-4 text-base font-bold text-slate-950 shadow-lg shadow-amber-500/20 transition-colors hover:bg-amber-300"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  <span>{dict.photoEstimate.btnWhatsapp}</span>
                </a>

                <a
                  href={SITE_CONFIG.contacts.telegramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-2xl border border-sky-400/30 bg-sky-400/10 px-6 py-4 text-base font-semibold text-sky-200 transition-colors hover:bg-sky-400/20"
                >
                  <Send className="h-5 w-5" aria-hidden="true" />
                  <span>{dict.photoEstimate.btnTelegram}</span>
                </a>
              </div>

              <div className="mt-6 flex items-start gap-2.5 border-t border-white/10 pt-5 text-xs leading-relaxed text-slate-400 sm:text-sm">
                <Package
                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
                  aria-hidden="true"
                />
                <p>{dict.photoEstimate.partsNote}</p>
              </div>
            </div>

            {/* Right column: BMW G30 night visual */}
            <div className="relative min-h-[280px] border-t border-white/10 lg:col-span-4 lg:min-h-full lg:border-t-0 lg:border-l">
              <Image
                src="/images/workshop/bmw-g30-night.webp"
                alt={dict.services.bmwShowcase.title}
                fill
                sizes="(max-width: 1024px) 100vw, 34vw"
                className="object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#080a0f]/90 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <span className="inline-block rounded-full border border-amber-400/40 bg-amber-400/15 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300 backdrop-blur-sm">
                  {dict.services.bmwShowcase.badge}
                </span>
                <p className="mt-2 text-sm font-bold text-white">
                  {dict.services.bmwShowcase.title}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
