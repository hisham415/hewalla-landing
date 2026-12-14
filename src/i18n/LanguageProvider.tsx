import { useEffect, useState, type ReactNode } from "react";
import { appLinks } from "../config/links";
import { COPY } from "./copy";
import { STORAGE_KEY, directionOf } from "./detect";
import { LanguageContext } from "./LanguageContext";
import type { Lang } from "./types";

const setMeta = (selector: string, content: string) =>
  document.querySelector(selector)?.setAttribute("content", content);

/** Keeps <html lang/dir>, the title and the share texts in the chosen language. */
export function LanguageProvider({ initial, children }: { initial: Lang; children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initial);

  useEffect(() => {
    const { meta } = COPY[lang];
    const root = document.documentElement;
    root.lang = lang;
    root.dir = directionOf(lang);
    document.title = meta.title;
    setMeta('meta[name="description"]', meta.description);
    setMeta('meta[property="og:title"]', meta.title);
    setMeta('meta[property="og:description"]', meta.description);
    setMeta('meta[property="og:locale"]', lang === "ar" ? "ar_AR" : "en_GB");
  }, [lang]);

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Private mode: the choice lasts for this visit only.
    }
    // Keep the address shareable in the chosen language.
    const url = new URL(window.location.href);
    url.searchParams.set("lang", next);
    url.searchParams.delete("lng");
    window.history.replaceState(window.history.state, "", url);
  };

  return (
    <LanguageContext.Provider
      value={{ lang, dir: directionOf(lang), copy: COPY[lang], links: appLinks(lang), setLang }}
    >
      {children}
    </LanguageContext.Provider>
  );
}
