import { SECTION_IDS } from "../config/sections";
import { useLanguage } from "../i18n/LanguageContext";
import { InfoIcon } from "./icons";

/**
 * Regulatory text and the legal pages. The privacy policy, terms and licence
 * are the web app's public pages (no sign-in needed), in the chosen language.
 */
export default function FooterLegal() {
  const { copy, links } = useLanguage();
  const { footer } = copy;
  const year = new Date().getFullYear();

  const legalLinks = [
    { href: links.privacy, label: footer.privacy },
    { href: links.terms, label: footer.terms },
    { href: links.licence, label: footer.licence },
    { href: `#${SECTION_IDS.help}`, label: footer.help },
  ];

  return (
    <footer className="w-full bg-neutral-100 px-4 text-neutral-800 sm:px-10">
      <div className="mx-auto max-w-[1100px] py-10 sm:py-12">
        <div className="text-center">
          <div className="inline-flex items-center justify-center gap-2 text-[20px] font-semibold sm:text-[22px]">
            <InfoIcon size={24} className="text-neutral-600" />
            <h2>{footer.regulatoryHeading}</h2>
          </div>
          <p className="mt-4 text-[15px] leading-relaxed text-neutral-700 sm:mt-5 sm:text-[16px]">
            {footer.regulatory}
          </p>
          {footer.translationNote && (
            <p className="mt-3 text-[13px] text-neutral-700">{footer.translationNote}</p>
          )}
        </div>

        <div className="mt-8 h-px bg-neutral-200 sm:mt-10" />

        <div className="flex justify-center">
          <img
            src="/Hewalagrey.svg"
            alt="Hewala"
            className="mt-10 h-[42px] select-none opacity-70 sm:mt-12 sm:h-[48px]"
            loading="lazy"
            decoding="async"
            draggable={false}
          />
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 text-[15px] text-neutral-700 sm:mt-12 sm:flex-row sm:items-center">
          <nav aria-label={footer.legalNav}>
            <ul className="flex flex-wrap items-center gap-x-2 gap-y-1">
              {legalLinks.map((link, i) => (
                <li key={link.label} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden>·</span>}
                  <a href={link.href} className="underline underline-offset-2 hover:text-neutral-900">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="text-neutral-600">{footer.rights(year)}</div>
        </div>
      </div>
    </footer>
  );
}
