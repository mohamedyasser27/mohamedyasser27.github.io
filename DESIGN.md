# Design rules

The point of this file is that you shouldn't have to make visual decisions while
building. Everything is already decided. If a value isn't in `src/styles/global.css`,
it doesn't go in a component.

## Structure

Two columns above 1024px, 44/56 split, `1140px` max width. The left column is sticky and
full height: name, role, tagline, section nav, socials, theme toggle. The right column
scrolls: About, Experience, Selected work, Stack. Below 1024px it collapses to one
column and the sidebar scrolls away normally.

Case studies get their own page at `/work/<slug>`, driven by markdown in
`src/content/work/`. The home page only lists them. This matters because every work
repo is private, so the site itself has to carry the evidence — there's nothing to link
out to.

## Type

One typeface for everything: **Inter Variable**. **JetBrains Mono** is used only for
metadata — dates, counts, section labels, stack names. Both are self-hosted through
Fontsource, so there's no third-party request and no layout shift.

Six sizes exist and that's all: display, h1, h2, title, body, meta, label. Body text is
capped at `68ch`.

## Colour

Light and dark are both first-class, toggled in the sidebar and persisted to
`localStorage`. An inline script in `<head>` sets the theme before first paint, so
there's no flash.

Per theme there are exactly six tokens: `--bg`, `--bg-subtle`, `--line`, `--text`,
`--text-muted`, `--accent`. The accent is a warm rust — `#9C3D17` on light, `#EF8A5F` on
dark — and it appears only on interactive elements: link hover, focus rings, active nav.

Brand colours in the Stack section are the one exception. Those come from Simple Icons
and are per-logo, not part of the palette.

## Motion

Originally this file said no animation beyond 150ms colour transitions. That rule is now
amended for exactly one case: **the stack logos pulse from muted to brand colour as they
scroll into view**, staggered 55ms apart, 1200ms each, once per entry. Hovering mid-pulse
cancels the animation and holds the brand colour. Everything is disabled under
`prefers-reduced-motion: reduce`.

The general rule still stands everywhere else: transitions are 150ms, colour only.

## Do not

- No cards, drop shadows, or gradients.
- No border radius above 4px.
- No second accent colour.
- No icon grids anywhere except the Stack section.
- No animation on page load, scroll reveal of text, or parallax.
- No third-party fonts, analytics, or embeds without deciding it's worth the request.

## Adding a case study

Drop a markdown file in `src/content/work/`. Frontmatter is validated by
`src/content.config.ts` — `title`, `summary`, `period`, `order`, `stack`, optional
`figure`, optional `draft`. Quote year values so YAML doesn't parse them as numbers.
`order` controls position in the list; `draft: true` hides it from both the list and the
build.

## Adding a stack item

Add an entry to `stack` in `src/data/site.ts` with the export name from `simple-icons`
(for example `siRedis`). Omit `icon` and it renders a bordered initial instead, which is
what `gqlgen` and `Zustand` do since they have no Simple Icons entry.

If a brand's official colour is black, near-black, or too pale to read, set a `light` or
`dark` override on that entry. That's why Bun, Radix, Temporal, Next.js, OpenTelemetry,
Sentry, Odoo, React, Go, Vitest, and GSAP carry overrides.
