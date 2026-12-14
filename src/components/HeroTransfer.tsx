import { useLanguage } from "../i18n/LanguageContext";
import { useRate } from "../lib/RateContext";
import { PAYOUT_CURRENCY, SEND_CURRENCY, formatMoney, recipientAmount } from "../lib/quote";
import Flag from "./Flag";
import { BankIcon, ClockIcon } from "./icons";

const EXAMPLE_SEND = 1000;

const cardClass =
  "absolute z-10 w-[min(62vw,250px)] rounded-2xl bg-white/95 p-4 text-start shadow-[0_18px_40px_rgba(2,6,23,0.16)] ring-1 ring-black/5 backdrop-blur-sm sm:w-[260px]";

/**
 * Headline, the two calls to action and the app on a phone, with two cards
 * that say what the app shows before paying: EUR -> SDG at today's rate, paid
 * by bank transfer. Without a live rate the first card shows only the currencies.
 */
export default function HeroTransfer() {
  const { copy, links } = useLanguage();
  const { hero } = copy;
  const rate = useRate();
  const received = rate.status === "ready" ? recipientAmount(EXAMPLE_SEND, rate.rate) : null;

  return (
    <section aria-labelledby="hero-title" className="relative bg-white">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10">
        <div className="pt-10 text-center sm:pt-14">
          <h1
            id="hero-title"
            className="mx-auto max-w-[20ch] text-balance text-[2.5rem] font-black leading-tight tracking-tight text-brand-navy sm:text-[3.25rem] lg:text-[3.625rem] rtl:leading-snug"
          >
            {hero.title}
          </h1>
          <p className="mx-auto mt-4 max-w-[60ch] text-pretty text-base font-medium text-primary-digital-black sm:text-lg md:text-xl">
            {hero.subtitle}
          </p>
          <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:mt-8 sm:flex-row sm:items-center sm:gap-4">
            <a
              href={links.signup}
              className="inline-flex h-12 items-center justify-center rounded-full bg-brand-blue px-6 text-base font-semibold text-white shadow-sm transition hover:opacity-95 sm:px-8"
            >
              {hero.primary}
            </a>
            <a
              href={links.login}
              className="inline-flex h-12 items-center justify-center rounded-full border border-brand-blue px-6 text-base font-semibold text-brand-blue transition hover:bg-brand-blue/5 sm:px-8"
            >
              {hero.secondary}
            </a>
          </div>
        </div>

        {/* Stage: the phone in the middle, the cards on either side of it */}
        <div className="relative mx-auto mt-10 flex max-w-[760px] justify-center pb-6 sm:mt-14">
          <picture>
            <source srcSet="/img/hero-phone.webp" type="image/webp" />
            <img
              src="/img/hero-phone.png"
              alt={hero.phoneAlt}
              width={368}
              height={644}
              className="relative h-auto w-[78vw] max-w-[368px] select-none"
              draggable={false}
              fetchPriority="high"
            />
          </picture>

          {/* Card 1: what is sent and what arrives (start side, near the top) */}
          <div
            className={`${cardClass} start-0 top-[6%] -rotate-3 rtl:rotate-3 sm:start-[2%] lg:-start-[4%] lg:top-[10%]`}
            aria-hidden="true"
          >
            <p className="text-xs font-medium text-neutral-700">{hero.youSend}</p>
            <div className="mt-1 flex items-center justify-between gap-2">
              <span className="ltr-nums text-lg font-bold text-brand-navy">
                {formatMoney(EXAMPLE_SEND, SEND_CURRENCY)}
              </span>
              <Flag code="EU" size={22} />
            </div>
            <div className="my-3 h-px bg-neutral-200" />
            <p className="text-xs font-medium text-neutral-700">{hero.recipientGets}</p>
            <div className="mt-1 flex items-center justify-between gap-2">
              <span className="ltr-nums text-lg font-bold text-brand-navy">
                {received !== null ? formatMoney(received, PAYOUT_CURRENCY) : PAYOUT_CURRENCY}
              </span>
              <Flag code="SD" size={22} />
            </div>
          </div>

          {/* Card 2: how it's paid and when it arrives (end side, near the bottom) */}
          <div
            className={`${cardClass} bottom-[4%] end-0 rotate-3 rtl:-rotate-3 sm:end-[2%] lg:-end-[4%] lg:bottom-[14%]`}
            aria-hidden="true"
          >
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-mist text-brand-blue">
                <BankIcon size={20} />
              </span>
              <div>
                <p className="text-xs font-medium text-neutral-700">{hero.payingWith}</p>
                <p className="text-sm font-bold text-brand-navy">{hero.bankTransfer}</p>
              </div>
            </div>
            <div className="my-3 h-px bg-neutral-200" />
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-mist text-brand-blue">
                <ClockIcon size={20} />
              </span>
              <div>
                <p className="text-xs font-medium text-neutral-700">{hero.arrives}</p>
                <p className="text-sm font-bold text-brand-navy">{hero.today}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
