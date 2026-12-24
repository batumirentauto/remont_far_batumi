import Image from "next/image";
import { Check, Clock, ShieldAlert, ArrowDownRight } from "lucide-react";
import type { Dictionary } from "@/i18n/types";

interface ServicesProps {
  dict: Dictionary;
}

export function Services({ dict }: ServicesProps) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-b border-white/10 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold tracking-widest text-amber-400 uppercase">
            {dict.services.eyebrow}
          </p>
          <h2
            id="services-heading"
            className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-4xl"
          >
            {dict.services.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            {dict.services.subtitle}
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {dict.services.items.map((service) => (
            <article
              key={service.id}
              className={`flex flex-col justify-between rounded-2xl border p-6 transition-colors ${
                service.featured
                  ? "border-amber-400/50 bg-gradient-to-b from-amber-400/[0.08] to-[#111520] shadow-lg shadow-amber-500/5"
                  : "border-white/10 bg-[#111520] hover:border-white/20"
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  {service.badge ? (
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        service.featured
                          ? "bg-amber-400 text-slate-950"
                          : "border border-sky-400/30 bg-sky-400/10 text-sky-300"
                      }`}
                    >
                      {service.badge}
                    </span>
                  ) : (
                    <span />
                  )}
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {service.duration}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-bold text-white">
                  {service.title}
                </h3>

                <div className="mt-3 text-2xl font-extrabold text-amber-400">
                  {service.price}
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {service.description}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-4">
                  {service.highlights.map((hl) => (
                    <li
                      key={hl}
                      className="flex items-start gap-2 text-sm text-slate-200"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
                        aria-hidden="true"
                      />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}

          {/* 6th visual showcase card: BMW G30 night work — completes the 3x2 grid */}
          <article className="group relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-2xl border border-amber-400/30 bg-[#111520]">
            <Image
              src="/images/workshop/bmw-g30-night.webp"
              alt={dict.services.bmwShowcase.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#080a0f] via-[#080a0f]/55 to-transparent"
            />
            <div className="relative p-6">
              <span className="inline-block rounded-full border border-amber-400/40 bg-amber-400/15 px-3 py-1 text-xs font-semibold text-amber-300 backdrop-blur-sm">
                {dict.services.bmwShowcase.badge}
              </span>
              <h3 className="mt-3 text-xl font-bold text-white">
                {dict.services.bmwShowcase.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                {dict.services.bmwShowcase.subtitle}
              </p>
              <a
                href="#cases"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-amber-300 transition-colors hover:text-amber-200"
              >
                <span>{dict.services.bmwShowcase.cta}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>

        <p className="mt-5 text-xs leading-relaxed text-slate-400">
          {dict.services.priceNote}
        </p>

        {/* Honest Policy Trust Box */}
        <div className="mt-10 rounded-2xl border border-sky-400/25 bg-sky-400/[0.05] p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-400/15 text-sky-300 sm:flex">
              <ShieldAlert className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-lg font-bold text-white sm:text-xl">
                {dict.services.honestTitle}
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                {dict.services.honestLead}
              </p>
              <ul className="mt-4 space-y-2.5">
                {dict.services.honestPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-slate-200"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
