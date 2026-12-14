import { SUPPORT_EMAIL, supportPhoneDisplay, supportWhatsAppUrl } from "../config/links";
import { SECTION_IDS } from "../config/sections";
import { useLanguage } from "../i18n/LanguageContext";
import { ChatIcon, MailIcon } from "./icons";

/** The app's Help screen: WhatsApp with support, plus the support email. */
export default function HelpContact() {
  const { copy } = useLanguage();
  const { help } = copy;

  return (
    <section
      id={SECTION_IDS.help}
      aria-labelledby="help-title"
      className="scroll-mt-24 px-4 py-14 sm:px-6 sm:py-20 lg:px-10"
    >
      <div className="mx-auto flex max-w-[1100px] flex-col items-center gap-8 rounded-[28px] border border-neutral-200 bg-white p-8 text-center shadow-[0_12px_40px_rgba(2,6,23,0.06)] lg:flex-row lg:justify-between lg:p-12 lg:text-start">
        <div>
          <h2
            id="help-title"
            className="text-[2.25rem] font-black uppercase leading-[1.05] tracking-tight text-brand-navy lg:text-[2.75rem] rtl:leading-snug"
          >
            {help.title}
          </h2>
          <p className="mt-3 text-base text-neutral-800 sm:text-lg">{help.subtitle}</p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <a
            href={supportWhatsAppUrl(help.whatsappGreeting)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-14 items-center justify-center gap-3 rounded-full bg-whatsapp px-6 text-base font-semibold text-white shadow-sm transition hover:opacity-95"
          >
            <ChatIcon size={22} />
            <span className="flex flex-col items-start leading-tight">
              <span>{help.whatsapp}</span>
              <span className="ltr-nums text-xs font-medium text-white/85">{supportPhoneDisplay}</span>
            </span>
          </a>
          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            className="inline-flex h-14 items-center justify-center gap-3 rounded-full border border-brand-blue px-6 text-base font-semibold text-brand-blue transition hover:bg-brand-blue/5"
          >
            <MailIcon size={22} />
            <span className="flex flex-col items-start leading-tight">
              <span>{help.email}</span>
              <span className="ltr-nums text-xs font-medium text-brand-blue/80">{SUPPORT_EMAIL}</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
