// @ts-check
import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';

import react from '@astrojs/react';
import buildGuards from './src/integrations/build-guards.ts';

// The public URL is not decided yet, so it comes from the environment.
// Dev runs without it; `astro build` fails if it's missing (see build-guards).
const { SITE_URL } = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), '');

// https://astro.build/config
export default defineConfig({
  site: SITE_URL || undefined,
  integrations: [react(), buildGuards()]
});
