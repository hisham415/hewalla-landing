import { describe, expect, it } from "vitest";
import {
  canSend,
  customerRate,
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
} from "./quote";

describe("customerRate (only a fixed rate is quoted, like the web app)", () => {
  it("returns a fixed rate", () => {
    expect(customerRate({ exchangeRate: 2345.5, isFixedRate: true })).toBe(2345.5);
    expect(customerRate({ exchangeRate: "600", isFixedRate: true })).toBe(600);
  });
  it("refuses margin-mode placeholders, zero, missing or broken rates", () => {
    expect(customerRate({ exchangeRate: 2000, isFixedRate: false })).toBeUndefined();
    expect(customerRate({ exchangeRate: 2000 })).toBeUndefined();
    expect(customerRate({ exchangeRate: 0, isFixedRate: true })).toBeUndefined();
    expect(customerRate({ exchangeRate: "abc", isFixedRate: true })).toBeUndefined();
    expect(customerRate(null)).toBeUndefined();
  });
});

describe("sanitizeAmountInput", () => {
  it.each([
    ["100", "100"],
    ["1,000.50", "1000.50"],
    ["1.000,50", "1000.50"],
    ["1,000", "1000"],
    ["1.000", "1000"],
    ["12,345,678", "12345678"],
    ["12,5", "12.5"],
    ["12.5", "12.5"],
    ["0.500", "0.50"],
    [",5", "0.5"],
    ["1.", "1."],
    ["1,", "1."],
    ["10.567", "10567"],
    ["10.5678", "10.56"],
    ["٢٥٠", "250"],
    ["١٢٫٥", "12.5"],
    ["۱۰۰", "100"],
    ["EUR 100", "100"],
    ["00012", "12"],
    ["abc", ""],
    ["", ""],
  ])("%s -> %s", (typed, clean) => {
    expect(sanitizeAmountInput(typed)).toBe(clean);
  });
});

describe("quote math", () => {
  it("recipient gets amount x rate, rounded to cents", () => {
    expect(recipientAmount(100, 2345.6789)).toBe(234567.89);
    expect(recipientAmount(0.1, 3)).toBe(0.3);
  });
  it("works back from the recipient amount", () => {
    expect(sendAmountFor(234567.89, 2345.6789)).toBe(100);
  });
  it("the customer pays amount + fee", () => {
    expect(totalToPay(100, 2.99)).toBe(102.99);
    expect(totalToPay(0.1, 0.2)).toBe(0.3);
  });
  it("at least 1 EUR", () => {
    expect(canSend(1)).toBe(true);
    expect(canSend(0.99)).toBe(false);
    expect(showMinimumHint(0.5)).toBe(true);
    expect(showMinimumHint(0)).toBe(false);
    expect(showMinimumHint(5)).toBe(false);
  });
  it("parses cleaned text", () => {
    expect(parseAmount("12.5")).toBe(12.5);
    expect(parseAmount("")).toBe(0);
    expect(parseAmount(".")).toBe(0);
  });
  it("editable text has no grouping or float noise", () => {
    expect(toAmountText(1234.5)).toBe("1234.5");
    expect(toAmountText(0.1 + 0.2)).toBe("0.3");
    expect(toAmountText(0)).toBe("");
  });
});

describe("formatting: Latin digits and en-US grouping in every language", () => {
  it("money", () => {
    expect(formatMoney(1000, "EUR")).toBe("EUR 1,000.00");
    expect(formatMoney(234567.891, "SDG")).toBe("SDG 234,567.89");
    expect(formatMoney(-0.001, "EUR")).toBe("EUR 0.00");
  });
  it("rate, with a left-to-right mark for Arabic text", () => {
    expect(formatRate(2345.67891)).toBe("‎1 EUR = 2,345.6789 SDG");
  });
  it("grouped display of a typed amount", () => {
    expect(formatAmountText("1234567.8")).toBe("1,234,567.8");
    expect(formatAmountText("1000")).toBe("1,000");
    expect(formatAmountText("")).toBe("");
  });
});
