import { SITE_CONFIG } from "@/config/site";

export function buildWhatsappUrl(message: string): string {
  const base = SITE_CONFIG.contacts.whatsappHref;
  const separator = base.includes("?") ? "&" : "?";
  return `${base}${separator}text=${encodeURIComponent(message)}`;
}
