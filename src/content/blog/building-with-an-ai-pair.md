---
title: 'Building My Site With an AI Pair'
date: '2026-12-19'
tags: ['ai', 'claude', 'developer life', 'audhd', 'side projects', 'personal']
draft: true
summary: 'Every commit on this site since November 2026 is co-authored by Claude. This is how I work with it, what I check myself, and why it suits the way my brain works.'
---

> TODO (Alex): this post depends on your opinion more than any of the others. The structure and facts are here. Please rewrite the opinion sections in your own words. Remove these notes before setting `draft: false`.

Every commit on this site since 28 November 2026 ends with a line like this:

```
Co-Authored-By: Claude <noreply@anthropic.com>
```

The redesign, the CV update, the writing feed, the nine posts. I worked on all of it with Claude. I want to be open about that, because I think it is more useful to say how I use it than to pretend I do not.

## What I use it for

> TODO (Alex): list what you actually hand over and what you keep. Examples from the commits: the redesign, the build-time feed script, fixing the frontmatter parser, turning homelab notes into posts. Which of these did you lead, and which did Claude draft?

## Rules I give it

Some of the rules are visible in the code. The file that holds the facts about me starts with this comment:

```typescript
// Single source of truth for the facts the site says about Alex.
// Everything here comes from the CV (public/CV.pdf) or existing site content.
```

That comment is a rule as much as a note. The site should not say anything about me that I cannot point to a source for. An AI is very good at writing a confident sentence that sounds right. Keeping every claim tied to a source is how I stop that.

> TODO (Alex): any other rules you follow? For example, how you check posts before they go live, or things you never let it do.

## Least privilege, again

I wrote about this in [A Small, Mostly Read-Only Proxmox MCP Server](/writing/a-small-read-only-proxmox-mcp-server). I give an assistant the smallest access that gets the job done. On this site that means it works on a branch and opens a pull request, and I merge. Nothing reaches the live site without me.

> TODO (Alex): check this matches how you work. The git history shows each change came in through a pull request.

## Why it suits my brain

> TODO (Alex): this is the heart of the post and has to be yours. Some prompts, based on things you have already written:
>
> - You do your best thinking in text. Does working in a chat suit that?
> - Hyperfocus is not voluntary. Does an assistant help you get more done when the focus arrives, or help you start when it does not?
> - You take things literally. Is an assistant that does exactly what you say easier to work with than a person, or harder?
> - What does it get wrong, and how do you catch it?

## What I still do myself

> TODO (Alex): what do you check, rewrite or refuse to hand over? Readers will trust the post more if this section is specific.

## Why say any of this

I could remove the co-author lines. I have chosen not to. If you read this site to decide whether to work with me, you should know how the work was done.
