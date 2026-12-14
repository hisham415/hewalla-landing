/// <reference types="vitest/config" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";

// Where the landing page is served (link previews, canonical address).
// Set VITE_SITE_URL when it moves, e.g. to https://hewalla.com.
const SITE_URL = (process.env.VITE_SITE_URL || "https://landing.hewalla.com").replace(/\/+$/, "");

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [["babel-plugin-react-compiler"]],
      },
    }),
    tailwind(),
    {
      name: "site-url",
      transformIndexHtml: (html) => html.replaceAll("%SITE_URL%", SITE_URL),
    },
  ],
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
  },
});
