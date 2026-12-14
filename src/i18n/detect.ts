// Which language to open the page in. Pure: no DOM.
import { LANGS, type Lang } from "./types";

export const STORAGE_KEY = "hewala.lang";

const asLang = (value: string | null | undefined): Lang | null => {
  const code = (value ?? "").trim().toLowerCase().slice(0, 2);
  return (LANGS as readonly string[]).includes(code) ? (code as Lang) : null;
};

/**
 * 1. ?lang= or ?lng= in the address (a shared link, or the web app's own param);
 * 2. the language this browser chose here before;
 * 3. the browser's first preferred language when it is Arabic;
 * 4. English.
 */
export const detectLanguage = (
  search: string,
  stored: string | null,
  browserLanguages: readonly string[]
): Lang => {
  const params = new URLSearchParams(search);
  return (
    asLang(params.get("lang")) ??
    asLang(params.get("lng")) ??
    asLang(stored) ??
    (asLang(browserLanguages[0]) === "ar" ? "ar" : "en")
  );
};

export const directionOf = (lang: Lang): "rtl" | "ltr" => (lang === "ar" ? "rtl" : "ltr");
