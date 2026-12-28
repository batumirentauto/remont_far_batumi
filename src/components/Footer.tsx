import Link from "next/link";
import { LOCALES, type Locale } from "@/config/site";
import type { Dictionary } from "@/i18n/types";

interface FooterProps {
  lang: Locale;
  dict: Dictionary;
  pathSuffix?: string;
}

const LOCALE_LABELS: Record<Locale, string> = {
  ru: "Русский",
  ka: "ქართული",
  en: "English",
};

export function Footer({ lang, dict, pathSuffix = "" }: FooterProps) {
  return (
    <footer className="border-t border-white/10 bg-[#06080c] pt-10 pb-24 sm:pb-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="text-sm font-semibold text-white">
            {dict.footer.rights}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            © {new Date().getFullYear()} · Batumi, Georgia
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2 text-xs">
            {LOCALES.map((loc) => (
              <Link
                key={loc}
                href={`/${loc}${pathSuffix}`}
                aria-current={loc === lang ? "page" : undefined}
                className={`rounded-lg px-2.5 py-1 font-medium transition-colors ${
                  loc === lang
                    ? "bg-amber-400/15 text-amber-300"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {LOCALE_LABELS[loc]}
              </Link>
            ))}
          </div>

          <a
            href="#top"
            className="text-xs font-medium text-slate-400 hover:text-white"
          >
            {dict.footer.backToTop} ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
