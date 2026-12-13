import {
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  Send,
  Instagram,
  ExternalLink,
} from "lucide-react";
import { SITE_CONFIG, type Locale } from "@/config/site";
import type { Dictionary } from "@/i18n/types";
import { buildWhatsappUrl } from "@/lib/links";

interface ContactsSectionProps {
  lang: Locale;
  dict: Dictionary;
}

export function ContactsSection({ lang, dict }: ContactsSectionProps) {
  const whatsappUrl = buildWhatsappUrl(dict.hero.whatsappPrefill);

  return (
    <section
      id="contacts"
      aria-labelledby="contacts-heading"
      className="py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold tracking-widest text-amber-400 uppercase">
            {dict.contacts.eyebrow}
          </p>
          <h2
            id="contacts-heading"
            className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-4xl"
          >
            {dict.contacts.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            {dict.contacts.subtitle}
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-white/10 bg-[#111520] p-6">
              <div className="flex items-start gap-3.5">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-amber-400"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                    {dict.contacts.addressLabel}
                  </p>
                  <p className="mt-1 text-base font-bold text-white">
                    {SITE_CONFIG.address[lang]}
                  </p>
                  <a
                    href={SITE_CONFIG.contacts.googleMapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 hover:text-sky-300"
                  >
                    <span>{dict.contacts.openInMaps}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111520] p-6">
              <div className="flex items-start gap-3.5">
                <Clock
                  className="mt-0.5 h-5 w-5 shrink-0 text-amber-400"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                    {dict.contacts.hoursLabel}
                  </p>
                  <p className="mt-1 text-base font-bold text-white">
                    {SITE_CONFIG.hours[lang]}
                  </p>
                  <p className="mt-1.5 text-xs text-slate-400">
                    {dict.contacts.walkInNote}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111520] p-6">
              <div className="flex items-start gap-3.5">
                <Phone
                  className="mt-0.5 h-5 w-5 shrink-0 text-amber-400"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                    {dict.contacts.phoneLabel}
                  </p>
                  <a
                    href={SITE_CONFIG.contacts.phoneHref}
                    className="mt-1 block text-lg font-extrabold text-white hover:text-amber-300"
                  >
                    {SITE_CONFIG.contacts.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="mt-5 border-t border-white/10 pt-5">
                <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  {dict.contacts.messengersLabel}
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-4 py-3 text-sm font-bold text-slate-950 transition-colors hover:bg-amber-300"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href={SITE_CONFIG.contacts.telegramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-sky-400/30 bg-sky-400/10 px-4 py-3 text-sm font-semibold text-sky-200 transition-colors hover:bg-sky-400/20"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Telegram</span>
                  </a>
                  <a
                    href={SITE_CONFIG.contacts.instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/10"
                  >
                    <Instagram className="h-4 w-4" aria-hidden="true" />
                    <span>Instagram</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#111520] lg:col-span-7">
            <iframe
              title={SITE_CONFIG.address[lang]}
              src={`${SITE_CONFIG.contacts.googleMapsEmbedUrl}&hl=${lang}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[340px] w-full border-0 lg:h-full lg:min-h-[420px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
