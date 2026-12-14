// Every address the landing page links to, in one place. Pure apart from
// reading the build-time environment.
import type { Lang } from "../i18n/types";

const trimSlashes = (url?: string) => (url ?? "").trim().replace(/\/+$/, "");

/** Only absolute https addresses are used; anything else counts as "not set". */
export const httpsUrlOrNull = (value?: string): string | null => {
  const url = (value ?? "").trim();
  if (!url) return null;
  try {
    return new URL(url).protocol === "https:" ? url : null;
  } catch {
    return null;
  }
};

export const APP_BASE_URL =
  trimSlashes(import.meta.env.VITE_APP_BASE_URL) || "https://app.hewalla.com";

export const API_BASE_URL =
  trimSlashes(import.meta.env.VITE_API_BASE_URL) || "https://dev-api.hewalla.com";

/**
 * A page of the customer web app. `lng` is read by the web app's language
 * detector, so a visitor who chose Arabic here lands on the Arabic app.
 */
export const appUrl = (path: string, lang?: Lang, base = APP_BASE_URL) => {
  const url = new URL(path.startsWith("/") ? path : `/${path}`, `${base}/`);
  if (lang) url.searchParams.set("lng", lang);
  return url.toString();
};

export type AppLinks = {
  login: string;
  signup: string;
  privacy: string;
  terms: string;
  licence: string;
};

/** The web app routes: /login, /signup and the public /legal/* pages. */
export const appLinks = (lang: Lang, base = APP_BASE_URL): AppLinks => ({
  login: appUrl("/login", lang, base),
  signup: appUrl("/signup", lang, base),
  privacy: appUrl("/legal/privacy", lang, base),
  terms: appUrl("/legal/terms", lang, base),
  licence: appUrl("/legal/licence", lang, base),
});

export const PLAY_STORE_URL = httpsUrlOrNull(import.meta.env.VITE_PLAY_STORE_URL);
export const APP_STORE_URL = httpsUrlOrNull(import.meta.env.VITE_APP_STORE_URL);

/** The QR code target: a configured download page, else the web app's sign-up. */
export const qrTargetUrl = (lang: Lang) =>
  httpsUrlOrNull(import.meta.env.VITE_QR_TARGET_URL) ?? appLinks(lang).signup;

// Customer support: the same contacts as the app's Help screen and the
// web app's Help page (bouraq-web src/common/utils/support.ts).
export const SUPPORT_WHATSAPP_NUMBER = "201149071132";
export const SUPPORT_EMAIL = "support@hewalla.com";

/** Opens a WhatsApp chat with support (app or WhatsApp Web), greeting pre-filled. */
export const supportWhatsAppUrl = (greeting: string) =>
  `https://wa.me/${SUPPORT_WHATSAPP_NUMBER}?text=${encodeURIComponent(greeting)}`;

/** "+201149071132": show it inside dir="ltr". */
export const supportPhoneDisplay = `+${SUPPORT_WHATSAPP_NUMBER}`;
