---
title: Working inside someone else's codebase
summary: Backend Go in a large, mature, multi-team monolith I didn't design and can't unilaterally change.
period: 2024 — Present
order: 4
figure: 441 commits among 49 engineers
stack: ["Go", "gqlgen", "PostgreSQL", "Temporal", "Auth0"]
---

The other case studies are ownership stories. This one is the opposite, and it matters
just as much: operating carefully in a large codebase somebody else designed.

## What I've shipped there

Filtering and pagination through the domain and storage layers. Order flows, including
threading shipment tracking through anonymous redirection. Postgres migrations, including
repairing a dirty migration in production. Auth token domains. CORS and middleware. Slack
alerting when the OpenAPI schema sync fails, plus CI that closes superseded schema pull
requests before opening a new one.

## A decision worth explaining

<!--
TODO Pick the single hardest backend problem you solved here and write four sentences.

Good candidates from your history:
  - repairing the dirty InstaPay QR migration in production
  - resolving the DI cycle in createUserChannels for merchant sync
  - anonymous transaction redirection with shipment tracking

This is the paragraph a backend interviewer will ask about. Choose the one you can
defend in depth, not the one that sounds most impressive.
-->

<!-- TODO Outcome. -->
