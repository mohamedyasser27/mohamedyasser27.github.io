---
title: Table filters, from Postgres to pixels
summary: Reusable GraphQL filtering and sorting threaded through every layer of the stack, then packaged so other engineers ship the same pattern.
period: "2026"
order: 3
figure: Three repositories, one day
stack: ["Go", "gqlgen", "PostgreSQL", "GraphQL Codegen", "React", "nuqs"]
notes:
  - >-
    Outcome: how many engineers use these? did turnaround change?
    Even "three other engineers have shipped filters with it" is worth stating.
---

Every candidate for a senior role claims to work across the stack. This is where I show
the receipts, so it's here even though it sounds like plumbing.

## The problem

The operations team needed to filter and sort large tables — by name, amount, status,
date. Each request arrived as a one-off, and each was implemented slightly differently by
whoever picked it up.

## What I built

Reusable `StringFilter` and `IntFilter` GraphQL input types with validation, threaded
through the whole stack: schema, codegen, resolver, domain layer, storage query
construction, then the generated client hooks and table UI on the other side. Sorting
followed the same shape.

On one day in August I shipped sorting for two resources across the Go backend and two
separate frontends — schema, resolvers, storage, regenerated clients, both UIs.

## Page state in the URL

Tager, Flash's merchant dashboard, is where the frontend half settled into a pattern. Each
list page has one state module, and the URL is its only source of truth: filters, sorting
and pagination all live in the query string. A merchant can refresh, bookmark, or send a
colleague the link, and the same view comes back.

- **Parsers** validate what's in the URL. A negative page, an oversized page size or an
  unknown sort field never reaches the API.
- **One hook** exposes the state and its setters. Changing a filter or the sort order
  always returns to page one, so nobody lands on an empty page seven.
- **One pure function** maps that state to the GraphQL input. It's the only place the two
  shapes meet, and it has its own unit tests.

One detail took some care: default values fill the React state but never get written to the
address bar, so a first visit had nothing worth sharing. I seed the default view into the
URL when it's empty, and leave any existing parameters alone.

Payment links came first, then settlements and transactions. I carried the same convention
into the finance team's dashboard for settlements, commissions and bank accounts.

## The part I'm actually proud of

I didn't stop at shipping it. I wrote the pattern up as executable generators that walk an
engineer through the same six steps in the right order. The convention now spreads without
me being in the review.
