---
title: Table filters, from Postgres to pixels
summary: Reusable GraphQL filtering and sorting threaded through every layer of the stack, then packaged so other engineers ship the same pattern.
period: "2026"
order: 3
figure: Three repositories, one day
stack: ["Go", "gqlgen", "PostgreSQL", "GraphQL Codegen", "React"]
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

## The part I'm actually proud of

I didn't stop at shipping it. I wrote the pattern up as executable generators that walk an
engineer through the same six steps in the right order. The convention now spreads without
me being in the review.
