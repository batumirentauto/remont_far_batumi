# Ремонт фар в Батуми — Мастер Владимир (Next.js)

Конверсионный 3-язычный сайт (`RU`, `KA`, `EN`) на **Next.js 15 (App Router) + Tailwind CSS v4** с локальным SEO под Батуми и готовностью к деплою на **GitHub + Railway**.

## Быстрый старт локально

```bash
npm install
npm run dev
```

Откройте [http://localhost:3000/ru](http://localhost:3000/ru) (а также `/ka` и `/en`).

## Где обновить реальные контакты и домен

Либо задайте переменные окружения в Railway (см. `.env.example`), либо отредактируйте `src/config/site.ts`:
- `NEXT_PUBLIC_SITE_URL` — итоговый домен (например, `https://prolightbatumi.ge`)
- `NEXT_PUBLIC_PHONE_DISPLAY` / `NEXT_PUBLIC_PHONE_HREF` — телефон Владимира
- `NEXT_PUBLIC_WHATSAPP_URL` — ссылка WhatsApp (`https://wa.me/995...`)
- `NEXT_PUBLIC_TELEGRAM_URL` — ссылка Telegram
- `NEXT_PUBLIC_INSTAGRAM_URL` — ссылка Instagram
- `NEXT_PUBLIC_GOOGLE_MAPS_URL` — ссылка на точку мастерской в Google Maps
- `NEXT_PUBLIC_GA_MEASUREMENT_ID` — ID счётчика Google Analytics 4 (`G-...`, по умолчанию уже подключён; автоматически отслеживает клики по WhatsApp, Telegram, телефону, Instagram и карте)
- `NEXT_PUBLIC_YANDEX_METRICA_ID` — номер счётчика Яндекс.Метрики (по умолчанию уже подключён; Вебвизор, карта кликов и цели `contact_click`, `click_whatsapp`, `click_telegram`, `click_phone`, `click_instagram`, `click_google_maps`)
- `NEXT_PUBLIC_GSC_VERIFICATION` — код подтверждения Google Search Console (опционально)
- `NEXT_PUBLIC_YANDEX_VERIFICATION` — код подтверждения Яндекс Вебмастер (опционально)

## Куда добавлять реальные фото и отзывы

- **Фото «До / После»:** сохраните в `public/images/cases/` и подключите в `src/components/CasesSection.tsx`.
- **Фото Владимира / бокса / печки:** сохраните в `public/images/master.webp` и подключите в `src/components/MasterProfile.tsx`.
- **Реальные отзывы:** добавьте в `src/components/ReviewsSection.tsx`.
- **Новые вопросы FAQ:** добавьте в `src/i18n/ru.ts`, `src/i18n/ka.ts`, `src/i18n/en.ts` (JSON-LD `FAQPage` обновится автоматически).

## Деплой на Railway

1. Создайте репозиторий на GitHub и запушьте проект.
2. В Railway нажмите **New Project → Deploy from GitHub repo**.
3. Добавьте переменные из `.env.example` в **Variables**.
4. Railway автоматически выполнит `npm run build` и запустит `npm start` (`next start -H 0.0.0.0 -p ${PORT:-3000}`).
