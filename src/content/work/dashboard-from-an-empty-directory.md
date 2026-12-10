---
title: A dashboard from an empty directory
summary: Handed an empty repository and asked for a second-generation internal dashboard. Every decision in it is mine.
period: 2026 — Present
order: 1
figure: Sole author, 142 commits
stack: ["React 19", "TypeScript", "Vite", "Tailwind v4", "shadcn/ui", "Ory Kratos", "MSW", "Vitest"]
---

## The problem

The existing internal dashboard had accumulated enough drag that new admin and analytics
features were slow to build. The team wanted a second-generation foundation. I was given
the empty repository.

## What I built

Everything, including the decisions. React Router v7 with lazy routes, a shadcn/ui
component layer on Tailwind v4, i18next with runtime-loaded translations and RTL handling
for Arabic, MSW so the frontend develops against a mocked API without a running backend,
Vitest with a provider-wrapping render helper, and GraphQL codegen wired against both
local and remote schemas.

## A decision worth explaining

Authentication runs through Ory Kratos, and the app never renders a login form — it
redirects to a hosted UI and reads the session back from a cookie scoped to the parent
domain. That's the secure arrangement, but it means local development on `localhost`
can't see the session at all.

Rather than weaken the cookie scope for convenience, I set up locally-trusted HTTPS
certificates and a subdomain host mapping so local development runs under the real cookie
domain. Development matches production instead of approximating it.

## On quality gates

Lefthook runs lint and format on staged files pre-commit, then type-check and affected
tests pre-push, and reinstalls dependencies on branch checkout. A solo-authored project
has no second reader, so the hooks are the reviewer.

## What I'd point at in a review

The shared table infrastructure: server-side pagination and table state extracted into
reusable hooks, a skeleton loader that takes column and row counts so it matches the table
it replaces, and cells that size to content instead of fixed widths.

Also the README. I wrote the architecture guide, including a sequence diagram of the auth
flow, so the next engineer doesn't have to reverse-engineer it.

<!-- TODO Outcome: is it in production? who uses it? what did it replace? -->
<!-- TODO Add a screenshot. Mock or blur any real data. -->
