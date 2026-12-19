# Design rules

The point of this file is that you shouldn't have to make visual decisions while
building. Everything is already decided. Colours, type sizes, tracking, spacing, motion
and small fixed sizes live as tokens in `src/styles/tokens.css`; if one isn't there, it
doesn't go in a component. The only raw values allowed in components are 1px hairlines
and one-off layout measurements (a column width, a `ch` cap, a grid minimum, a
breakpoint).

## Structure

Two columns above 1024px, 44/56 split, `1140px` max width. The left column is sticky and
full height: name, role, tagline, section nav, socials, theme toggle. On short screens
(under 800px tall) it tightens its spacing and scrolls internally rather than clipping.
The right column scrolls: About, Experience, Selected work, Stack, Contact.

Below 1024px it collapses to one column and the sidebar scrolls away normally. The
section nav becomes a plain row of links under the tagline, without the trail or the
walking character, so Selected work is one tap away.
Sub pages shrink the header to the name, back link and theme toggle there, so the page's
own title shows near the top; the pointing character is smaller and loses its bubble.

Case studies get their own page at `/work/<slug>/`, driven by markdown in
`src/content/work/`, and end with previous/next links, a link to all work and the same Contact prompt as home. The home page only lists them.
This matters because every work repo is private, so the site itself has to carry the
evidence — there's nothing to link out to.

Breakpoints are 640px (rows gain a meta column), 1024px (two columns) and an 800px
max-height for the sticky sidebar. They're listed at the top of `tokens.css`.

## Type

**Pixelify Sans** for headings and labels, to match the pixel art, and **Nunito** for text.
**JetBrains Mono** is used only for metadata: dates, counts, stack names. Use
`--font-heading`, `--font-body` (inherited, so rarely needed) and `--font-mono`. All are
self-hosted (latin subset) through Astro's Fonts API from the Fontsource packages, with
metric-matched fallbacks, so there's no third-party request and minimal layout shift.
Pixelify Sans and Nunito are preloaded.

Eight sizes exist and that's all. Headings: display, h1, title, label. Text: lead (the
tagline), body, small, meta. Body text is capped at `68ch`. Only uppercase labels are
tracked (`--tracking-label`).

## Text spacing

Spacing works like a Word document: a heading sits close to the text it introduces, and the
gap grows as the content changes. Use the four `--gap-*` tokens between text, not raw
spacing steps: `tight` (heading to its text, 4px), `item` (list items, 8px), `block`
(paragraphs, lists, dates, 16px) and `group` (text to a different kind of content such as
the stack, 24px).

## Colour

Light and dark are both first-class, toggled in the sidebar and persisted to
`localStorage`. Until a visitor chooses, the site follows the OS setting, including live
changes. An inline script in `<head>` sets the theme before first paint, so there's no
flash.

