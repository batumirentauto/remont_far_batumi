import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import "./globals.css";

export default function NotFound() {
  return (
    <html lang="ru" className="dark">
      <body className="flex min-h-dvh items-center justify-center bg-[#080a0f] px-4 text-slate-100 antialiased">
        <main className="w-full max-w-lg rounded-3xl border border-white/10 bg-[#111520] p-8 text-center shadow-2xl">
          <p className="text-xs font-bold tracking-widest text-amber-400 uppercase">
            404 · ProLight Batumi
          </p>
          <h1 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
            Страница не найдена
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Возможно, ссылка устарела или в адресе есть опечатка. Выберите язык
            и перейдите на главную страницу мастерской.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/ru"
              className="rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-bold text-slate-950 transition-colors hover:bg-amber-300"
            >
              На главную (RU)
            </Link>
            <Link
              href="/ka"
              className="rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              მთავარი (ქარ)
            </Link>
            <Link
              href="/en"
              className="rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Home (EN)
            </Link>
          </div>

          <div className="mt-6 border-t border-white/10 pt-5 text-xs text-slate-400">
            <a
              href={SITE_CONFIG.contacts.phoneHref}
              className="font-semibold text-amber-300 hover:text-amber-200"
            >
              {SITE_CONFIG.contacts.phoneDisplay}
            </a>{" "}
            · {SITE_CONFIG.address.ru}
          </div>
        </main>
      </body>
    </html>
  );
}
