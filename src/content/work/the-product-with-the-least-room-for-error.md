---
title: The product with the least room for error
summary: The checkout customers pay through. I created the repository and have written the large majority of it since.
period: 2024 — Present
order: 2
figure: 735 of 794 commits
stack: ["React", "TypeScript", "Vite", "TanStack Query", "i18next", "Sentry"]
---

## The problem

Flash needed a checkout that worked across several payment methods, for merchants with
different branding, in two languages and two text directions, on phones with unreliable
connections. I created the repository in October 2024 and have written the large majority
of it since.

## What I built

Payment method selection with per-merchant configuration. Checkout forms generated from a
dynamic schema, so onboarding a merchant is a configuration change rather than a deploy.
A status flow that polls through TanStack Query instead of hand-rolled intervals. Full
English and Arabic localisation, error copy included.

## A decision worth explaining

One payment method hands the user off to a banking app in a new tab. Our first
implementation opened that tab after the network round-trip resolved, which put it outside
the browser's user-gesture window — so popup blockers ate it silently. The user tapped
"Pay" and nothing happened.

I restructured the flow to open the tab synchronously on the click and populate it once
the response lands. It's the kind of bug that never shows up in a unit test.

## What I'd point at

The error-handling layer. Localised error pages built from structured error components,
Sentry boundaries around unhandled API failures, a retry plugin scoped specifically to fee
calculation, and analytics events carrying enough context to debug from a dashboard.

Most checkout code treats failure as an afterthought. Here it's most of the design.

<!-- TODO Outcome: transaction volume, merchant count, conversion, uptime. -->
<!-- Anything real. If you have no number, say what shipped and to whom. Never invent one. -->
