---
title: 'Why I Deleted the Part of My Site I Was Proudest Of'
date: '2026-12-19'
tags: ['blog', 'design', 'react', 'side projects', 'personal']
series: 'Personal Blog'
series_order: 2
draft: false
summary: 'In 2025 I said the theme switcher was the part of this site I was most pleased with. In 2026 I deleted it. This is why, what replaced it, and why I do not miss it.'
---

In February 2025 I wrote a post about [building this blog](/writing/building-this-blog). In it I said the theming system was "probably the thing I'm most pleased with". You could switch the whole site between a DOS terminal, a Fallout look and a Tarkov look. Green phosphor text, glowing shadows, a little icon switcher in the nav.

In November 2026 I deleted all of it.

## What the old site was

The old site was a playground. I built it in one day: twelve commits on 16 February 2025, from `Initialize project structure` to a working DOS theme with phosphor screen styling. Each theme was a TypeScript object with colours, fonts, a text shadow and sometimes a background image, passed through Styled Components' `ThemeProvider`.

There was also a fourth theme, briefly. Astrology: lilac and blue, Cinzel headings, a starry background image. It lasted until 22:18 that same night, when I removed it in a commit called `Pretending Astrology theme didn't exist`. The reason was simple. It did not look good.

## Why it had to go

The themes were fun for me. They did not help anyone who landed on the site work out who I am or what I can do.

In 2026 I started properly launching ideaSquared. Once that was happening, I wanted a personal page that was professional too. Somewhere people could find out who I am, what I have done and how to reach me, without having to pick a theme first.

The commit message for the redesign says the new design is "focused on selling Alex". That is blunt, but it is accurate. The site went from a place where I play to a place that explains me: what I bring, case studies, experience, how I work, writing and contact.

## What replaced it

One editorial design, with a light and a dark mode. That is the only switch left.

The redesign commit changed 34 files, added 2,164 lines and removed 2,490. Along the way:

- `ThemeSwitcher.tsx` (80 lines) and `themes.ts` (73 lines) were deleted
- Styled Components and its types were removed from the dependencies
- `/blog`, `/projects` and `/links` became `/writing`, `/work` and `/about`, with redirects so old links still work
- The site got a meta description, Open Graph tags and a `noscript` fallback, which it never had before

The last point matters more than it looks. The old site looked like a terminal but shared like a blank page. Now a link pasted into a chat shows a title and a summary.

## What I said I'd change, and what I actually changed

In the 2025 post I said that if I started again I would probably use Astro instead of React. I did not switch. I kept React and Vite and replaced the design instead.

That was a practical choice. The content system already works. Posts are markdown files with frontmatter, and the site reads them at build time. Moving to Astro would have meant rebuilding that for no visible gain. The part that needed changing was the design, so that is the part I changed.

## Do I miss it?

No. I was proud of it when I built it, and I am glad I built it. But it was built for me, and the site now has a different job.

The old code is not gone either. It is in git history, and the 2025 post still describes it. Nothing I build is ever really thrown away, it is just no longer on the main branch.

- [GitHub](https://github.com/ParagonJenko/blog-alexjenkinson)
