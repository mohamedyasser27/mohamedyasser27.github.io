// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import { loadEnv } from "vite";

import sitemap from "@astrojs/sitemap";
import buildGuards from "./src/integrations/build-guards.ts";

// The public URL is not decided yet, so it comes from the environment.
// Dev runs without it; `astro build` fails if it's missing (see build-guards).
const { SITE_URL } = loadEnv(process.env.NODE_ENV ?? "production", process.cwd(), "");

// Unicode range Fontsource publishes for its latin files (covers Latin-1 accents,
// dashes, quotes and €). Other scripts fall back to the metric-matched system font.
const LATIN =
  "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD";

/**
 * Self-hosted variable font from a Fontsource package (no network at build).
 * Latin only: the site is English, and one file per family keeps the preload to
 * exactly what every page needs.
 * @param {string} pkg
 * @returns {[{ src: [string]; weight: string; style: "normal"; unicodeRange: [string] }]}
 */
const variableFont = (pkg) => [
  {
    src: [`@fontsource-variable/${pkg}/files/${pkg}-latin-wght-normal.woff2`],
    weight: "100 900",
    style: "normal",
    unicodeRange: [LATIN],
  },
];

// https://astro.build/config
export default defineConfig({
  site: SITE_URL || undefined,
  // Internal links already end in "/"; make canonical, sitemap and routing agree.
  trailingSlash: "always",
  // Prefetch only links that opt in with data-astro-prefetch (the work list).
  prefetch: { prefetchAll: false, defaultStrategy: "hover" },
  fonts: [
    {
      provider: fontProviders.local(),
      name: "Inter",
      cssVariable: "--font-sans",
      fallbacks: ["ui-sans-serif", "system-ui", "sans-serif"],
      options: { variants: variableFont("inter") },
    },
    {
      provider: fontProviders.local(),
      name: "JetBrains Mono",
      cssVariable: "--font-mono",
      fallbacks: ["ui-monospace", "SFMono-Regular", "monospace"],
      options: { variants: variableFont("jetbrains-mono") },
    },
  ],
  integrations: [
    sitemap({
      // The 404 page is noindex and must not be advertised.
      filter: (page) => !new URL(page).pathname.startsWith("/404"),
    }),
    buildGuards(),
  ],
});
