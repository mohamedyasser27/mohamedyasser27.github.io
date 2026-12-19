---
title: Yanabea, an animated marketing site
summary: A scroll-driven marketing site. Included because it answers the question the rest of this page doesn't.
period: "2025"
order: 6
figure: 161 commits
stack:
  ["Next.js 15", "React 19", "Tailwind 4", "GSAP ScrollTrigger", "next-intl", "Cloudflare Pages"]
notes:
  - "What is Yanabea, who was it for, is it live? There are screenshots in the repo."
  - >-
    Add screenshots. This case study should be mostly images — its whole job is to show
    that I can make something look good, and one screenshot does that faster than any
    paragraph. Keep the writing short.
---

The animation work is the interesting part: scroll-scrubbed timelines on ScrollTrigger,
computing element geometry at runtime and tweening toward live target coordinates,
animated CSS custom properties, and media-query-gated behaviour so the desktop treatment
doesn't fire on mobile. The animation logic lives in hooks rather than tangled into JSX.
