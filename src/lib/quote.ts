// The live quote shown on the landing page, worked out exactly like the web
// app's Home calculator (bouraq-web useTransferQuote / transferAmount.ts):
//   - only a fixed EUR -> SDG rate is quoted, never a made-up one;
//   - the recipient gets amount x rate, rounded to cents;
//   - the customer pays the amount plus the flat fee, in EUR;
//   - at least 1 EUR.
// Pure: no React, no network.

export const SEND_CURRENCY = "EUR";
export const PAYOUT_CURRENCY = "SDG";
export const MIN_SEND_AMOUNT = 1;

/** What GET api/Rate/pair returns that matters for a quote (backend RateDto). */
export type PairRate = {
  exchangeRate?: number | string | null;
  isFixedRate?: boolean | null;
};

/**
 * The rate a customer is quoted ("X SDG for 1 EUR"), or undefined when there is
 * none: a legacy margin-mode row stores a placeholder rate that the backend
 * refuses at pre-register, so only a fixed rate counts.
 */
export const customerRate = (
  pairRate: PairRate | null | undefined
): number | undefined => {
  if (!pairRate || pairRate.isFixedRate !== true) return undefined;
  const rate = Number(pairRate.exchangeRate);
  return Number.isFinite(rate) && rate > 0 ? rate : undefined;
};

const ARABIC_INDIC = /[٠-٩]/g; // ٠١٢٣٤٥٦٧٨٩
const EXTENDED_ARABIC_INDIC = /[۰-۹]/g; // ۰۱۲۳۴۵۶۷۸۹

const toAsciiDigits = (text: string) =>
  text
    .replace(ARABIC_INDIC, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(EXTENDED_ARABIC_INDIC, (d) => String(d.charCodeAt(0) - 0x06f0));

/**
 * Cleans what was typed into an amount field: Latin digits, at most one
 * decimal point (".") and two decimals. Group separators are dropped:
 *   "1,000.50" / "1.000,50" -> "1000.50"   (the last separator is the decimal one)
 *   "1,000" / "1.000"       -> "1000"      (one separator + exactly 3 digits = thousands)
 *   "12,5" / "12.5" / "١٢٫٥" -> "12.5"
 */
export const sanitizeAmountInput = (raw: string | null | undefined): string => {
  if (!raw) return "";
  const text = toAsciiDigits(raw).replace(/٫/g, ".").replace(/[^0-9.,]/g, "");
  if (!text) return "";

  const lastDot = text.lastIndexOf(".");
  const lastComma = text.lastIndexOf(",");
  let decimalIndex = -1;
  if (lastDot !== -1 && lastComma !== -1) {
    decimalIndex = Math.max(lastDot, lastComma);
  } else if (lastDot !== -1 || lastComma !== -1) {
    const sep = lastDot !== -1 ? "." : ",";
    const count = text.split(sep).length - 1;
    const after = text.slice(text.lastIndexOf(sep) + 1);
    const before = text.slice(0, text.indexOf(sep));
    // "0.500" is half a euro, "1.000" a thousand.
    const looksLikeThousands = count > 1 || (after.length === 3 && /[1-9]/.test(before));
    if (!looksLikeThousands) decimalIndex = text.lastIndexOf(sep);
  }

  const digitsOnly = (s: string) => s.replace(/[.,]/g, "");
  if (decimalIndex === -1) return digitsOnly(text).replace(/^0+(?=\d)/, "");

  const whole = digitsOnly(text.slice(0, decimalIndex)).replace(/^0+(?=\d)/, "") || "0";
  const decimals = digitsOnly(text.slice(decimalIndex + 1)).slice(0, 2);
  return `${whole}.${decimals}`;
};

/** The number in a cleaned amount ("" or "." count as 0). */
export const parseAmount = (clean: string): number => {
  const n = Number(clean);
  return Number.isFinite(n) ? n : 0;
};

export const roundCents = (n: number) => Math.round(n * 100) / 100;

/** What the recipient gets for `send` EUR at `rate`, rounded to cents. */
export const recipientAmount = (send: number, rate: number) => roundCents(send * rate);

/** EUR to send so the recipient gets `receive` SDG, rounded to cents. */
export const sendAmountFor = (receive: number, rate: number) => roundCents(receive / rate);

/** What the customer pays: amount + flat fee. */
export const totalToPay = (send: number, fee: number) => roundCents(send + fee);

export const canSend = (send: number) => Number.isFinite(send) && send >= MIN_SEND_AMOUNT;

/** Something was typed, but less than the minimum. */
export const showMinimumHint = (send: number) => send > 0 && send < MIN_SEND_AMOUNT;

/** An amount as editable text: no grouping, no trailing zeros ("1234.5"). */
export const toAmountText = (n: number) =>
  Number.isFinite(n) && n > 0 ? String(roundCents(n)) : "";

// Latin digits and en-US grouping in both languages, like the web app.
const MONEY = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
const RATE = new Intl.NumberFormat("en-US", { maximumFractionDigits: 4 });
const LRM = "‎";

/** "EUR 1,000.00" */
export const formatMoney = (amount: number, currency: string) =>
  `${currency} ${MONEY.format(Object.is(roundCents(amount), -0) ? 0 : roundCents(amount))}`;

/** "1 EUR = 2,345.6789 SDG", with a leading left-to-right mark for Arabic text. */
export const formatRate = (rate: number, from = SEND_CURRENCY, to = PAYOUT_CURRENCY) =>
  `${LRM}1 ${from} = ${RATE.format(rate)} ${to}`;

/** Grouped display of an amount being shown, not edited ("1,234.5"). */
export const formatAmountText = (clean: string) => {
  if (!clean) return "";
  const n = Number(clean);
  if (!Number.isFinite(n)) return "";
  const [, decimals = ""] = clean.split(".");
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: Math.min(decimals.length, 2),
    maximumFractionDigits: 2,
  }).format(n);
};
