import type { Dictionary } from "@/i18n/types";

interface FaqSectionProps {
  dict: Dictionary;
}

export function FaqSection({ dict }: FaqSectionProps) {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="faq-accordion border-b border-white/10 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-bold tracking-widest text-amber-400 uppercase">
            {dict.faq.eyebrow}
          </p>
          <h2
            id="faq-heading"
            className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-4xl"
          >
            {dict.faq.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            {dict.faq.subtitle}
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {dict.faq.items.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <div className="px-6 pb-5 pl-12 text-sm leading-relaxed text-slate-300">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
