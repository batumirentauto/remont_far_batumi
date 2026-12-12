import { ImageIcon } from "lucide-react";
import type { Dictionary } from "@/i18n/types";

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

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {dict.cases.items.map((item) => (
            <article
              key={item.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111520]"
            >
              {/* Clean Before / After visual slot ready for Vladimir's real photos */}
              <div className="grid grid-cols-2 border-b border-white/10 bg-[#0c0f17]">
                <div className="flex aspect-[4/3] flex-col items-center justify-center border-r border-white/10 p-4 text-center">
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-slate-300">
                    {dict.cases.beforeLabel}
                  </span>
                  <ImageIcon
                    className="mt-3 h-6 w-6 text-slate-600"
                    aria-hidden="true"
                  />
                </div>
                <div className="flex aspect-[4/3] flex-col items-center justify-center bg-gradient-to-br from-amber-400/[0.06] to-sky-400/[0.06] p-4 text-center">
                  <span className="rounded-full bg-amber-400/20 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
                    {dict.cases.afterLabel}
                  </span>
                  <ImageIcon
                    className="mt-3 h-6 w-6 text-amber-400/50"
                    aria-hidden="true"
                  />
                </div>
              </div>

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

        <p className="mt-6 text-center text-xs text-slate-500">
          {dict.cases.placeholderNotice}
        </p>
      </div>
    </section>
  );
}
