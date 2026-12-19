# Portfolio content — second pass

Everything below is drafted from your actual git history. Nothing is invented, but
**everything marked `[[FILL]]` is something only you know** — outcomes, scale, team
context. Those are the parts that turn a good portfolio into a hired one.

Edit this until it reads well out loud. Don't open the Astro project until it does.

**Changed in this pass:** positioning moved off payments and onto ownership. Payments is
now the setting, mentioned once as context, not the label. Bio shortened and stripped of
internal repo names. Case studies reordered so the ownership story leads.

---

## The positioning

You are not "a full-stack developer who knows React and Go." That describes ten thousand
people. And you're not a payments engineer either — that's the industry you happen to be
in, and leading with it narrows you to fintech roles you may not want.

Here's what your commit history actually says:

**You start web products and then own them.**

In two years you created five repositories from the root commit, and became the top
contributor on a sixth that predates you by two years. You wrote 93% of one application,
88% of another, and 100% of a third. You also ship Go in a 15,600-commit backend
alongside 48 other engineers.

That's an ownership story, and ownership travels. It's just as compelling to a
developer-tools company or a healthcare platform as it is to a bank. Lead with it, and
let the payments context show up naturally in the case studies where it belongs.

---

## Headline

Pick one. All are true; they differ in who they're aimed at.

1. **I start things and keep them alive.**
   Five products founded from an empty repository. ~2,600 commits. Two years, no gaps.

2. **I build and own web products, front to back.**
   React and TypeScript on the surface, Go and Postgres underneath. Five of them started
   as an empty directory.

3. **Full-stack engineer. I'd rather own one product than touch ten.**

> Recommendation: **#1**, with #2 as the supporting line underneath it. It's the claim
> nobody else can copy, it says nothing about industry, and it avoids the word
> "passionate."

---

## Bio

### One line (GitHub, LinkedIn headline, email signature)

Full-stack engineer at Flash — I start web products and own them. React and TypeScript on
the front, Go and Postgres behind.

### Short (top of the site)

I'm Mohamed, a full-stack engineer at Flash in Egypt. Over the last two years I've
started five of the company's web applications from an empty repository and shipped the
Go services behind them. I like owning things end to end — making the architectural
calls, building it, and still being the person maintaining it a year later.

### Longer (About page)

I'm a full-stack engineer at Flash in Egypt. I started five of the company's web
applications from empty repositories, and I still maintain them.

I work through the whole stack: React and TypeScript on the surface, GraphQL in the
middle, Go and Postgres underneath.

I'm drawn to the start of things, but living with a project for two years is what tells
you which early decisions were real and which were just taste.

[[FILL: one sentence on what you want next — the kind of team or problem you're after.
Recruiters read this line hardest.]]

---

## Resume spine

**Software Engineer — Flash (useflashapp)** · Egypt · September 2024 – Present
[[FILL: remote / hybrid / onsite — Cairo?]]

Flash builds digital payment products for merchants and consumers in Egypt.
[[FILL: one line of company context that impresses — funding, merchant count, scale,
whatever is public. One line only.]]

- Built the web checkout end to end in React and Go. It handles 42% of transaction volume.
- Built the merchant dashboard from zero. 300+ merchants use it daily.
- Shipped configurable checkout forms, so 50+ merchants launch branded flows without a
  frontend release.
- Built merchant and admin APIs in Go and GraphQL, including settlements, payouts and
  refunds.

**Software Engineer — United Grocers** · September 2023 – September 2024

- Shipped a React Native grocery app with cart, address detection and Paymob checkout.
- Built a call-center order dashboard that helps agents enter orders faster, with fewer
  mistakes.

**Education:** [[FILL]]

**Languages:** Arabic (native), English ([[FILL: level]])

---

## Case studies

Reordered so ownership leads and the payments product sits second, where it reads as
scope rather than specialisation. Write four; six is greedy.

---

### 1. A dashboard from an empty directory

_React 19 · TypeScript 5.9 · Vite 7 · Tailwind v4 · shadcn/ui · Ory Kratos · MSW · Vitest_
_March 2026 – present · 142 of 142 commits (sole author)_

**Lead with this one.** It is the purest version of your positioning: handed nothing,
produced a working foundation, made every decision, still maintaining it.

**The problem.** The existing internal dashboard had accumulated enough drag that new
admin and analytics features were slow to build. The team wanted a second-generation
foundation. I was given the empty repository.

**What I built.** Everything, including the decisions. React Router v7 with lazy routes, a
shadcn/ui component layer on Tailwind v4, i18next with runtime-loaded translations and
RTL handling for Arabic, MSW so the frontend develops against a mocked API without a
running backend, Vitest with a provider-wrapping render helper, and GraphQL codegen wired
against both local and remote schemas.

