/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** The customer web app, e.g. https://app.hewalla.com (sign-up, log-in, legal pages). */
  readonly VITE_APP_BASE_URL?: string;
  /** The API the web app uses, e.g. https://dev-api.hewalla.com (live rate and fee). */
  readonly VITE_API_BASE_URL?: string;
  /** Store pages. Leave empty while the app is not published: the badge then says "Coming soon". */
  readonly VITE_PLAY_STORE_URL?: string;
  readonly VITE_APP_STORE_URL?: string;
  /** What the "Scan to get Hewala" QR code opens. Default: the web app's sign-up page. */
  readonly VITE_QR_TARGET_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
