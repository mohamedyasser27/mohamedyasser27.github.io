import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import type { AstroIntegration } from "astro";

/** Text that must never reach a production page. */
const FORBIDDEN = [/\bTODO\b/, /\[\[FILL/, /localhost:\d+/];

async function htmlFiles(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((entry) => {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) return htmlFiles(path);
      return Promise.resolve(entry.name.endsWith(".html") ? [path] : []);
    })
  );
  return nested.flat();
}

/**
 * Fails `astro build` when the site URL is missing or when a built page still
 * contains editorial placeholders. Dev is unaffected.
 */
export default function buildGuards(): AstroIntegration {
  let site: URL | undefined;

  return {
    name: "build-guards",
    hooks: {
      "astro:config:done": ({ config }) => {
        site = config.site ? new URL(config.site) : undefined;
      },
      "astro:build:start": () => {
        if (!site) {
          throw new Error(
            "SITE_URL is not set. Production builds need the public URL for canonical links (see .env.example)."
          );
        }
      },
      "astro:build:done": async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const problems: string[] = [];

        for (const file of await htmlFiles(root)) {
          const html = await readFile(file, "utf8");
          for (const pattern of FORBIDDEN) {
            const match = html.match(pattern);
            if (match) problems.push(`${file.slice(root.length)}: "${match[0]}"`);
          }
        }

        if (problems.length) {
          throw new Error(`Placeholder text found in built pages:\n  ${problems.join("\n  ")}`);
        }
        logger.info("No placeholder text in built pages.");
      },
    },
  };
}
