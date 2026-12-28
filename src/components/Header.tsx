"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Camera, Phone, MapPin, Clock } from "lucide-react";
import { LOCALES, SITE_CONFIG, type Locale } from "@/config/site";
import type { Dictionary } from "@/i18n/types";
import { buildWhatsappUrl } from "@/lib/links";
import { BrandLogo } from "./BrandLogo";

interface HeaderProps {
  lang: Locale;
  dict: Dictionary;
  pathSuffix?: string;
}

const LOCALE_LABELS: Record<Locale, string> = {
  ru: "RU",
  ka: "ქარ",
  en: "EN",
};

export function Header({ lang, dict, pathSuffix = "" }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const whatsappUrl = buildWhatsappUrl(dict.hero.whatsappPrefill);
  const homePrefix = pathSuffix ? `/${lang}` : "";

  const navLinks = [
    { href: `${homePrefix}#services`, label: dict.nav.services },
    { href: `${homePrefix}#process`, label: dict.nav.process },
    { href: `${homePrefix}#cases`, label: dict.nav.cases },
    { href: `${homePrefix}#master`, label: dict.nav.master },
    { href: `${homePrefix}#faq`, label: dict.nav.faq },
    { href: `${homePrefix}#b2b`, label: dict.nav.b2b },
    { href: `${homePrefix}#contacts`, label: dict.nav.contacts },
  ];

  return (
    <>
      {/* Compact top utility bar with visible phone, hours, and quick messenger links */}
      <div className="border-b border-white/10 bg-[#06080d] text-xs text-slate-300">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-3 py-2 sm:px-6 lg:px-8">
          <div className="hidden items-center gap-5 md:flex">
            <a
              href="#contacts"
              className="inline-flex items-center gap-1.5 text-slate-400 transition-colors hover:text-slate-200"
            >
              <MapPin className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
              <span>{SITE_CONFIG.address[lang]}</span>
            </a>
            <span className="inline-flex items-center gap-1.5 text-slate-400">
              <Clock className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
              <span>{SITE_CONFIG.hours[lang]}</span>
            </span>
          </div>

          <div className="flex w-full items-center justify-between gap-4 md:w-auto md:justify-end">
            <a
              href={SITE_CONFIG.contacts.phoneHref}
              className="inline-flex items-center gap-1.5 font-bold tracking-wide text-white transition-colors hover:text-amber-300"
            >
              <Phone className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
              <span>{SITE_CONFIG.contacts.phoneDisplay}</span>
            </a>

            <div className="flex items-center gap-3 text-[11px] font-semibold">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-300 transition-colors hover:text-amber-200"
              >
                WhatsApp
              </a>
              <span aria-hidden="true" className="text-white/20">
                ·
              </span>
              <a
                href={SITE_CONFIG.contacts.telegramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-300 transition-colors hover:text-sky-200"
              >
                Telegram
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main sticky navigation bar */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080a0f]/88 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:gap-4 sm:px-6 lg:px-8">
          <Link
            href={pathSuffix ? `/${lang}` : "#top"}
            className="flex min-w-0 items-center gap-2.5 text-sm font-semibold tracking-tight text-white"
          >
            <BrandLogo className="h-9 w-9 shrink-0 sm:h-10 sm:w-10" />
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-[13px] font-bold text-white sm:text-sm">
                {SITE_CONFIG.brandName[lang].split("—")[0].trim()}
              </span>
              <span className="block truncate text-[11px] font-medium text-slate-400">
                {SITE_CONFIG.address.city} · 350 ₾+
              </span>
            </span>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-0.5 xl:flex"
          >
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap rounded-lg px-2.5 py-2 text-[13px] font-medium text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <div
              className="flex items-center rounded-lg border border-white/10 bg-white/[0.03] p-0.5"
              role="group"
              aria-label={dict.footer.languages}
            >
              {LOCALES.map((loc) => {
                const isCurrent = loc === lang;
                return (
                  <Link
                    key={loc}
                    href={`/${loc}${pathSuffix}`}
                    aria-current={isCurrent ? "page" : undefined}
                    className={`rounded-md px-1.5 py-1 text-[11px] font-semibold transition-colors sm:px-2 sm:text-xs ${
                      isCurrent
                        ? "bg-amber-400 text-slate-950"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    {LOCALE_LABELS[loc]}
                  </Link>
                );
              })}
            </div>

            <a
              href={`${homePrefix}#photo-estimate`}
              className="hidden items-center gap-1.5 whitespace-nowrap rounded-xl bg-amber-400 px-3.5 py-2 text-xs font-bold text-slate-950 shadow-sm shadow-amber-500/20 transition-colors hover:bg-amber-300 sm:inline-flex"
            >
              <Camera className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{dict.nav.ctaPhoto}</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-panel"
              aria-label={menuOpen ? dict.nav.menuClose : dict.nav.menuOpen}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-200 transition-colors hover:bg-white/10 xl:hidden"
            >
              {menuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div
            id="mobile-nav-panel"
            className="border-t border-white/10 bg-[#0d1018] px-4 py-4 xl:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-xl px-3 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/5 hover:text-amber-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-3 space-y-2 border-t border-white/10 pt-3">
              <a
                href={SITE_CONFIG.contacts.phoneHref}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-bold text-white"
              >
                <Phone className="h-4 w-4 text-amber-400" aria-hidden="true" />
                <span>{SITE_CONFIG.contacts.phoneDisplay}</span>
              </a>
              <a
                href={`${homePrefix}#photo-estimate`}
                onClick={() => setMenuOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-4 py-3 text-sm font-bold text-slate-950"
              >
                <Camera className="h-4 w-4" aria-hidden="true" />
                <span>{dict.nav.ctaPhoto}</span>
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
