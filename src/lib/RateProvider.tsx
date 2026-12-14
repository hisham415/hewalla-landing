import { useEffect, useState, type ReactNode } from "react";
import { fetchCustomerRate } from "./api";
import { RateContext, type RateState } from "./RateContext";

/** Loads today's EUR -> SDG rate once for the whole page (hero card + calculator). */
export function RateProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<RateState>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    fetchCustomerRate(controller.signal)
      .then((rate) =>
        setState(rate === undefined ? { status: "none" } : { status: "ready", rate })
      )
      .catch(() => {
        if (!controller.signal.aborted) setState({ status: "error" });
      });
    return () => controller.abort();
  }, [attempt]);

  const retry = () => {
    setState({ status: "loading" });
    setAttempt((n) => n + 1);
  };

  return <RateContext.Provider value={{ ...state, retry }}>{children}</RateContext.Provider>;
}
