---
title: OS Store, a laptop parts shop
summary: An online store for laptop spare parts and the dashboard that runs it. I'm building both, down to the payment webhook.
period: 2026 — Present
order: 7
figure: Sole author, two repositories
stack:
  [
    "Astro",
    "React 19",
    "TypeScript",
    "Supabase",
    "PostgreSQL",
    "Tailwind v4",
    "TanStack Query",
    "Cloudflare Workers",
  ]
notes:
  - "Outcome: is it open to customers yet? Add order or product counts once there are real ones."
  - "Who is the client? Link the live site when the under-construction flag is off."
  - "Add screenshots of the storefront and the dashboard."
---

## The problem

A shop that sells laptop spare parts needs two things: somewhere customers can find a part and
pay for it, and somewhere staff can manage products and orders. They share the same data but
have very different users, so I'm building them as two apps on one Supabase project.

## What I built

The storefront is Astro with React where the page needs it. Customers search and filter the
catalog, with the filters kept in the URL so a search can be shared. The cart survives a
reload, and guests can check out with cash on delivery or by card through Paymob.

The dashboard is a React app for products, brands, categories, customers and orders. It works
in English and Arabic, including right-to-left layout, and its tables become cards on phones.

Underneath is Postgres with row-level security. Visitors can only read what's on sale, and
only active admins can change it.

## A decision worth explaining

The browser is never trusted with money. Checkout sends product IDs and quantities, and a
server function looks up the prices and works out the total itself.

Card payments follow the same rule. Coming back from Paymob's page doesn't mark an order as
paid. That only happens when Paymob's webhook arrives with a valid signature, and the amount
and currency match the payment on record. Until then, the return page checks for the result
and the cart stays saved.

## What I'd point at

The webhook handler. Payment providers can send the same callback twice, so it only moves a
payment out of "pending" once. If the payment was saved but confirming the order failed, a
repeat callback finishes the job instead of being ignored.
