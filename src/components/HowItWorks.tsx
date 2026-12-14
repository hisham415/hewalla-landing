import { SECTION_IDS } from "../config/sections";
import { useLanguage } from "../i18n/LanguageContext";
import { BankIcon, CheckCircleIcon, RecipientIcon, UserPlusIcon } from "./icons";

const STEP_ICONS = [UserPlusIcon, RecipientIcon, BankIcon, CheckCircleIcon];

export default function HowItWorks() {
  const { copy, links } = useLanguage();
  const { howItWorks } = copy;

  return (
    <section
      id={SECTION_IDS.howItWorks}
      aria-labelledby="how-title"
      className="scroll-mt-24 px-4 py-14 sm:px-6 sm:py-20 lg:px-10"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-blue">{howItWorks.eyebrow}</p>
          <h2
            id="how-title"
            className="mt-2 text-[2.25rem] font-black uppercase leading-[1.05] tracking-tight text-brand-navy lg:text-[3rem] rtl:leading-snug"
          >
            {howItWorks.title}
          </h2>
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {howItWorks.steps.map((step, i) => {
            const StepIcon = STEP_ICONS[i] ?? CheckCircleIcon;
            return (
              <li
                key={step.title}
                className="relative rounded-3xl border border-neutral-200 bg-white p-6 shadow-[0_8px_24px_rgba(2,6,23,0.05)]"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-mist text-brand-blue">
                    <StepIcon size={24} />
                  </span>
                  <span className="ltr-nums text-4xl font-black text-brand-sky" aria-hidden="true">
                    {i + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-brand-navy">{step.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-neutral-800">{step.body}</p>
              </li>
            );
          })}
        </ol>

        <div className="mt-10 text-center">
          <a
            href={links.signup}
            className="inline-flex h-12 items-center justify-center rounded-full bg-brand-blue px-8 text-base font-semibold text-white shadow-sm transition hover:opacity-95"
          >
            {howItWorks.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
