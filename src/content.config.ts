import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const work = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/work" }),
  schema: z.object({
    title: z.string(),
    // Shown under the title in the list — one line, no marketing.
    // Also the page's meta description, so keep it within snippet length.
    summary: z.string().max(160),
    period: z.string(),
    // Controls list order on the home page. Lowest first.
    order: z.number().int(),
    stack: z.array(z.string()).nonempty(),
    // Optional headline figure, e.g. "735 of 794 commits".
    figure: z.string().optional(),
    draft: z.boolean().default(false),
    // Editorial to-dos. Validated, never rendered — keep them here, not in
    // HTML comments, which Markdown passes straight through to the page.
    notes: z.array(z.string()).default([]),
  }),
});

export const collections = { work };
