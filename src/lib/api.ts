// The two public API calls the landing page makes. Both are anonymous on the
// backend (RateController.GetRateByCurrencyPair, BelMoneyTransactionsController
// GetFeeForAmount), the same ones the web app's Home calculator uses.
import { API_BASE_URL } from "../config/links";
import { PAYOUT_CURRENCY, SEND_CURRENCY, customerRate, type PairRate } from "./quote";

const TIMEOUT_MS = 8000;

// Aborts after TIMEOUT_MS or when the caller aborts (no AbortSignal.any /
// AbortSignal.timeout: older Safari has neither).
const getJson = async (url: string, signal?: AbortSignal): Promise<unknown> => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  const onAbort = () => controller.abort();
  if (signal?.aborted) controller.abort();
  signal?.addEventListener("abort", onAbort);
  try {
    const res = await fetch(url, {
      headers: { Accept: "application/json" },
      signal: controller.signal,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener("abort", onAbort);
  }
};

/**
 * Today's fixed EUR -> SDG rate, or undefined when the server has none to
 * quote (404, or a margin-mode placeholder). Throws when the server can't be
 * reached or fails.
 */
export const fetchCustomerRate = async (
  signal?: AbortSignal,
  base = API_BASE_URL
): Promise<number | undefined> => {
  const url = `${base}/api/Rate/pair?fromCurrency=${SEND_CURRENCY}&toCurrency=${PAYOUT_CURRENCY}`;
  try {
    return customerRate((await getJson(url, signal)) as PairRate);
  } catch (error) {
    if (error instanceof Error && error.message === "HTTP 404") return undefined;
    throw error;
  }
};

/** The flat fee in EUR for sending `amount` EUR ({ success, data: { amount, fee } }). */
export const fetchFee = async (
  amount: number,
  signal?: AbortSignal,
  base = API_BASE_URL
): Promise<number> => {
  const body = (await getJson(
    `${base}/api/belmoney/fee?amount=${encodeURIComponent(String(amount))}`,
    signal
  )) as { data?: { fee?: number | string | null } } | null;
  const fee = Number(body?.data?.fee);
  if (!Number.isFinite(fee) || fee <= 0) throw new Error("No fee in the answer");
  return fee;
};
