import { MapPin, Star } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import type { Dictionary } from "@/i18n/types";

interface ReviewsSectionProps {
  dict: Dictionary;
}

export function ReviewsSection({ dict }: ReviewsSectionProps) {
  return (
    <section
      aria-labelledby="reviews-heading"
      className="border-b border-white/10 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-widest text-amber-400 uppercase">
              {dict.reviews.eyebrow}
            </p>
            <h2
              id="reviews-heading"
              className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-4xl"
            >
              {dict.reviews.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              {dict.reviews.subtitle}
            </p>
          </div>

          <a
            href={SITE_CONFIG.contacts.googleMapsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            <MapPin className="h-4 w-4 text-amber-400" aria-hidden="true" />
            <span>{dict.reviews.ctaMaps}</span>
          </a>
        </div>

        <div className="mt-8 rounded-2xl border border-dashed border-white/15 bg-[#111520]/60 p-8 text-center">
          <div className="flex justify-center gap-1 text-amber-400">
            {[0, 1, 2, 3, 4].map((star) => (
              <Star
                key={star}
                className="h-5 w-5 fill-amber-400/20"
                aria-hidden="true"
              />
            ))}
          </div>
          <p className="mt-4 text-sm text-slate-400">
            {dict.reviews.placeholderText}
          </p>
        </div>
      </div>
    </section>
  );
}
