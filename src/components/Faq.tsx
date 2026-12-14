import { SECTION_IDS } from "../config/sections";
import { useLanguage } from "../i18n/LanguageContext";
import { ChevronIcon } from "./icons";

export default function Faq() {
  const { copy, lang } = useLanguage();
  const { faq } = copy;

  // Lets search engines show the answers (schema.org FAQPage).
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: lang,
    mainEntity: faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <section
      id={SECTION_IDS.faq}
      aria-labelledby="faq-title"
      className="scroll-mt-24 bg-neutral-100 px-4 py-14 sm:px-6 sm:py-20 lg:px-10"
    >
      <div className="mx-auto max-w-[860px]">
        <h2
          id="faq-title"
          className="text-center text-[2.25rem] font-black uppercase leading-[1.05] tracking-tight text-brand-navy lg:text-[3rem] rtl:leading-snug"
        >
          {faq.title}
        </h2>
        <div className="mt-10 grid gap-3">
          {faq.items.map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl bg-white p-5 shadow-[0_4px_16px_rgba(2,6,23,0.04)] open:shadow-[0_10px_30px_rgba(2,6,23,0.08)] sm:p-6"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 text-start text-base font-bold text-brand-navy sm:text-lg">
                {item.q}
                <ChevronIcon size={22} className="shrink-0 text-brand-blue transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-[15px] leading-relaxed text-neutral-800">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
      <script
        type="application/ld+json"
        // Built here from our own copy (no user input).
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
    </section>
  );
}
