import { useLanguage } from "../i18n/LanguageContext";
import { BankIcon, DoorIcon, WalletIcon } from "./icons";

// Bank account is the only payout the app offers today (mobile wallet and
// door-to-door are built but switched off in the app), so the copy says so.
const METHOD_ICONS = [BankIcon, WalletIcon, DoorIcon];

export default function ReceiveMethods() {
  const { copy } = useLanguage();
  const { receive } = copy;

  return (
    <section aria-labelledby="receive-title" className="px-2 py-10 sm:px-4">
      <div className="relative rounded-[28px] bg-brand-sky px-4 py-10 sm:py-12 lg:px-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between md:gap-6">
          <div className="md:shrink-0 md:basis-[58%]">
            <h2
              id="receive-title"
              className="text-center text-[2.5rem] font-extrabold uppercase leading-[1.05] tracking-tight text-brand-ink sm:text-start lg:text-[3.625rem] rtl:leading-snug"
            >
              {receive.title}
            </h2>
            <p className="mt-4 text-pretty text-center text-base text-brand-ink/90 sm:text-start sm:text-lg">
              {receive.subtitle}
            </p>

            <ul className="mt-8 grid gap-3">
              {receive.methods.map((method, i) => {
                const MethodIcon = METHOD_ICONS[i] ?? BankIcon;
                return (
                  <li
                    key={method.name}
                    className={`flex items-center gap-4 rounded-2xl bg-white/80 p-4 ${
                      method.available ? "" : "opacity-75"
                    }`}
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white text-brand-blue">
                      <MethodIcon size={22} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-bold text-brand-ink">{method.name}</p>
                      <p className="text-sm text-brand-ink/80">{method.detail}</p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                        method.available ? "bg-success-100 text-success-600" : "bg-neutral-200 text-neutral-800"
                      }`}
                    >
                      {method.status}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="flex items-end justify-center md:shrink-0 md:basis-[38%] md:justify-end">
            <picture>
              <source srcSet="/img/receive-phone.webp" type="image/webp" />
              <img
                src="/img/receive-phone.png"
                alt={receive.phoneAlt}
                width={263}
                height={538}
                className="h-auto w-[62vw] max-w-[263px] select-none drop-shadow-[0_20px_40px_rgba(2,6,23,0.15)]"
                loading="lazy"
                decoding="async"
                draggable={false}
              />
            </picture>
          </div>
        </div>
      </div>
    </section>
  );
}
