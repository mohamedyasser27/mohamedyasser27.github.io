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
- Plain CSS. `src/styles/global.css` imports three files: `tokens.css`
  (every design token, plus the breakpoint list), `base.css` (reset, focus, skip link,
  reduced motion) and `primitives.css` (`.label`, `.meta`, `.muted`, `.sr-only`,
  `.inline-link`, `.dash-list`, `.rows`/`.row*` (incl. `.row-aside`), `.prose` incl. Markdown output).
  Components use scoped `<style>`. If a value isn't a token, it doesn't go in a component
  (see `DESIGN.md`).
- Theme: the inline head script sets `data-theme` and adds `.js` to `<html>`; JS-only
  controls are hidden until `.js` is present.
- Integrations: `@astrojs/sitemap` and the local `src/integrations/build-guards.ts`.
- Fonts: Astro Fonts API (`fonts` in `astro.config.mjs`, local provider reading the
  latin woff2 from the `@fontsource-variable/*` packages) defines `--font-heading`,
  `--font-body` and `--font-mono`; `<Font>` in `Layout.astro` emits them and preloads the first two.
- Prefetch is opt-in (`data-astro-prefetch`, hover strategy); the work list uses it.

## Where things live

- `src/layouts/Layout.astro`: document shell and the whole `<head>`. Takes `title`,
  `description`, `path`, `image`, `imageAlt`, `noindex`, `ogType`, `jsonLd`.
- `src/layouts/Page.astro`: Layout + sidebar + `<main>`. Accepts all Layout props plus
  `variant: "home" | "sub"`.
- `src/lib/seo.ts`: `pageMeta`, `pageTitle`, `pageHead`, `absoluteUrl`, `serializeJsonLd`
  and the JSON-LD builders (`homeJsonLd`, `caseStudyJsonLd`, `breadcrumbJsonLd`, …). Pure
  functions; they take the base URL as an argument (`Astro.site`).
- `src/lib/routes.ts`: every internal URL (`routes.home`, `routes.workIndex`,
  `routes.work(id)`). Never hand-write internal paths.
- `src/lib/work.ts`: `getPublishedWork()` (drafts excluded, sorted by `order`) and
  `getAdjacentWork(list, id)`. Use these instead of calling `getCollection("work")`.
- `src/lib/tech.ts`: `getTech(name)`, the description, logo and brand colours for a
  technology.
- `src/lib/scroll-progress.ts`: `trackScrollProgress(element, onChange)`, shared by the
  scroll-driven characters.
- `src/lib/pixel-art.ts`: `toPaths(rows)`, turns a pixel map into SVG paths. Maps live in
  `src/data/paper-sign.ts` and `src/data/pixel-icons.ts` (copy icon, "COPIED" bubble, sun to moon).
- `src/components/`: `Sidebar`, `ThemeToggle`, `CopyEmail` (copy button beside the mailto links), `StackGrid`, `Section` (home section with
  labelled heading), `Contact` (closing prompt on home and case studies), `PaperSign` (the paper and arrow beside the name on
  home, SVG from the pixel maps in `src/data/paper-sign.ts`), `WavingCharacter` (sprite beside the About label),
  `WalkingCharacter` (sprite beside the section nav, driven by the script in `Sidebar`),
  `PointingCharacter` (sprite in the sub-page back link),
  `CourierCharacter` (sprite that crosses the Yanabea row with the scroll),
  `ShopperCharacter` (shopping cart that crosses the United Grocers row with the scroll),
  `SceneCharacter` (scroll-driven scene beside the Flash role and, via
  `src/data/work-scenes.ts`, under the work rows' numbers), `ExperienceItem`, `WorkItem`, `TagList`, `TechItem` (logo + name,
  used by `StackGrid` and `TagList`), `TechTooltip` (one per page, in `Page.astro`),
  `TechDescriptionsToggle` (one per page; shows every tech description as text, for keyboard users), `WorkMeta`. `TagList` and
  `WorkMeta` accept `class` for caller-side spacing.
- `src/data/site.ts`: profile, socials, section nav, bio, experience, stack. Stack `icon`
  is typed as a real `simple-icons` export name.
- `src/content.config.ts` + `src/content/work/*.md`: case studies. `notes:` holds editorial
  to-dos and is never rendered. HTML comments in Markdown **are** rendered into the page,
  and the build guard rejects `TODO` in output, so don't use them for notes.
- `src/pages/`: `index.astro`, `work/[slug].astro` (case study + prev/next/all work), `404.astro`, `robots.txt.ts`.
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
