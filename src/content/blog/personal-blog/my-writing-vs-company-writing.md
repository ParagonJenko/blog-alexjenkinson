---
title: 'Listing Work Posts Without Copying Them'
date: '2026-12-19'
tags: ['blog', 'writing', 'javascript', 'netlify', 'side projects']
series: 'Personal Blog'
series_order: 3
draft: true
summary: 'I write for my own site and for ideaSquared. I wanted both in one list without copying company posts onto my site. This is how I decided what goes where, and the build script that reads a site with no feed.'
---

> TODO (Alex): the technical half is accurate to the code. Check the reasoning in the first half. Remove these notes before setting `draft: false`.

I write in two places. This site is mine. The [ideaSquared blog](https://ideasquared.co.uk/blog/) is the company's. For a while my site held copies of some ideaSquared posts, about Adopt Don't Shop and the ideaSquared Bot. In November 2026 I moved them off.

## Deciding what belongs where

The rule I settled on is simple. If a post is about something the company owns, it lives on the company's site. If it is about my own stuff, it lives here.

> TODO (Alex): is that the rule? Why did it matter to you? For example: one canonical copy for search engines, the company owning its own content, or keeping your site personal.

The projects themselves stayed here as case studies. I built them, and they say something about what I can do. The long write-ups moved, because they belong to the product.

## The problem with moving them

Moving them created a new problem. My Writing page now showed only half of what I write. Anyone reading it would not know the ideaSquared posts existed.

Copying them back was not an option. That puts me back where I started, with two copies of every post to keep in sync.

## Link out, store only the metadata

The fix is a script that runs before every build. It finds posts I wrote on ideaSquared and saves only the metadata: title, summary, date, URL. The Writing page lists them with an "On ideaSquared" label, and clicking one takes you to ideaSquared. The post itself is never stored here.

Netlify runs it as part of `npm run build`, so the list is updated every time the site is deployed.

## A site with no feed

My first version read a JSON Feed. Then I found ideaSquared does not publish one. So the script has a fallback:

1. Try the JSON Feed. If it exists, use it.
2. If not, read `sitemap.xml` and keep every URL that looks like `/blog/<slug>/`.
3. Open each page and read its `<meta name="author">`, `og:title`, `og:description`, `og:url` and the first `<time datetime>`.
4. Keep only the pages where the author is me.

Reading HTML with regular expressions is fragile, and I know it. Here it is fine. I only need a few meta tags, from a site I can see, and if they change the fallback below catches it.

## Builds never break because someone else's site is down

The most important rule in the script is in its header comment:

```js
// If the fetch fails, the previously saved file is kept, so a build never
// breaks because another site is down.
```

The last good list is committed to the repo as `src/data/external-posts.json`. If ideaSquared is down, slow or changes its HTML, the build uses the saved list and carries on. Each request also has a ten-second timeout, so a hanging server cannot hold up a deploy.

This is the same idea as the homelab rule that [monitoring informs and never protects](/writing/monitoring-that-informs). A side feature should never be able to take the main thing down.

## What I would change

> TODO (Alex): anything? For example, asking ideaSquared to publish a feed so the fallback is not needed.
