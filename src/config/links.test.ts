import { describe, expect, it } from "vitest";
import { qrImageSrc } from "../lib/qr";
import { appLinks, appUrl, httpsUrlOrNull, supportWhatsAppUrl } from "./links";

describe("web app links (bouraq-web routes)", () => {
  it("use /login, /signup and the public /legal pages, never /auth/*", () => {
    const links = appLinks("en", "https://app.hewalla.com");
    expect(links).toEqual({
      login: "https://app.hewalla.com/login?lng=en",
      signup: "https://app.hewalla.com/signup?lng=en",
      privacy: "https://app.hewalla.com/legal/privacy?lng=en",
      terms: "https://app.hewalla.com/legal/terms?lng=en",
      licence: "https://app.hewalla.com/legal/licence?lng=en",
    });
  });
  it("carry the chosen language", () => {
    expect(appLinks("ar", "https://app.hewalla.com").signup).toBe(
      "https://app.hewalla.com/signup?lng=ar"
    );
  });
  it("accept a path without a leading slash and a base with a trailing one", () => {
    expect(appUrl("login", undefined, "https://app.example.com")).toBe("https://app.example.com/login");
  });
});

describe("httpsUrlOrNull (store and QR addresses)", () => {
  it("keeps https addresses only", () => {
    expect(httpsUrlOrNull("https://play.google.com/store/apps/details?id=x")).toBe(
      "https://play.google.com/store/apps/details?id=x"
    );
    expect(httpsUrlOrNull("http://example.com")).toBeNull();
    expect(httpsUrlOrNull("javascript:alert(1)")).toBeNull();
    expect(httpsUrlOrNull("#")).toBeNull();
    expect(httpsUrlOrNull("")).toBeNull();
    expect(httpsUrlOrNull(undefined)).toBeNull();
  });
});

describe("support", () => {
  it("WhatsApp link with the greeting, the number the app's Help screen uses", () => {
    expect(supportWhatsAppUrl("مرحبًا")).toBe(
      `https://wa.me/201149071132?text=${encodeURIComponent("مرحبًا")}`
    );
  });
});

describe("QR code", () => {
  it("is an SVG image drawn locally", () => {
    const src = qrImageSrc("https://app.hewalla.com/signup?lng=en");
    expect(src.startsWith("data:image/svg+xml;charset=utf-8,")).toBe(true);
    expect(decodeURIComponent(src.split(",")[1])).toContain("<svg");
    expect(src).not.toContain("view.page");
  });
});
