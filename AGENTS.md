# AGENTS.md

Guide for coding agents working on this portfolio. `CLAUDE.md` is a symlink to this file.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

`bun run build` needs `SITE_URL` (see `.env.example`); use `SITE_URL=https://example.com` for local builds.

## Stack

- Astro 7, fully static, **no UI framework** and no islands. Small behaviours (active nav,
  theme toggle, stack pulse) are plain `<script>` blocks in their component.
- Plain CSS. `src/styles/global.css` holds every design token and the shared primitives
  (`.label`, `.meta`, `.muted`, `.prose`, `.inline-link`). Components use scoped `<style>`.
  If a value isn't a token, it doesn't go in a component (see `DESIGN.md`).
- Integrations: `@astrojs/sitemap` and the local `src/integrations/build-guards.ts`.

## Where things live

- `src/layouts/Layout.astro`: document shell and the whole `<head>`. Takes `title`,
  `description`, `path`, `image`, `imageAlt`, `noindex`, `ogType`, `jsonLd`.
- `src/layouts/Page.astro`: Layout + sidebar + `<main>`. Accepts all Layout props plus
  `variant: "home" | "sub"`.
- `src/lib/seo.ts`: `pageMeta`, `pageTitle`, `pageHead`, `absoluteUrl`, `serializeJsonLd`
  and the JSON-LD builders (`homeJsonLd`, `caseStudyJsonLd`, `breadcrumbJsonLd`, …). Pure
  functions; they take the base URL as an argument (`Astro.site`).
- `src/data/site.ts`: profile, socials, section nav, bio, experience, stack.
- `src/content.config.ts` + `src/content/work/*.md`: case studies. `notes:` holds editorial
  to-dos and is never rendered. HTML comments in Markdown **are** rendered into the page,
  and the build guard rejects `TODO` in output, so don't use them for notes.
- `src/pages/`: `index.astro`, `work/[...slug].astro`, `404.astro`, `robots.txt.ts`.
- `src/integrations/build-guards.ts`: fails `astro build` when `SITE_URL` is missing or
  built HTML contains `TODO`, `[[FILL` or `localhost:<port>`.
- `public/og/default.png`: default 1200×630 share image.

## Conventions

- Exactly one `<h1>` per page. The sidebar name is the `<h1>` on home only; sub pages
  render their own title as the `<h1>`.
- Internal links end in `/` (`trailingSlash: "always"`).
- Prettier: 2 spaces, double quotes, width 100. ESLint: JS + typescript-eslint + astro +
  astro jsx-a11y recommended.
- `bun run lint`, `bun run check` and `bun run build` must pass before committing.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles](https://docs.astro.build/en/guides/styling/)
