---
title: 'Building My Own Property Finder'
date: '2026-04-14'
tags: ['side projects', 'typescript', 'scraping', 'sqlite', 'homelab']
draft: false
summary: 'I was house-hunting and the alerts from the big listing sites did not filter on what mattered to me, so I built a small TypeScript system that scrapes, filters, stores and alerts. This post covers the architecture.'
---

I was house-hunting, and the saved-search alerts from the big listing sites were not good enough. They let you filter on price and bedrooms, but the things I cared about (a garden, somewhere to work, a pets policy, the type of property) are mostly buried in free-text descriptions. Checking them by hand meant a lot of scrolling past unsuitable listings. So I built my own tool. This post is about how it is put together, not about what I was searching for.

One note first. Scraping can breach a site's terms of service, so this is a personal tool. It runs privately, at low frequency, and is never shared or sold. If you build something similar, read the terms of the sites involved and keep your request rate low. I describe how I paced mine below.

## The shape of it

It is a TypeScript monorepo using npm workspaces, with four packages:

- `shared`: the database class, types, keyword matching and the scraper interface
- `api`: an Express REST API
- `scraper`: headless Chromium scrapers plus a scheduler
- `frontend`: a React and Vite single-page app

Only `shared` is a dependency of the others, so the types and keyword matching are defined once.


## The shared package

The scraper interface is small:

```ts
interface ScraperSource {
  readonly name: ListingSource;
  readonly listingType: ListingType;
  readonly areaId: string;
  scrape(): Promise<ScrapedListing[]>;
}
```

Every source returns the same `ScrapedListing` shape: a title, description, price in pence, bedrooms, a location, a type, flags for garden and office, a pets policy and so on. Prices are stored as integers in pence, so there is no floating-point money anywhere.

Keyword matching lives here too. Garden, home office, pets policy and property type are each detected from the listing text. Some rules are ordered, because specificity matters. Pets "not allowed" is checked before "allowed". "Semi-detached" is checked before "detached", since the second word is inside the first. There is also an exclusion list for listings I never want, such as retirement housing, student lets and shared houses.

## Scrapers and headless Chromium

Several sources are scraped, each as its own class implementing `ScraperSource`. They use Playwright with headless Chromium, because the pages are rendered by JavaScript and plain HTTP requests do not see the listings. One browser is started per run and each source gets its own context.

I tried to be a considerate client:

- A three-second pause between page navigations
- A cap of five pages per search
- Sources scraped one after another, not in parallel
- A scrape every six hours by default, not constantly
- If a CAPTCHA page appears, the scraper stops paginating and does not try to get around it
- If a source fails three runs in a row, it is switched off for 24 hours
- One site that blocked automated browsers is simply not supported. I did not try to defeat it


## SQLite, migrations and the API

Storage is a single SQLite file using Node's built-in `node:sqlite`, in WAL mode. There is no separate database server to run on the homelab, and for one user it is plenty.

Schema changes are an ordered array of named migrations in the shared package. On startup the database class runs any it has not recorded as applied. Adding a column is one entry:

```ts
{
  name: '008_available_from',
  sql: `ALTER TABLE properties ADD COLUMN available_from TEXT;`,
}
```

Listings are upserted on a unique pair of source and external ID. An upsert refreshes the price and a last-seen timestamp without touching the created date. Anything not seen for 48 hours is marked as removed rather than deleted, so the history stays.

The API is Express with Zod validating query parameters. `GET /api/v1/properties` supports filtering on price, bedrooms, garden, office, pets policy, property type and source, sorting on several fields, and pagination with a page size capped at 100. Invalid input gets a 400 with details.

## Features that earned their place

**Price history with sparklines.** When an upsert sees a changed price, it writes a row to a `price_history` table. The card draws a small SVG sparkline from those rows. A price drop is a signal worth seeing at a glance.

**Notes and hide.** Each property can have a note and can be dismissed. These live in the browser's `localStorage`, not the database. That was a deliberate shortcut, because there is one user and no accounts. The cost is that they do not follow me between devices.

**An available-from field.** Many listings say when they can be moved into, and I care about that date. Each source has its own wording, so a parser turns "available now" or a date in a few formats into either "now" or an ISO date. A migration added the column and the card shows it.

**Tiered matching.** I did not want one definition of "good". The config file defines tiers, each a set of criteria. Each area opts into tiers and gives each one an alert destination. The UI gives the two main tiers their own badges. A listing counts as the second main tier only if it matches that and does not match the first. The same logic runs on the server for the tier filter, so totals stay right.

## The false-positive bug

The most instructive bug was in property type. The rule for "detached" included a bare ` detached` keyword. A terraced house whose description mentioned a "detached garage" was classified as a detached house, and so it matched a tier it should not have.

The fix had two parts. I replaced the broad keyword with explicit structural phrases such as "detached house" and "detached bungalow". And for one source I changed the detection to read the title only, because the title reliably states the property type while descriptions are prose about everything else. I also left a comment in the code telling future me to keep keywords about structure, not prose.

The lesson is that matching on free text is a precision problem. Every broad keyword is a bug waiting for a sentence that triggers it.

## Deployment and alerts

It runs as three Docker Compose services (API, scraper, frontend) in a container on a Proxmox host in the homelab. A named volume holds the SQLite file and the config. The scraper is a long-lived service with `node-cron` inside it, so there is no external cron to maintain. There is also a manual trigger from the API, and the UI has a "Run scrape" button.

After each run, new matches are posted to Discord through webhooks. A `notified_at` column stops the same listing being sent twice. Posts are spaced slightly apart, and a rate-limited post is retried once after a short wait. In development the webhooks are dry-run only, so I cannot spam myself while testing. A separate health-check message summarises the database after each run, which tells me if a scraper has quietly stopped finding anything.

## What I would do differently

I would write the matching tests earlier. The false-positive bug and a few others were found by looking at real results, and each one was a test I could have written from the start.

I would also consider moving notes and hide into the database. `localStorage` was quick, but it ties them to one browser.

The main thing I learned is that the useful part was not the scraping. It was the layer on top: the matching rules, the tiers and the alerts. That is what turned a pile of listings into something that told me when one was worth opening.
