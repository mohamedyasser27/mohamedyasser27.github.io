---
title: The API docs editor nobody asked for
summary: An editor that stopped our API documentation from drifting, and the docs site it publishes into.
period: 2025 — 2026
order: 5
figure: Sole author
stack: ["Bun", "React", "Octokit", "Docker", "Docusaurus"]
notes:
  - >-
    Outcome: is anyone using the editor? did docs actually get updated more?
    If it's shelved, say so. "Built it, the team never adopted it, here's what I'd do
    differently" is a strong senior answer, not a weak one.
---

## An API documentation editor

Our API docs live as YAML inside a backend repository, which meant editing them required a
checkout, a branch, and a pull request — so they drifted.

I built an editor. It pulls the current YAML from the backend repo as the source of truth,
gives you a multi-file editing UI with a diff view, and publishes your changes as a GitHub
pull request through Octokit. Dockerized so anyone can run it.

## And the docs site it feeds

Built on Docusaurus, including ejected theme components to restructure the request and
response panels.

## Why this is here

Both were unprompted. The gap between an engineer who completes tickets and one who
notices the documentation is drifting and builds the thing that stops it is most of the
distance between mid and senior.