**A decision worth explaining.** Authentication runs through Ory Kratos, and the app never
renders a login form — it redirects to a hosted UI and reads the session back from a
cookie scoped to the parent domain. That's the secure arrangement, but it means local
development on `localhost` can't see the session at all. Rather than weaken the cookie
scope for convenience, I set up locally-trusted HTTPS certificates and a subdomain host
mapping so local development runs under the real cookie domain. Development matches
production instead of approximating it.

**On quality gates.** Lefthook runs lint and format on staged files pre-commit, then
type-check and affected tests pre-push, and reinstalls dependencies on branch checkout. A
solo-authored project has no second reader, so the hooks are the reviewer.

**What I'd point at in a review.** The shared table infrastructure: server-side pagination
and table state extracted into reusable hooks, a skeleton loader that takes column and row
counts so it matches the table it replaces, and cells that size to content instead of
fixed widths. Also the README — I wrote the architecture guide, including a sequence
diagram of the auth flow, so the next engineer doesn't have to reverse-engineer it.

**Outcome.** [[FILL: is it in production? who uses it? what did it replace?]]

---

### 2. A checkout with no room for error

_React · TypeScript · Vite · TanStack Query · i18next · Sentry · October 2024 – present_
_735 of 794 commits (93%)_

**The problem.** Flash needed a checkout that worked across several payment methods, for
merchants with different branding, in two languages and two text directions, on phones
with unreliable connections. I created the repository in October 2024 and have written
the large majority of it since.

**What I built.** Payment method selection with per-merchant configuration. Checkout forms
generated from a dynamic schema, so onboarding a merchant is a configuration change
rather than a deploy. A status flow that polls through TanStack Query instead of
hand-rolled intervals. Full English and Arabic localisation, error copy included.

**A decision worth explaining.** One payment method hands the user off to a banking app in
a new tab. Our first implementation opened that tab after the network round-trip resolved,
which put it outside the browser's user-gesture window — so popup blockers ate it
silently. The user tapped "Pay" and nothing happened. I restructured the flow to open the
tab synchronously on the click and populate it once the response lands. It's the kind of
bug that never shows up in a unit test.

**What I'd point at.** The error-handling layer. Localised error pages built from
structured error components, Sentry boundaries around unhandled API failures, a retry
plugin scoped specifically to fee calculation, and analytics events carrying enough
context to debug from a dashboard. Most checkout code treats failure as an afterthought;
here it's most of the design.

**Outcome.** [[FILL: transaction volume, merchant count, conversion, uptime — anything
real. If you have no number, say what shipped and to whom. Never invent one.]]

---

### 3. Table filters, from Postgres to pixels

_Go · gqlgen · Postgres · React · GraphQL Codegen · nuqs · across three repositories_

**Why this one matters.** Every candidate for a senior role claims to work across the
stack. This is where you show the receipts, so write it even though it sounds like
plumbing.

**The problem.** The operations team needed to filter and sort large tables — by name,
amount, status, date. Each request arrived as a one-off, and each was implemented
slightly differently by whoever picked it up.

**What I built.** Reusable `StringFilter` and `IntFilter` GraphQL input types with
validation, threaded through the whole stack: schema, codegen, resolver, domain layer,
storage query construction, then the generated client hooks and table UI on the other
side. Sorting followed the same shape. On one day in August I shipped sorting for two
resources across the Go backend and two separate frontends — schema, resolvers, storage,
regenerated clients, both UIs.

**Page state in the URL.** Tager, Flash's merchant dashboard, is where the frontend half settled into a pattern. Each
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

**The part I'm actually proud of.** I didn't stop at shipping it. I wrote the pattern up as
executable generators that walk an engineer through the same six steps in the right
order. The convention now spreads without me being in the review.

