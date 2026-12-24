"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { SITE_CONFIG } from "@/config/site";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    ym?: (id: number, action: string, ...args: unknown[]) => void;
  }
}

export function Analytics() {
  const gaId = SITE_CONFIG.seo.gaMeasurementId;
  const ymRaw = SITE_CONFIG.seo.yandexMetricaId;
  const ymId = ymRaw && /^\d+$/.test(ymRaw) ? Number(ymRaw) : null;
  const pathname = usePathname();
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (gaId && window.gtag) {
      window.gtag("config", gaId, {
        page_path: pathname,
        anonymize_ip: true,
      });
    }

    if (ymId && window.ym) {
      window.ym(ymId, "hit", window.location.href);
    }
  }, [pathname, gaId, ymId]);

  useEffect(() => {
    if (!gaId && !ymId) return;

    function handleClick(event: MouseEvent) {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href") || "";
      let channel: string | null = null;

      if (href.startsWith("tel:")) channel = "phone";
      else if (href.includes("wa.me") || href.includes("whatsapp.com"))
        channel = "whatsapp";
      else if (href.includes("t.me")) channel = "telegram";
      else if (href.includes("instagram.com")) channel = "instagram";
      else if (
        href.includes("google.com/maps") ||
        href.includes("maps.app.goo.gl")
      )
        channel = "google_maps";

      if (!channel) return;

      if (gaId && window.gtag) {
        window.gtag("event", "contact_click", {
          event_category: "lead",
          contact_channel: channel,
          link_url: href,
        });
      }

      if (ymId && window.ym) {
        window.ym(ymId, "reachGoal", "contact_click", {
          channel,
          link_url: href,
        });
        window.ym(ymId, "reachGoal", `click_${channel}`, {
          link_url: href,
        });
      }
    }

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [gaId, ymId]);

  if (!gaId && !ymId) return null;

  return (
    <>
      {gaId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              window.gtag = gtag;
              gtag('js', new Date());
              gtag('config', '${gaId}', { anonymize_ip: true });
            `}
          </Script>
        </>
      )}

      {ymId && (
        <>
          <Script id="yandex-metrica-init" strategy="afterInteractive">
            {`
              (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
              m[i].l=1*new Date();
              for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
              k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
              (window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");

              ym(${ymId}, "init", {
                clickmap: true,
                trackLinks: true,
                accurateTrackBounce: true,
                webvisor: true
              });
            `}
          </Script>
          <noscript>
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://mc.yandex.ru/watch/${ymId}`}
                style={{ position: "absolute", left: "-9999px" }}
                alt=""
              />
            </div>
          </noscript>
        </>
      )}
    </>
  );
}
