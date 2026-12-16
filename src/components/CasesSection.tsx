import { Film, MessageCircle, Send } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import type { Dictionary } from "@/i18n/types";
import { buildWhatsappUrl } from "@/lib/links";
import { BeforeAfterSlider } from "./BeforeAfterSlider";

interface CasesSectionProps {
  dict: Dictionary;
}

export function CasesSection({ dict }: CasesSectionProps) {
  const whatsappUrl = buildWhatsappUrl(dict.hero.whatsappPrefill);

  return (
    <section
      id="cases"
      aria-labelledby="cases-heading"
      className="border-b border-white/10 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold tracking-widest text-amber-400 uppercase">
            {dict.cases.eyebrow}
          </p>
          <h2
            id="cases-heading"
            className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-4xl"
          >
            {dict.cases.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            {dict.cases.subtitle}
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {dict.cases.items.map((item) => (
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
                <span className="w-fit rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-sky-300">
                  {item.tag}
                </span>
                <h3 className="mt-3 text-lg font-bold text-white">
                  {item.car}
                </h3>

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

        {/* Selected silent workshop videos (audio tracks stripped completely) */}
        <div className="mt-16 border-t border-white/10 pt-14">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-sky-400 uppercase">
              <Film className="h-4 w-4" aria-hidden="true" />
              <span>{dict.cases.videosTitle}</span>
            </div>
            <p className="mt-2 text-sm text-slate-300">
              {dict.cases.videosSubtitle}
            </p>
          </div>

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
                  <h3 className="text-sm font-bold text-white">{vid.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    {vid.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Action CTA right after peak Desire (cases + videos) */}
          <div className="mt-12 flex flex-col gap-6 rounded-3xl border border-amber-400/25 bg-gradient-to-r from-[#161b29] via-[#111520] to-[#0f1420] p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                {dict.cases.ctaTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                {dict.cases.ctaSubtitle}
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-amber-400 px-5 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-amber-500/20 transition-colors hover:bg-amber-300"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{dict.photoEstimate.btnWhatsapp}</span>
              </a>

              <a
                href={SITE_CONFIG.contacts.telegramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-sky-400/30 bg-sky-400/10 px-5 py-3.5 text-sm font-semibold text-sky-200 transition-colors hover:bg-sky-400/20"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{dict.photoEstimate.btnTelegram}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
