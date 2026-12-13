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
      </div>
    </section>
  );
}
