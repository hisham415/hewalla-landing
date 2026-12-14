import { useLanguage } from "../i18n/LanguageContext";

// The flags are the EEA countries customers send from (Germany, France, Spain,
// the Netherlands) and Sudan, where the money arrives. The original artwork
// (design-sources/countries-group.svg, with the UK and Egypt) is kept in the repo.
export default function GlobalMovement() {
  const { copy } = useLanguage();
  const { global } = copy;

  return (
    <section aria-labelledby="global-title" className="relative bg-white">
      <div className="px-4 py-12 sm:px-6 lg:px-10">
        <figure className="flex justify-center">
          <picture>
            <source srcSet="/img/countries-eea-sudan.webp" type="image/webp" />
            <img
              src="/img/countries-eea-sudan.png"
              alt={global.artAlt}
              width={332}
              height={359}
              className="h-auto w-[68vw] max-w-[332px] select-none"
              loading="lazy"
              decoding="async"
              draggable={false}
            />
          </picture>
        </figure>
        <h2
          id="global-title"
          className="mt-10 text-center text-[2.5rem] font-black uppercase leading-[1.05] tracking-tight text-brand-navy lg:text-[3.625rem] rtl:leading-snug"
        >
          {global.title}
        </h2>
        <p className="mx-auto mt-4 max-w-[60ch] text-center text-base font-medium text-primary-digital-black sm:text-lg md:text-xl">
          {global.subtitle}
        </p>
      </div>
    </section>
  );
}
