"use client";

import { useEffect } from "react";
import Script from "next/script";
import { SITE_CONFIG } from "@/config/site";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function Analytics() {
  const gaId = SITE_CONFIG.seo.gaMeasurementId;

  useEffect(() => {
    if (!gaId) return;

    function handleClick(event: MouseEvent) {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor || !window.gtag) return;

      const href = anchor.getAttribute("href") || "";
      let channel: string | null = null;

      if (href.startsWith("tel:")) channel = "phone";
      else if (href.includes("wa.me") || href.includes("whatsapp.com"))
        channel = "whatsapp";
      else if (href.includes("t.me")) channel = "telegram";
      else if (href.includes("instagram.com")) channel = "instagram";
      else if (href.includes("google.com/maps") || href.includes("maps.app.goo.gl"))
        channel = "google_maps";

      if (channel) {
        window.gtag("event", "contact_click", {
          event_category: "lead",
          contact_channel: channel,
          link_url: href,
        });
      }
    }

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [gaId]);

  if (!gaId) return null;

  return (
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
  );
}
