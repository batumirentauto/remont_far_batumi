import Image from "next/image";
import { Sparkles, MessageCircle } from "lucide-react";
import type { Dictionary } from "@/i18n/types";
import { buildWhatsappUrl } from "@/lib/links";

interface StylingSectionProps {
  dict: Dictionary;
}

export function StylingSection({ dict }: StylingSectionProps) {
  const whatsappUrl = buildWhatsappUrl(dict.styling.whatsappPrefill);

  return (
    <section
      id="styling"
      aria-labelledby="styling-heading"
      className="border-b border-white/10 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Full uncropped 4:5 portrait of BMW G30 with yellow CSL DRLs */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-3xl border border-amber-400/30 bg-[#111520] shadow-2xl shadow-black/60 lg:max-w-none">
              <Image
                src="/images/workshop/bmw-g30-night.webp"
                alt={dict.styling.photoBadge}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#080a0f]/85 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <span className="inline-block rounded-full border border-amber-400/40 bg-amber-400/15 px-3 py-1 text-xs font-semibold text-amber-300 backdrop-blur-sm">
                  {dict.styling.photoBadge}
                </span>
                <p className="mt-2 text-sm font-bold text-white">
                  {dict.styling.photoCaption}
                </p>
              </div>
            </div>
          </div>

          {/* Copy & CTA */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-amber-400 uppercase">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>{dict.styling.eyebrow}</span>
            </div>

            <h2
              id="styling-heading"
              className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-4xl"
            >
              {dict.styling.title}
            </h2>

            <p className="mt-4 text-base leading-relaxed text-slate-300">
              {dict.styling.subtitle}
            </p>

            <div className="mt-7 space-y-4">
              {dict.styling.points.map((pt) => (
                <div
                  key={pt.title}
                  className="rounded-2xl border border-white/10 bg-[#111520] p-5"
                >
                  <h3 className="text-base font-bold text-white">{pt.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    {pt.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-2xl border border-amber-400/40 bg-amber-400/10 px-6 py-4 text-sm font-bold text-amber-300 transition-colors hover:bg-amber-400 hover:text-slate-950 sm:w-auto"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                <span>{dict.styling.cta}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