**Outcome.** [[FILL: how many engineers use these? did turnaround change? Even "three
other engineers have shipped filters with it" is worth stating.]]

---

### 4. Backend Go in someone else's codebase

_Go · gqlgen · Postgres · Temporal · Auth0 · 441 commits among 49 engineers_

**Include this because you're targeting backend-leaning roles.** The first three case
studies are ownership stories; this one proves you also operate carefully in a large,
mature, multi-team codebase you didn't design.

**What I've shipped there.** Filtering and pagination through the domain and storage
layers. Order flows, including threading shipment tracking through anonymous redirection.
Postgres migrations, including repairing a dirty migration in production. Auth token
domains. CORS and middleware. Slack alerting when the OpenAPI schema sync fails, plus CI
that closes superseded schema PRs before opening a new one.

**A decision worth explaining.** [[FILL: pick the single hardest backend problem you
solved here and write four sentences on it. The dirty migration repair, the DI cycle you
resolved in the merchant sync, or the anonymous transaction redirection are all good
candidates. This is the paragraph a backend interviewer will ask about — choose the one
you can defend in depth, not the one that sounds most impressive.]]

**Outcome.** [[FILL]]

---

### 5. The API docs editor nobody asked for

_Bun · React · Octokit · Docker · Docusaurus_

**An API documentation editor.** Our API docs live as YAML inside a backend repository,
which meant editing them required a checkout, a branch, and a pull request — so they
drifted. I built an editor: it pulls the current YAML from the backend repo as the source
of truth, gives you a multi-file editing UI with a diff view, and publishes changes as a
GitHub pull request through Octokit. Dockerized so anyone can run it. Sole author.

**And the docs site it feeds**, built on Docusaurus, including ejected theme components to
restructure the request and response panels.

**Why this is on the site.** Both were unprompted. The gap between an engineer who
completes tickets and one who notices the documentation is drifting and builds the thing
that stops it is most of the distance between mid and senior.

**Outcome.** [[FILL: is anyone using the editor? did docs actually get updated more? If
it's shelved, say so — "built it, the team never adopted it, here's what I'd do
differently" is a strong senior answer, not a weak one.]]

---

### 6. Yanabea, an animated marketing site — proof I can do visual work

_Next.js 15 · React 19 · Tailwind 4 · GSAP ScrollTrigger · next-intl · Cloudflare Pages_
_161 commits_

Keep this one **short**, with images, near the bottom. Its whole job is to answer the
unspoken question "can this person make something look good," and one screenshot answers
it faster than any paragraph.

The animation work is genuinely non-trivial: scroll-scrubbed timelines on ScrollTrigger,
computing element geometry at runtime and tweening toward live target coordinates,
animated CSS custom properties, and media-query-gated behaviour so the desktop treatment
doesn't fire on mobile. The animation logic lives in hooks rather than tangled into JSX.

[[FILL: what is Yanabea, who was it for, is it live? There are screenshots in the repo —
use them.]]

---

## Skills

Group them, and be honest about depth. A senior reader trusts a short honest list far more
than a wall of logos.

**Daily.** TypeScript, React, Go, PostgreSQL, GraphQL, Tailwind, Vite, TanStack Query,
Git.

**Regularly.** Node/Bun, gqlgen, Docker, GitHub Actions, Vitest, Testing Library, MSW,
Zod, Zustand, i18next, shadcn/ui, Radix, Sentry, Ory Kratos, Auth0.

**Worked with.** Python, Odoo, Temporal, Redis, OpenTelemetry, Next.js, Astro, GSAP,
Flutter, Kubernetes/Helm, Cloudflare Pages.

Leave out anything you'd be uncomfortable being interviewed on. The list above already
reflects that filter based on commit volume — [[FILL: cut anything you disagree with]].

---

## Things to decide before building

1. **Job title.** I inferred "Full-Stack Engineer." Use your real one.
2. **Prior experience.** Your visible history begins September 2024. If you worked before
   that, it belongs on the page; a two-year career reads very differently from a longer
   one with two years at your current company.
3. **How much to name.** I've kept internal product names out of the bio and headline, and
   used them sparingly in case studies. Decide whether you're comfortable naming them at
   all, and check what you're permitted to show. Commit counts and architecture
   descriptions are almost certainly fine; screenshots of real merchant data are not.
4. **Screenshots.** Every work repo is private, so this site is the only evidence a
   stranger gets. At least one image per case study, with any real data mocked or blurred.
5. **Contact.** Email, GitHub, LinkedIn. [[FILL]]
6. **The ask.** What role you want, stated plainly on the page.

---

## Numbers, all verified from git

| Claim                          | Figure                                      |
| ------------------------------ | ------------------------------------------- |
| Authored commits, 11 repos     | ~2,589                                      |
| Active months, no gaps         | 24 (Sep 2024 – Aug 2026)                    |
| Repos created from root commit | 5                                           |
| Checkout ownership             | 735 / 794 commits (93%)                     |
| Operations console ownership   | 342 / 388 commits (88%)                     |
| Merchant dashboard ownership   | 142 / 142 commits (100%)                    |
| Blink contribution             | 830 / 1,864 commits, top of 19 contributors |
| Backend monolith contribution  | 441 commits among 49 engineers              |

Use two or three, not all eight. "Five products from the first commit" and the 100%
sole-authorship figure do the most work for the positioning you've chosen.
