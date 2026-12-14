import type { Copy } from "./types";

// Claims here must stay true for the live product: EUR from the EEA to bank
// accounts in Sudan (SDG), paid by bank transfer, Belmoney as the licensed
// partner. Change them together with the app, not on their own.
export const en: Copy = {
  meta: {
    title: "Hewala — Send money from Europe to Sudan",
    description:
      "Send euros from any EEA country to a bank account in Sudan. See the exchange rate, the fee and exactly what your recipient gets before you pay.",
  },
  nav: {
    skip: "Skip to content",
    howItWorks: "How it works",
    rates: "Rates & fees",
    faq: "FAQ",
    help: "Help",
    login: "Log in",
    signup: "Sign up",
    switchLanguage: "العربية",
    switchLanguageAria: "اقرأ هذه الصفحة بالعربية",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    home: "Hewala home",
  },
  hero: {
    title: "SENDING MONEY IS NOW EASIER THAN EVER.",
    subtitle:
      "Send euros from anywhere in the European Economic Area to a bank account in Sudan. You see the rate, the fee and exactly what arrives before you pay.",
    primary: "Create an account",
    secondary: "Send money now",
    phoneAlt: "The Hewala app: the transfer screen",
    youSend: "You send exactly",
    recipientGets: "Recipient gets",
    payingWith: "Paying with",
    bankTransfer: "Bank transfer",
    arrives: "Arrives",
    today: "Today",
  },
  calculator: {
    eyebrow: "Live rate",
    title: "SEE EXACTLY WHAT ARRIVES",
    subtitle:
      "Type an amount in euros or in Sudanese pounds. The other side follows today's rate.",
    youSend: "You send",
    recipientGets: "Recipient gets",
    sendAria: "Amount you send, in euros",
    getAria: "Amount your recipient gets, in Sudanese pounds",
    rate: "Exchange rate",
    fee: "Transfer fee",
    total: "Total to pay",
    loading: "Loading…",
    minimum: "The minimum is EUR 1.",
    unavailableTitle: "The live rate can't be shown right now",
    unavailableBody: "Log in to see today's rate, or try again in a moment.",
    noRateBody: "Today's rate isn't set yet. Log in later to see it.",
    tryAgain: "Try again",
    feeFailed: "The fee couldn't be loaded.",
    disclaimer:
      "Rates and fees can change. The app shows the final amounts before you pay.",
    cta: "Send money",
    haveAccount: "Already have an account?",
    login: "Log in",
  },
  howItWorks: {
    eyebrow: "How it works",
    title: "FOUR STEPS, NO SURPRISES",
    steps: [
      {
        title: "Create your account",
        body: "Sign up with your email and mobile number, then verify your identity with your ID document. You must be 18 or older and live in the EEA.",
      },
      {
        title: "Add your recipient",
        body: "Enter your recipient's name and bank account number in Sudan. Save them once and send again in a few taps.",
      },
      {
        title: "Pay from your bank",
        body: "Choose the amount, check the rate and the fee, then pay securely by bank transfer in euros.",
      },
      {
        title: "Follow it to the end",
        body: "Track every step of your transfer and get a notification when it's completed.",
      },
    ],
    cta: "Get started",
  },
  receive: {
    title: "MULTIPLE WAYS TO RECEIVE MONEY",
    subtitle:
      "Send money straight to a bank account in Sudan today. More ways to receive are on the way.",
    methods: [
      {
        name: "Bank account",
        detail: "Paid into your recipient's bank account in Sudan.",
        status: "Available now",
        available: true,
      },
      {
        name: "Mobile wallet",
        detail: "Paid into your recipient's mobile wallet.",
        status: "Coming soon",
        available: false,
      },
      {
        name: "Door-to-door delivery",
        detail: "Cash delivered to your recipient in person.",
        status: "Coming soon",
        available: false,
      },
    ],
    phoneAlt: "Choosing how the recipient receives the money in the Hewala app",
  },
  why: {
    eyebrow: "Why Hewala",
    title: "BUILT FOR SENDING HOME",
    items: [
      {
        title: "Licensed partner",
        body: "Payments in the EEA are processed by Belmoney S.A., a payment institution licensed by the National Bank of Belgium.",
      },
      {
        title: "Clear fees",
        body: "One flat fee. The fee, the rate and the total are shown before you pay.",
      },
      {
        title: "Pay from your own bank",
        body: "Pay by bank transfer from your own account and approve it with your bank.",
      },
      {
        title: "Live tracking",
        body: "See where every transfer is and get notified when its status changes.",
      },
      {
        title: "Arabic and English",
        body: "Use Hewala in the language you prefer, on your phone or on the web.",
      },
      {
        title: "Help on WhatsApp",
        body: "Questions? Our support team answers on WhatsApp.",
      },
    ],
  },
  global: {
    title: "FROM EUROPE TO SUDAN.",
    subtitle:
      "Send from any country in the European Economic Area. Simple to use, clear fees, and every step in sight.",
    artAlt:
      "The Hewala logo between the flags of Sudan, Germany, France, Spain and the Netherlands",
  },
  app: {
    title: "GET THE APP FOR MANAGING MONEY EVERYWHERE",
    subtitle:
      "Choose how much you want to send and see the exact amount your recipient will receive.",
    googlePlay: "Get it on Google Play",
    appStore: "Download on the App Store",
    comingSoon: "Coming soon",
    useWeb: "Or use Hewala in your browser",
    qrTitle: "Scan to get Hewala",
    qrAlt: "QR code that opens Hewala on your phone",
    qrCaption: "Opens Hewala on your phone",
  },
  faq: {
    title: "FREQUENTLY ASKED QUESTIONS",
    items: [
      {
        q: "Who can use Hewala?",
        a: "Anyone aged 18 or over who lives in a country of the European Economic Area and can verify their identity with a valid ID document.",
      },
      {
        q: "Where can I send money?",
        a: "To bank accounts in Sudan. You send euros and your recipient gets Sudanese pounds (SDG).",
      },
      {
        q: "How do I pay?",
        a: "By bank transfer in euros from your own bank account. You approve the payment with your bank, and the app tells you as soon as it has been received.",
      },
      {
        q: "How much does it cost?",
        a: "You pay the amount plus one flat transfer fee. The exchange rate, the fee and the total are all shown before you confirm.",
      },
      {
        q: "How long does a transfer take?",
        a: "The app shows when your transfer is expected to arrive before you pay, and you can follow every step until it's completed.",
      },
      {
        q: "What do I need to sign up?",
        a: "An email address, a mobile number, your personal details and a valid identity document: a passport or a national ID card. A driving licence is accepted only for residents of Sweden, the Netherlands and France.",
      },
      {
        q: "Is my money safe?",
        a: "Your payments in the EEA are processed by Belmoney S.A., a payment institution licensed and supervised by the National Bank of Belgium.",
      },
      {
        q: "Can I use Hewala on my computer?",
        a: "Yes. Everything you can do in the app — sign up, add recipients, send and track transfers — also works in your browser at app.hewalla.com.",
      },
    ],
  },
  help: {
    title: "NEED HELP?",
    subtitle: "Talk to our support team on WhatsApp or send us an email.",
    whatsapp: "Chat on WhatsApp",
    whatsappGreeting: "Hello",
    email: "Email us",
  },
  cta: {
    title: "READY TO SEND?",
    subtitle: "Create your account in a few minutes.",
    primary: "Create an account",
    secondary: "Log in",
  },
  footer: {
    regulatoryHeading: "Regulatory Information",
    regulatory:
      "European Economic Area (EEA) Services: The Investors LTD's payment services in the European Economic Area (EEA) territory are provided through a white-label partnership with Belmoney S.A., a payment institution licensed and under supervision of the National Bank of Belgium, registration no. 0540.745.997, with passport rights to operate in all EEA countries in accordance with PSD2 (Directive (EU) 2015/2366). All payments in the EEA are powered and processed by Belmoney in accordance with Belgian and European law.",
    translationNote: "",
    privacy: "Privacy policy",
    terms: "Terms and conditions",
    licence: "Licence",
    help: "Help",
    legalNav: "Legal",
    rights: (year) => `© Hewala, ${year}`,
  },
};
