import { Film } from "lucide-react";
import type { Dictionary } from "@/i18n/types";
import { BeforeAfterSlider } from "./BeforeAfterSlider";

interface CasesSectionProps {
  dict: Dictionary;
}

export function CasesSection({ dict }: CasesSectionProps) {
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

        {/* Live Workshop Video Reels (lazy-loaded via preload="none") */}
        <div className="mt-16 border-t border-white/10 pt-14">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-sky-400 uppercase">
                <Film className="h-4 w-4" aria-hidden="true" />
                <span>{dict.cases.videosTitle}</span>
              </div>
              <p className="mt-2 text-sm text-slate-300">
                {dict.cases.videosSubtitle}
              </p>
            </div>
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
        </div>
      </div>
    </section>
  );
}
