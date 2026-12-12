import { Droplets, Eye, CarFront } from "lucide-react";
import type { Dictionary } from "@/i18n/types";

interface WhyNowProps {
  dict: Dictionary;
}

const ICONS = [Droplets, Eye, CarFront];

export function WhyNow({ dict }: WhyNowProps) {
  return (
    <section
      aria-labelledby="why-now-heading"
      className="border-b border-white/10 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold tracking-widest text-amber-400 uppercase">
            {dict.whyNow.eyebrow}
          </p>
          <h2
            id="why-now-heading"
            className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-4xl"
          >
            {dict.whyNow.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            {dict.whyNow.subtitle}
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {dict.whyNow.cards.map((card, idx) => {
            const Icon = ICONS[idx] ?? Droplets;
            return (
              <article
                key={card.title}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#111520] p-6 transition-colors hover:border-amber-400/35"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400/10 text-amber-400">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300">
                      {card.tag}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-white">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {card.body}
                  </p>
                </div>

                <p className="mt-6 border-t border-white/10 pt-4 text-xs font-medium text-sky-300">
                  {card.footnote}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
