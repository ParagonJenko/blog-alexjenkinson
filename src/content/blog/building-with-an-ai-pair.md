---
title: 'Building My Site With an AI Pair'
date: '2026-12-19'
tags: ['ai', 'claude', 'developer life', 'audhd', 'side projects', 'personal']
draft: false
summary: 'Every commit on this site since November 2026 is co-authored by Claude. I work more like an engineering manager than a coder now. This is how that works, how I check the output, and why it suits my brain.'
---

Every commit on this site since 28 November 2026 ends with a line like this:

```
Co-Authored-By: Claude <noreply@anthropic.com>
```

The redesign, the CV update, the writing feed, the nine posts. I worked on all of it with Claude. I want to be open about that, because I think it is more useful to say how I use it than to pretend I do not.

## I am the manager, not the coder

I find myself working more like an engineering manager or project manager than someone who writes code. I bring the vision and the ideas. I work with AI to test whether those ideas hold up, and then to turn them into code.

On this site that meant I decided the site should sell me rather than show off themes, that company posts should live on the company site, and that the homelab work should become a series. Claude did most of the typing. I decided what got built and whether it was right.

## Rules I follow

**I drive.** The AI does not decide what to build. I do.

**I review what it did.** Every change gets read before it goes anywhere.

**A second AI checks the first.** I use a four-eyes check, where a separate AI review looks over the work to catch what the first one missed.

**Every claim needs a source.** The file that holds the facts about me starts with this comment:

```typescript
// Single source of truth for the facts the site says about Alex.
// Everything here comes from the CV (public/CV.pdf) or existing site content.
```

An AI is very good at writing a confident sentence that sounds right. Tying every claim to a source is how I stop that.

## Reviewer fatigue is real

AI produces a lot of output, fast. Reviewing all of it properly is tiring, and a tired reviewer starts skimming. That is when mistakes get through.

So it is a balance. The automated checks take some of the load, which leaves my attention for the parts that need a person.

## Who merges

I wrote about least privilege in [A Small, Mostly Read-Only Proxmox MCP Server](/writing/a-small-read-only-proxmox-mcp-server). I give an assistant the smallest access that does the job.

By default, the AI works on a branch and opens a pull request, and I merge. There are exceptions. If I am sure of a change and there is thorough automated testing behind it, I will let the AI merge. That is an exception, not the rule.

## It gets a lot wrong

AI gets lots of things wrong. That is not a reason not to use it. It is a reason to test. Automated tests, manual tests and regression tests catch what it gets wrong, the same way they catch what people get wrong.

I work in QA. Testing what someone else built is already my job. Doing it for an AI is not much different.

## Why it suits my brain

AI helps me turn my ideas into real things. I have always had more ideas than time or energy to build them. Now the gap between "I want this" and "this exists" is much smaller.

It also lets me ask questions and learn faster than anything before it. I can ask exactly what I want to know, in my own words, as many times as I need. Gone are the days of posting on Stack Overflow and getting a condescending answer, or no answer at all.

## Why say any of this

I could remove the co-author lines. I have chosen not to. If you read this site to decide whether to work with me, you should know how the work was done.
