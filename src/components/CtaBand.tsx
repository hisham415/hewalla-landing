import { useLanguage } from "../i18n/LanguageContext";

export default function CtaBand() {
  const { copy, links } = useLanguage();
  const { cta } = copy;

  return (
    <section aria-labelledby="cta-title" className="px-4 pb-14 sm:px-6 sm:pb-20 lg:px-10">
      <div className="mx-auto max-w-[1100px] rounded-[28px] bg-linear-to-br from-brand-navy to-brand-blue px-6 py-12 text-center text-white sm:px-12">
        <h2
          id="cta-title"
          className="text-[2.25rem] font-black uppercase leading-[1.05] tracking-tight lg:text-[3rem] rtl:leading-snug"
        >
          {cta.title}
        </h2>
        <p className="mt-3 text-base text-white/85 sm:text-lg">{cta.subtitle}</p>
        <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <a
            href={links.signup}
            className="inline-flex h-12 items-center justify-center rounded-full bg-white px-8 text-base font-semibold text-brand-navy shadow-sm transition hover:opacity-95"
          >
            {cta.primary}
          </a>
          <a
            href={links.login}
            className="inline-flex h-12 items-center justify-center rounded-full border border-white/70 px-8 text-base font-semibold text-white transition hover:bg-white/10"
          >
            {cta.secondary}
          </a>
        </div>
      </div>
    </section>
  );
}
