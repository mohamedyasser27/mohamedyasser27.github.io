// @ts-check
import { defineConfig } from "astro/config";
import { loadEnv } from "vite";

import sitemap from "@astrojs/sitemap";
import buildGuards from "./src/integrations/build-guards.ts";

// The public URL is not decided yet, so it comes from the environment.
// Dev runs without it; `astro build` fails if it's missing (see build-guards).
const { SITE_URL } = loadEnv(process.env.NODE_ENV ?? "production", process.cwd(), "");

// https://astro.build/config
export default defineConfig({
  site: SITE_URL || undefined,
  // Internal links already end in "/"; make canonical, sitemap and routing agree.
  trailingSlash: "always",
  integrations: [
    sitemap({
      // The 404 page is noindex and must not be advertised.
      filter: (page) => !new URL(page).pathname.startsWith("/404"),
    }),
    buildGuards(),
  ],
});
