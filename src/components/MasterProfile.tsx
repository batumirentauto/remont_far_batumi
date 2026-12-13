import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import type { Dictionary } from "@/i18n/types";

interface MasterProfileProps {
  dict: Dictionary;
}

export function MasterProfile({ dict }: MasterProfileProps) {
  return (
    <section
      id="master"
      aria-labelledby="master-heading"
      className="border-b border-white/10 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold tracking-widest text-amber-400 uppercase">
              {dict.master.eyebrow}
            </p>
            <h2
              id="master-heading"
              className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-4xl"
            >
              {dict.master.title}
            </h2>
            <p className="mt-4 text-lg font-medium text-slate-200">
              {dict.master.lead}
            </p>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              {dict.master.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {/* 1-Year Warranty Card */}
            <div className="mt-8 rounded-2xl border border-amber-400/35 bg-amber-400/[0.06] p-6">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-400/20 text-amber-300">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-white">
                    {dict.master.warrantyCard.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                    {dict.master.warrantyCard.text}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-slate-400">
                    {dict.master.warrantyCard.condition}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Real Workshop Showcase Photos */}
          <div className="space-y-4 lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 bg-[#111520]">
              <Image
                src="/images/workshop/bmw-g30-night.webp"
                alt="BMW 5-Series G30 — DRL & headlight work in Batumi"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-[#111520]">
              <Image
                src="/images/workshop/audi-q7-lens.webp"
                alt="Audi Q7 — restored headlight lens in Batumi workshop"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
