import { renderSVG } from "uqr";

/** A QR code as an image source, drawn here from our own address (never a third-party short link). */
export const qrImageSrc = (url: string) =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
    renderSVG(url, { ecc: "M", border: 2, pixelSize: 8, blackColor: "#0b1b3f", whiteColor: "#ffffff" })
  )}`;
