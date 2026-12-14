import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { STORAGE_KEY, detectLanguage } from "./i18n/detect";
import { LanguageProvider } from "./i18n/LanguageProvider";
import { RateProvider } from "./lib/RateProvider";

const storedLanguage = (() => {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
})();

const initialLanguage = detectLanguage(
  window.location.search,
  storedLanguage,
  navigator.languages?.length ? navigator.languages : [navigator.language]
);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LanguageProvider initial={initialLanguage}>
      <RateProvider>
        <App />
      </RateProvider>
    </LanguageProvider>
  </StrictMode>
);
