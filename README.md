# Portfolio

Personal site for a full-stack engineer: a two-column page (sticky sidebar, scrolling
content) plus one page per case study. Static output, no client framework.

- **Astro 7**, static build, plain CSS with design tokens (no Tailwind)
- Case studies are Markdown in a content collection, validated by a Zod schema
- Self-hosted latin fonts via Astro's Fonts API (preloaded, metric-matched fallbacks);
  stack logos from `simple-icons` at build time
- SEO: canonical/OG/Twitter tags, JSON-LD (Person, WebSite, Article, BreadcrumbList),
  sitemap, generated `robots.txt`, `noindex` 404

## Setup

Requires Node 24 (`.nvmrc`) and Bun.

```sh
bun install
cp .env.example .env   # set SITE_URL to the public URL
bun run dev            # http://localhost:4321
```

`SITE_URL` is required for `bun run build`. The build fails without it, and also fails if
any built page contains `TODO`, `[[FILL` or a `localhost:<port>` URL.

## Commands

| Command                | Does                                   |
| :--------------------- | :------------------------------------- |
| `bun run dev`          | Dev server                             |
| `bun run build`        | Production build to `dist/`            |
| `bun run preview`      | Serve `dist/` locally                  |
| `bun run lint`         | ESLint (TypeScript, Astro, a11y rules) |
| `bun run format:check` | Prettier check (`format:fix` to write) |
| `bun run check`        | `astro check` type-check               |

A pre-commit hook (Husky + lint-staged) lints and formats staged files. CI
(`.github/workflows/ci.yaml`) runs lint, format, type-check and build on every PR and on
pushes to `main`. Set the `SITE_URL` repository variable once the domain is known.

## Content

- Case studies: `src/content/work/*.md`. See `DESIGN.md` → "Adding a case study".
  Unfinished items go in the `notes:` frontmatter list, never in HTML comments.
- Profile, experience, socials and stack: `src/data/site.ts`.
- Copy drafts and open questions: `CONTENT.md`.
- Visual rules: `DESIGN.md`.
