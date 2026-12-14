import { createContext, useContext } from "react";

/**
 * loading: asking the server · ready: a fixed rate to quote ·
 * none: the server has no rate to quote · error: the server can't be reached.
 */
export type RateState =
  | { status: "loading" }
  | { status: "ready"; rate: number }
  | { status: "none" }
  | { status: "error" };

export type RateValue = RateState & { retry: () => void };

export const RateContext = createContext<RateValue | null>(null);

export const useRate = (): RateValue => {
  const value = useContext(RateContext);
  if (!value) throw new Error("useRate must be used inside RateProvider");
  return value;
};
