import Image from "next/image";
import { CalendarCheck2 } from "lucide-react";
import type { Dictionary } from "@/i18n/types";

interface ProcessProps {
  dict: Dictionary;
}

export function Process({ dict }: ProcessProps) {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="border-b border-white/10 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold tracking-widest text-amber-400 uppercase">
            {dict.process.eyebrow}
          </p>
          <h2
            id="process-heading"
            className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-4xl"
          >
            {dict.process.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            {dict.process.subtitle}
          </p>
        </div>

        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {dict.process.steps.map((step) => (
            <li
              key={step.number}
              className="rounded-2xl border border-white/10 bg-[#111520] p-6"
            >
              <span className="inline-flex rounded-lg bg-amber-400/10 px-2.5 py-1 font-mono text-xs font-bold text-amber-400">
                {step.number}
              </span>
              <h3 className="mt-4 text-lg font-bold text-white">
                {step.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                {step.description}
              </p>
            </li>
          ))}
        </ol>

        {/* Real workshop bench & cutoff photos */}
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {dict.process.gallery.map((photo) => (
            <figure
              key={photo.image}
              className="overflow-hidden rounded-2xl border border-white/10 bg-[#111520]"
            >
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={photo.image}
                  alt={photo.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="p-4 sm:p-5">
                <p className="text-sm font-bold text-white">{photo.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  {photo.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-white/10 bg-[#171c2b] p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div className="flex items-start gap-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-400/15 text-amber-400">
              <CalendarCheck2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-base font-bold text-white sm:text-lg">
                {dict.process.convenienceBanner.title}
              </h3>
              <ul className="mt-2 space-y-1 text-sm text-slate-300">
                {dict.process.convenienceBanner.points.map((pt) => (
                  <li key={pt}>• {pt}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