Per theme there are these tokens: `--bg`, `--bg-subtle`, `--line`, `--text`,
`--text-muted`, `--accent`, `--selection`, plus `--sprite-outline` for the
paper beside the name and the "COPIED" bubble (the paper's other colours are the same in both themes). The accent is a warm rust — `#9C3D17` on light, `#EF8A5F` on
dark — and it appears only on interactive elements: link hover, focus rings, the hovered
work title.

Brand colours on technology logos are the other exception. Those come from Simple Icons
and are per-logo, not part of the palette. In Experience and Selected work they show on
hover only; hovering a work row colours all of its logos, because the whole row is one link.
The names never take the brand colour, which is often too faint to read: they go to `--text`.

**Key figures have their own colour**, `--number`, a teal: `#0B6B6B` on light, `#5FD0C5` on
dark. It marks counts in Experience and in a project's headline figure ("42%", "735 of 794
commits"), set in Pixelify Sans so they also differ by shape. It never marks anything
clickable; that stays with the accent. Years don't get it.

## Links and targets

Links inside running text are underlined (muted underline, accent on hover), so they
never rely on colour alone. Every link and button has at least a 24px hit area, 44px on
touch screens (`--target-min`).

## Tooltips

Only technology items have one: a single line saying what the thing is, above the item (or
below when there's no room). It's flat, `--bg-subtle` with a hairline border. It appears on
hover, or on tap on touch screens, and screen readers get the same text from the item.
It stays while the pointer is over it, and Escape hides it.

To hint that they exist, a yellow wavy line (`--hint`) draws itself under "TypeScript" in
Experience the first time it scrolls into view (350ms), then stays. It's the only use of
that colour.

## Motion

Transitions are 225ms (`--duration`), colour and size only, plus the technology tooltip's
fade. These animations are deliberate exceptions:

- **A ragged paper slams down beside the name**, tilted 20° counterclockwise, on home: 380ms, a quarter second after load.
  Then an arrow is shot into it (130ms) and quivers. It plays once; hovering or tapping the paper
  plucks the arrow, which quivers again (500ms). Sub pages don't have it.
- **The Stack section logos pulse** from muted to brand colour, all together, when the
  section scrolls into view (1200ms, no stagger). Hovering mid-pulse cancels the animation
  and holds the brand colour. The names stay muted.
- **The character next to About waves**: four pixel-art frames, `--character-step` (500ms) a wave,
  `--character-intro-cycles` times on load, then it rests. Hovering makes it wave again. Its outfit
  follows the theme.
- **The character to the left of the section nav walks a dashed zigzag**
  that swings from one side to the other at each link. When the character reaches a link, its label
  turns to the accent colour. It steps in place while the page scrolls
  (`--character-step` a cycle), and walks to the next link (`--character-move`) when a new section
  becomes current.
  It turns 45° to face along the path, and scrolling up shows it from behind. When scrolling stops, it
  stands still, facing the visitor.
- **The character beside "Back to all work" points at the link** on sub pages, with a
  "BACK" bubble above: `--character-step` a cycle, `--character-intro-cycles` times on load, then it
  rests. Hovering or focusing the link starts it again.
- **The Yanabea courier carries a carton** across the meta column, under the Yanabea row's
  number in Selected work. Scroll position sets his place and his steps, left to right on the way down and back on
  the way up. It stands still when scrolling stops.
- **The character beside the Flash role pays**: he raises his phone, the machine scans it and
  "PAID" pops up, looping every 4s. It doesn't depend on scrolling.
- **The scenes beside the Flash role and the other work rows follow the scroll**: 8 frames
  each, from the first as the scene comes into view to the last once it is well up the
  screen. Scrolling up plays them backwards; they hold still when scrolling stops.
- **The shopper beside the United Grocers role pushes a full cart** across the meta column:
  right as the page scrolls down, left as it scrolls up. He stands still when it stops.

- **The background is a pixel sky** that follows the theme, fixed behind every page. Light has
  three clouds drifting across (`--sky-drift`, 180s); dark has stars twinkling in three steps
  (`--sky-twinkle`) a still moon in the top right corner, a shooting star about every 24s
  (`--sky-shoot`), and an alien ship about every 50s (`--sky-ship`) that glides in, hovers beside the moon with
  blinking lights and zips away. It stays faint enough
  (`--cloud`, `--star`, `--star-bright`) that text over it keeps its contrast, and it doesn't
  react to scrolling. With reduced motion the clouds and stars hold still,
  and the shooting star and ship never appear.
- **Each case study plays its own scene** once, large, when it comes into view, standing on the
  header's rule (250ms a frame; the Yanabea courier crosses the column in 5s). It holds the last
  frame; hovering a scene replays it.
- **The character next to Stack flashes his coat**, lined with eight of the stack's logos: 23 frames,
  looping every `--coat-loop` (5.75s, 250ms a frame). It never stops and doesn't depend on scrolling.
  The logos are drawn into the sprite, so redraw it in `character-frames` if one leaves the stack.
- **Key figures count up from zero** (1200ms) the first time they scroll into view, padded with
  zeros like an arcade score ("007"). Their width is reserved, so the text doesn't move.
- **A campfire glares at the character** under Contact, as he warms his hands: 12 frames, looping
  every `--campfire-loop` (3s).
- **A tumbleweed bounces past a cowboy** under a big "404" on the not-found page: 20 frames,
  looping every `--tumbleweed-loop` (3s). It scales in whole pixels to fit the column.
- **The theme toggle's icon steps from sun to moon** and back: four pixel-art frames in 225ms.
- **A "COPIED" bubble pops up** above the copy button beside the email links when the address
  is copied: two steps in 225ms, up for 1.5s, then it fades.
- **Links and buttons go down 1px while pressed**, with no easing. Links inline in text don't move.

Everything is disabled under `prefers-reduced-motion: reduce`.

## Do not

- No cards or drop shadows. No gradients.
- No border radius above 4px.
- No second accent colour for interactive elements. `--number` is for key figures only.
- No icon grids. Logos sit inline beside their names, in `TagList` and in the Stack rows.
- No animation on page load other than the background sky, the paper beside the name and the
  waving and pointing characters, and the case study and 404 scenes, no scroll reveal of text, no parallax.
- No third-party fonts, analytics, or embeds without deciding it's worth the request.

## Adding a case study

Drop a markdown file in `src/content/work/`. Frontmatter is validated by
`src/content.config.ts` — `title`, `summary` (max 160 characters; it's also the meta
description), `period`, `order` (integer), `stack` (at least one), optional `figure`,
optional `draft`, optional `notes`. Quote year values so YAML doesn't parse them as
numbers. `order` controls position in the list; `draft: true` hides it from both the list
and the build.

Put unfinished to-dos in `notes:`, never in HTML comments: Markdown copies comments into
the page, and the build fails if a page contains `TODO`.

## Adding a stack item

The Stack section is three label rows (Frontend, Backend, Tooling) on the same columns as
Experience. Keep it to about 16 items, each backed by Experience or a case study. Anything
smaller belongs in `otherTech`.

Add an entry to `stack` in `src/data/site.ts` with a one-line `description` (required; plain
words, no full stop) and the export name from `simple-icons` (for example `siRedis`). The name is type-checked, so a typo fails `bun run check`. Omit
`icon` and it renders a bordered initial instead, which is what `gqlgen` does
since it has no Simple Icons entry.

If a brand's official colour is black, near-black, or too pale to read, set a `light` or
`dark` override on that entry. That's why React, React Native, Next.js,
Go, Temporal, Vitest, Sentry and Bun carry overrides.

Experience and case study `stack` names find their logo by name, ignoring a trailing
version ("React 19" uses "React"). For a technology that isn't in the Stack section, add it
to `otherTech` in the same file.
