import { Handshake, CheckCircle2, MessageCircle } from "lucide-react";
import type { Dictionary } from "@/i18n/types";
import { buildWhatsappUrl } from "@/lib/links";

interface B2BSectionProps {
  dict: Dictionary;
}

export function B2BSection({ dict }: B2BSectionProps) {
  const whatsappUrl = buildWhatsappUrl(dict.b2b.whatsappPrefill);

  return (
    <section
      id="b2b"
      aria-labelledby="b2b-heading"
      className="border-b border-white/10 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-white/10 bg-[#111520] p-6 sm:p-10 lg:flex lg:items-center lg:justify-between lg:gap-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-sky-400 uppercase">
              <Handshake className="h-4 w-4" aria-hidden="true" />
              <span>{dict.b2b.eyebrow}</span>
            </div>

            <h2
              id="b2b-heading"
              className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              {dict.b2b.title}
            </h2>

            <p className="mt-3 text-base leading-relaxed text-slate-300">
              {dict.b2b.subtitle}
            </p>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {dict.b2b.points.map((pt) => (
                <li
                  key={pt}
                  className="flex items-start gap-2.5 text-sm text-slate-200"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-sky-400"
                    aria-hidden="true"
                  />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 shrink-0 lg:mt-0">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-2xl border border-amber-400/40 bg-amber-400/10 px-6 py-4 text-sm font-bold text-amber-300 transition-colors hover:bg-amber-400 hover:text-slate-950 lg:w-auto"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              <span>{dict.b2b.cta}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
