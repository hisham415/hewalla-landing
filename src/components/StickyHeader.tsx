import { useEffect, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { SECTION_IDS } from "../config/sections";
import { LanguageIcon } from "./icons";

// No display class here: each use adds inline-flex or hidden sm:inline-flex.
const pill =
  "items-center justify-center rounded-full px-5 h-10 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-blue";
const primaryPill = `${pill} bg-brand-blue text-white shadow-sm hover:opacity-95`;
const outlinePill = `${pill} border border-brand-blue text-brand-blue hover:bg-brand-blue/5`;

/**
 * Phone: language + menu (sections, log in, sign up).
 * Tablet: language, log in, sign up + menu (sections).
 * Desktop: sections, language, log in, sign up.
 */
export default function StickyHeader() {
  const { copy, links, lang, setLang } = useLanguage();
  const { nav } = copy;
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const navItems = [
    { href: `#${SECTION_IDS.howItWorks}`, label: nav.howItWorks },
    { href: `#${SECTION_IDS.rates}`, label: nav.rates },
    { href: `#${SECTION_IDS.faq}`, label: nav.faq },
    { href: `#${SECTION_IDS.help}`, label: nav.help },
  ];
  const otherLang = lang === "ar" ? "en" : "ar";
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/85 backdrop-blur supports-backdrop-filter:bg-white/70">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:shadow"
      >
        {nav.skip}
      </a>
      <nav aria-label="Main" className="px-4 py-4 sm:px-6 sm:py-5 lg:px-8">
        <div className="relative flex items-center justify-between gap-3">
          <a href="/" className="flex shrink-0 items-center" aria-label={nav.home}>
            <img src="/Hewala.svg" alt="" className="h-8 w-auto" width={120} height={32} />
          </a>

          <ul className="hidden items-center gap-1 text-sm font-medium text-neutral-800 lg:flex">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-full px-3 py-2 transition hover:bg-brand-mist hover:text-brand-navy"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => {
                setLang(otherLang);
                close();
              }}
              lang={otherLang}
              aria-label={nav.switchLanguageAria}
              className="inline-flex h-10 items-center gap-2 rounded-full px-2 text-sm font-semibold text-brand-navy transition hover:bg-brand-mist sm:px-3"
            >
              <LanguageIcon size={18} />
              {nav.switchLanguage}
            </button>
            <a href={links.login} className={`hidden sm:inline-flex ${primaryPill}`}>
              {nav.login}
            </a>
            <a href={links.signup} className={`hidden sm:inline-flex ${outlinePill}`}>
              {nav.signup}
            </a>

            {/* The + that turns into = */}
            <button
              type="button"
              onClick={() => setOpen((s) => !s)}
              aria-label={open ? nav.closeMenu : nav.openMenu}
              aria-expanded={open}
              aria-controls="site-menu"
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-brand-blue transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue lg:hidden"
            >
              <span aria-hidden className="relative block h-6 w-6">
                <span
                  className={`absolute left-1/2 top-1/2 -translate-x-1/2 rounded bg-current transition-all duration-200 ease-out ${
                    open ? "h-[2px] w-6 -translate-y-[6px]" : "h-[2px] w-6 -translate-y-1/2"
                  }`}
                />
                <span
                  className={`absolute left-1/2 top-1/2 -translate-x-1/2 rounded bg-current transition-all duration-200 ease-out ${
                    open ? "h-[2px] w-6 translate-y-[6px]" : "h-6 w-[2px] -translate-y-1/2"
                  }`}
                />
              </span>
            </button>
          </div>

          <div
            id="site-menu"
            className={`absolute end-0 top-[calc(100%+12px)] w-64 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl transition lg:hidden ${
              open
                ? "pointer-events-auto visible translate-y-0 opacity-100"
                : "pointer-events-none invisible -translate-y-1 opacity-0"
            }`}
          >
            <ul className="grid p-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={close}
                    className="block rounded-lg px-4 py-3 text-sm font-medium text-neutral-800 hover:bg-brand-mist"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="grid gap-2 p-2 pt-0 sm:hidden">
              <a href={links.login} onClick={close} className={`inline-flex ${primaryPill}`}>
                {nav.login}
              </a>
              <a href={links.signup} onClick={close} className={`inline-flex ${outlinePill}`}>
                {nav.signup}
              </a>
            </div>
          </div>
        </div>
      </nav>

      {open && (
        <button
          aria-hidden
          tabIndex={-1}
          className="fixed inset-0 -z-10 cursor-default bg-black/0 lg:hidden"
          onClick={close}
        />
      )}
    </header>
  );
}
