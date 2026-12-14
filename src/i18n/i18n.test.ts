import { describe, expect, it } from "vitest";
import { ar } from "./ar";
import { detectLanguage, directionOf } from "./detect";
import { en } from "./en";

describe("detectLanguage", () => {
  it("the address wins: ?lang= or the web app's ?lng=", () => {
    expect(detectLanguage("?lang=ar", "en", ["en-GB"])).toBe("ar");
    expect(detectLanguage("?lng=ar", null, ["en"])).toBe("ar");
    expect(detectLanguage("?lang=en", "ar", ["ar-SD"])).toBe("en");
  });
  it("then the language chosen here before", () => {
    expect(detectLanguage("", "ar", ["en"])).toBe("ar");
    expect(detectLanguage("", "en", ["ar"])).toBe("en");
  });
  it("then an Arabic browser", () => {
    expect(detectLanguage("", null, ["ar-SD", "en"])).toBe("ar");
    expect(detectLanguage("", null, ["en-GB", "ar"])).toBe("en");
  });
  it("ignores unknown values and falls back to English", () => {
    expect(detectLanguage("?lang=fr", "de", ["fr-FR"])).toBe("en");
    expect(detectLanguage("", null, [])).toBe("en");
  });
  it("Arabic is right-to-left", () => {
    expect(directionOf("ar")).toBe("rtl");
    expect(directionOf("en")).toBe("ltr");
  });
});

// Every key and list in English exists in Arabic too, with the same length.
const shape = (value: unknown): unknown => {
  if (Array.isArray(value)) return value.map(shape);
  if (typeof value === "function") return "fn";
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, shape(v)]));
  }
  return typeof value;
};

describe("copy", () => {
  it("Arabic has every English text", () => {
    expect(shape(ar)).toEqual(shape(en));
  });
  it("no empty texts (except the English translation note)", () => {
    const empty: string[] = [];
    const walk = (value: unknown, path: string) => {
      if (typeof value === "string" && !value.trim()) empty.push(path);
      else if (value && typeof value === "object")
        Object.entries(value).forEach(([k, v]) => walk(v, `${path}.${k}`));
    };
    walk(en, "en");
    walk(ar, "ar");
    expect(empty).toEqual(["en.footer.translationNote"]);
  });
  it("the receive methods say only the bank account is available now", () => {
    for (const copy of [en, ar]) {
      expect(copy.receive.methods.filter((m) => m.available)).toHaveLength(1);
      expect(copy.receive.methods[0].available).toBe(true);
    }
  });
});
