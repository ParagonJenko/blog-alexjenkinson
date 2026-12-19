---
title: Property finder
description: A small TypeScript system that scrapes property listings, filters on what matters to me, stores them and sends alerts
date: 2026-04-14
tech:
  - TypeScript
  - SQLite
  - Scraping
blog_posts: [building-a-property-finder]
status: Personal tool
---

# Property finder

I was house-hunting, and the alerts from the big listing sites did not filter on what mattered to me. So I built my own.

It scrapes listings, filters them against my own rules, stores them in SQLite and alerts me when something fits. The post below covers the architecture.
