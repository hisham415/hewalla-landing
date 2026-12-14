export type Lang = "en" | "ar";

export const LANGS: readonly Lang[] = ["en", "ar"];

export type Step = { title: string; body: string };
export type Faq = { q: string; a: string };
export type ReceiveMethod = { name: string; detail: string; status: string; available: boolean };

/** Every text on the page, in one language. en.ts and ar.ts must both fill it. */
export type Copy = {
  meta: { title: string; description: string };
  nav: {
    skip: string;
    howItWorks: string;
    rates: string;
    faq: string;
    help: string;
    login: string;
    signup: string;
    /** The label of the switch: the OTHER language's name. */
    switchLanguage: string;
    switchLanguageAria: string;
    openMenu: string;
    closeMenu: string;
    home: string;
  };
  hero: {
    title: string;
    subtitle: string;
    primary: string;
    secondary: string;
    phoneAlt: string;
    youSend: string;
    recipientGets: string;
    payingWith: string;
    bankTransfer: string;
    arrives: string;
    today: string;
  };
  calculator: {
    eyebrow: string;
    title: string;
    subtitle: string;
    youSend: string;
    recipientGets: string;
    sendAria: string;
    getAria: string;
    rate: string;
    fee: string;
    total: string;
    loading: string;
    minimum: string;
    unavailableTitle: string;
    unavailableBody: string;
    noRateBody: string;
    tryAgain: string;
    feeFailed: string;
    disclaimer: string;
    cta: string;
    haveAccount: string;
    login: string;
  };
  howItWorks: { eyebrow: string; title: string; steps: Step[]; cta: string };
  receive: {
    title: string;
    subtitle: string;
    methods: ReceiveMethod[];
    phoneAlt: string;
  };
  why: { eyebrow: string; title: string; items: Step[] };
  global: { title: string; subtitle: string; artAlt: string };
  app: {
    title: string;
    subtitle: string;
    googlePlay: string;
    appStore: string;
    comingSoon: string;
    useWeb: string;
    qrTitle: string;
    qrAlt: string;
    qrCaption: string;
  };
  faq: { title: string; items: Faq[] };
  help: {
    title: string;
    subtitle: string;
    whatsapp: string;
    whatsappGreeting: string;
    email: string;
  };
  cta: { title: string; subtitle: string; primary: string; secondary: string };
  footer: {
    regulatoryHeading: string;
    regulatory: string;
    /** Shown under a translated regulatory text; empty in English. */
    translationNote: string;
    privacy: string;
    terms: string;
    licence: string;
    help: string;
    legalNav: string;
    rights: (year: number) => string;
  };
};
