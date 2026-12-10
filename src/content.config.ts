import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const work = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/work" }),
  schema: z.object({
    title: z.string(),
    // Shown under the title in the list — one line, no marketing.
    summary: z.string(),
    period: z.string(),
    // Controls list order on the home page. Lowest first.
    order: z.number(),
    stack: z.array(z.string()),
    // Optional headline figure, e.g. "735 of 794 commits".
    figure: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { work };
