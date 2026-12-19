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
  theme toggle, stack pulse) are plain `<script>` blocks in their component. Scroll-driven
  character motion uses **GSAP** and **ScrollTrigger** (`src/lib/gsap.ts`).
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
- `src/lib/gsap.ts`: registers ScrollTrigger; `bindCharacterScroll` (shared viewport progress for
  row characters and scenes), `characterMatchMedia`, and step/move constants kept in sync with
  `--character-step` / `--character-move` in `tokens.css`.
- `src/lib/pixel-art.ts`: `toPaths(rows)`, turns a pixel map into SVG paths. Maps live in
  `src/data/paper-sign.ts` and `src/data/pixel-icons.ts` (copy icon, "COPIED" bubble, sun to moon) and
  `src/data/pixel-sky.ts` (background clouds, stars, moon and alien ship).
- `src/components/characters/`: pixel sprites — `WavingCharacter` (About label),
  `WalkingCharacter` (section nav; script marks the active link and moves the walker),
  `PointingCharacter` (sub-page back link), `CourierCharacter` (Yanabea row),
  `ShopperCharacter` (United Grocers row), `SceneCharacter` (Flash role and, via
  `src/data/work-scenes.ts`, work row numbers; beside the Stack label with `besideLabel`), `CampfireCharacter` (Contact),
  `NotFoundCharacter` (404). `SceneCharacter`
  and `CourierCharacter` take `play` on case studies: large, played once in view.
- `src/components/ui/`: shared chrome — `Sidebar`, `ThemeToggle`, `CopyEmail`, `Section`, `KeyNumbers` (colours and counts up figures in a string),
  `Contact`, `PaperSign`, `PixelSky` (the background, in `Page.astro`), `TagList`, `TechItem` (logo + name), `TechTooltip` (one per page,
  in `Page.astro`), `WorkMeta`. `TagList` and `WorkMeta` accept `class` for caller-side spacing.
- `src/pages/_components/`: home-only rows — `ExperienceItem`, `WorkItem`, `StackList`.
- `src/pages/work/_components/`: reserved for case-study-only components (none yet; Astro
  ignores `_components` for routing).
- `src/data/site.ts`: profile, socials, section nav, bio, experience, stack. Stack `icon`
  is typed as a real `simple-icons` export name.
- `src/content.config.ts` + `src/content/work/*.md`: case studies. `notes:` holds editorial
  to-dos and is never rendered. HTML comments in Markdown **are** rendered into the page,
  and the build guard rejects `TODO` in output, so don't use them for notes.
- `src/pages/`: `index.astro`, `work/[slug].astro` (case study + prev/next/all work), `404.astro`, `robots.txt.ts`.
- `src/integrations/build-guards.ts`: fails `astro build` when `SITE_URL` is missing or
  built HTML contains `TODO`, `[[FILL` or `localhost:<port>`.
- `public/og/mohamed-yasser.png`: default 1200×630 share image, the waving character. Rename it when
  it changes (social sites cache by URL) and update `shareImage` in `src/lib/seo.ts`.
- `public/favicon.svg` (switches with the browser's light/dark mode), `favicon.ico` and
  `apple-touch-icon.png`: generated by `draw_favicon.py` in the sibling `character-frames` repo. Don't hand-edit.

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
