import { createContext, useContext } from "react";
import type { AppLinks } from "../config/links";
import type { Copy, Lang } from "./types";

export type LanguageValue = {
  lang: Lang;
  dir: "rtl" | "ltr";
  copy: Copy;
  /** Web app links in this language (they carry ?lng=). */
  links: AppLinks;
  setLang: (lang: Lang) => void;
};

export const LanguageContext = createContext<LanguageValue | null>(null);

export const useLanguage = (): LanguageValue => {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useLanguage must be used inside LanguageProvider");
  return value;
};
