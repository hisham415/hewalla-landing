import { useEffect, useId, useState } from "react";
import { SECTION_IDS } from "../config/sections";
import { useLanguage } from "../i18n/LanguageContext";
import { fetchFee } from "../lib/api";
import { useRate } from "../lib/RateContext";
import {
  PAYOUT_CURRENCY,
  SEND_CURRENCY,
  canSend,
  formatAmountText,
  formatMoney,
  formatRate,
  parseAmount,
  recipientAmount,
  sanitizeAmountInput,
  sendAmountFor,
  showMinimumHint,
  toAmountText,
  totalToPay,
} from "../lib/quote";
import { useDebouncedValue } from "../lib/useDebouncedValue";
import Flag from "./Flag";
import { InfoIcon } from "./icons";

const DEFAULT_SEND = "100";

type FeeState =
  | { status: "none" }
  | { status: "loading" }
  | { status: "known"; amount: number; fee: number }
  | { status: "failed" };

/**
 * The web app's Home calculator, for visitors: type EUR or SDG, the other side
 * follows today's fixed rate; the fee comes from the server for the EUR amount.
 * Nothing is made up: no rate means no recipient figure, no fee means "—".
 */
export default function RateCalculator() {
  const { copy, links } = useLanguage();
  const t = copy.calculator;
  const rate = useRate();
  const liveRate = rate.status === "ready" ? rate.rate : undefined;

  // The EUR field is the source of truth; the SDG field shows what's typed
  // there while it has focus.
  const [sendText, setSendText] = useState(DEFAULT_SEND);
  const [receiveText, setReceiveText] = useState<string | null>(null);
  const send = parseAmount(sendText);
  const received = liveRate !== undefined && send > 0 ? recipientAmount(send, liveRate) : null;

  const feeAmount = useDebouncedValue(send, 400);
  const [feeAttempt, setFeeAttempt] = useState(0);
  const [fee, setFee] = useState<FeeState>({ status: "none" });
  useEffect(() => {
    if (!canSend(feeAmount)) {
      setFee({ status: "none" });
      return;
    }
    const controller = new AbortController();
    setFee({ status: "loading" });
    fetchFee(feeAmount, controller.signal)
      .then((value) => setFee({ status: "known", amount: feeAmount, fee: value }))
      .catch(() => {
        if (!controller.signal.aborted) setFee({ status: "failed" });
      });
    return () => controller.abort();
  }, [feeAmount, feeAttempt]);

  // The fee shown always belongs to the amount on screen.
  const feeNow = fee.status === "known" && fee.amount === send ? fee.fee : null;
  const feeLoading = canSend(send) && (fee.status === "loading" || (fee.status === "known" && fee.amount !== send) || feeAmount !== send);

  const sendId = useId();
  const receiveId = useId();
  const unavailable = rate.status === "error" || rate.status === "none";

  return (
    <section
      id={SECTION_IDS.rates}
      aria-labelledby="rates-title"
      className="scroll-mt-24 bg-brand-mist px-4 py-14 sm:px-6 sm:py-20 lg:px-10"
    >
      <div className="mx-auto grid max-w-[1100px] grid-cols-1 items-center gap-10 lg:grid-cols-2">
        <div className="text-center lg:text-start">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-blue">{t.eyebrow}</p>
          <h2
            id="rates-title"
            className="mt-2 text-[2.25rem] font-black uppercase leading-[1.05] tracking-tight text-brand-navy lg:text-[3rem] rtl:leading-snug"
          >
            {t.title}
          </h2>
          <p className="mt-4 text-base font-medium text-primary-digital-black sm:text-lg">{t.subtitle}</p>
          <p className="mt-6 flex items-start justify-center gap-2 text-sm text-neutral-800 lg:justify-start">
            <InfoIcon size={18} className="mt-0.5 shrink-0 text-brand-blue" />
            <span>{t.disclaimer}</span>
          </p>
        </div>

        <div className="rounded-3xl bg-white p-5 shadow-[0_24px_60px_rgba(0,52,121,0.12)] ring-1 ring-black/5 sm:p-7">
          {/* You send (EUR) */}
          <label htmlFor={sendId} className="text-sm font-semibold text-neutral-800">
            {t.youSend}
          </label>
          <div className="mt-2 flex items-center gap-3 rounded-2xl border border-neutral-300 bg-white px-4 py-3 focus-within:border-brand-blue focus-within:ring-2 focus-within:ring-brand-blue/30">
            <input
              id={sendId}
              inputMode="decimal"
              autoComplete="off"
              dir="ltr"
              aria-label={t.sendAria}
              value={sendText}
              onChange={(e) => {
                setReceiveText(null);
                setSendText(sanitizeAmountInput(e.target.value));
              }}
              onBlur={() => setSendText(toAmountText(send))}
              placeholder="0"
              className="ltr-nums w-0 min-w-0 flex-1 bg-transparent text-2xl font-bold text-brand-navy outline-none placeholder:text-neutral-400"
            />
            <span className="flex items-center gap-2 text-base font-semibold text-neutral-800">
              <Flag code="EU" size={24} />
              {SEND_CURRENCY}
            </span>
          </div>
          {showMinimumHint(send) && (
            <p className="mt-2 text-sm font-medium text-error-500" role="status">
              {t.minimum}
            </p>
          )}

          {/* Recipient gets (SDG) */}
          <label htmlFor={receiveId} className="mt-5 block text-sm font-semibold text-neutral-800">
            {t.recipientGets}
          </label>
          <div
            className={`mt-2 flex items-center gap-3 rounded-2xl border px-4 py-3 ${
              liveRate === undefined
                ? "border-neutral-200 bg-neutral-100"
                : "border-neutral-300 bg-white focus-within:border-brand-blue focus-within:ring-2 focus-within:ring-brand-blue/30"
            }`}
          >
            <input
              id={receiveId}
              inputMode="decimal"
              autoComplete="off"
              dir="ltr"
              aria-label={t.getAria}
              disabled={liveRate === undefined}
              value={
                receiveText ?? (received !== null ? formatAmountText(String(received)) : "")
              }
              onChange={(e) => {
                const clean = sanitizeAmountInput(e.target.value);
                setReceiveText(clean);
                if (liveRate !== undefined) {
                  const eur = parseAmount(clean);
                  setSendText(eur > 0 ? toAmountText(sendAmountFor(eur, liveRate)) : "");
                }
              }}
              onBlur={() => setReceiveText(null)}
              placeholder={liveRate === undefined ? "—" : "0"}
              className="ltr-nums w-0 min-w-0 flex-1 bg-transparent text-2xl font-bold text-brand-navy outline-none placeholder:text-neutral-400 disabled:cursor-not-allowed"
            />
            <span className="flex items-center gap-2 text-base font-semibold text-neutral-800">
              <Flag code="SD" size={24} />
              {PAYOUT_CURRENCY}
            </span>
          </div>

          {/* Rate, fee, total */}
          <dl className="mt-6 grid gap-3 text-sm" aria-live="polite">
            <div className="flex items-center justify-between gap-4">
              <dt className="text-neutral-800">{t.rate}</dt>
              <dd className="ltr-nums font-semibold text-brand-navy">
                {rate.status === "loading" ? t.loading : liveRate !== undefined ? formatRate(liveRate) : "—"}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-neutral-800">{t.fee}</dt>
              <dd className="ltr-nums font-semibold text-brand-navy">
                {!canSend(send)
                  ? "—"
                  : feeNow !== null
                    ? formatMoney(feeNow, SEND_CURRENCY)
                    : feeLoading
                      ? t.loading
                      : "—"}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-neutral-200 pt-3 text-base">
              <dt className="font-semibold text-neutral-800">{t.total}</dt>
              <dd className="ltr-nums font-black text-brand-navy">
                {feeNow !== null && canSend(send) ? formatMoney(totalToPay(send, feeNow), SEND_CURRENCY) : "—"}
              </dd>
            </div>
          </dl>

          {fee.status === "failed" && canSend(send) && !feeLoading && (
            <p className="mt-3 flex items-center justify-between gap-3 text-sm text-neutral-800" role="status">
              <span>{t.feeFailed}</span>
              <button
                type="button"
                onClick={() => setFeeAttempt((n) => n + 1)}
                className="font-semibold text-brand-blue underline underline-offset-2"
              >
                {t.tryAgain}
              </button>
            </p>
          )}

          {unavailable && (
            <div className="mt-4 rounded-2xl bg-warning-100 p-4 text-sm text-neutral-800" role="status">
              <p className="font-semibold text-primary-digital-black">{t.unavailableTitle}</p>
              <p className="mt-1">{rate.status === "none" ? t.noRateBody : t.unavailableBody}</p>
              {rate.status === "error" && (
                <button
                  type="button"
                  onClick={rate.retry}
                  className="mt-2 font-semibold text-brand-blue underline underline-offset-2"
                >
                  {t.tryAgain}
                </button>
              )}
            </div>
          )}

          <a
            href={links.signup}
            className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-full bg-brand-blue px-6 text-base font-semibold text-white shadow-sm transition hover:opacity-95"
          >
            {t.cta}
          </a>
          <p className="mt-3 text-center text-sm text-neutral-800">
            {t.haveAccount}{" "}
            <a href={links.login} className="font-semibold text-brand-blue underline underline-offset-2">
              {t.login}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
