import { Camera, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import type { Dictionary } from "@/i18n/types";
import { buildWhatsappUrl } from "@/lib/links";

interface StickyMobileBarProps {
  dict: Dictionary;
}

export function StickyMobileBar({ dict }: StickyMobileBarProps) {
  const whatsappUrl = buildWhatsappUrl(dict.hero.whatsappPrefill);

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#080a0f]/95 p-3 backdrop-blur-md sm:hidden">
      <div className="grid grid-cols-2 gap-2.5">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-3 py-3 text-xs font-bold text-slate-950"
        >
          <Camera className="h-4 w-4" aria-hidden="true" />
          <span>{dict.stickyBar.estimate}</span>
        </a>
        <a
          href={SITE_CONFIG.contacts.phoneHref}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-3 text-xs font-semibold text-white"
        >
          <Phone className="h-4 w-4 text-amber-400" aria-hidden="true" />
          <span>{dict.stickyBar.call}</span>
        </a>
      </div>
    </div>
  );
}
