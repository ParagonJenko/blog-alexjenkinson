---
title: 'From Card Disputes to Shipping Frontend Code'
date: '2026-12-19'
tags: ['career', 'qa', 'frontend', 'developer life', 'personal']
draft: true
summary: 'I did not join as an engineer. I started in customer service, moved into card disputes and QA, and ended up shipping production frontend code. This is how that happened.'
---

> TODO (Alex): before publishing, check your employer's rules on writing about internal work. Everything below is already on your public CV and this site, but a whole post is a different thing. Remove these notes before setting `draft: false`.

I did not get into engineering work through the front door. I have never had a job with "engineer" in the title. I have still shipped production frontend features used by thousands of people a day.

This is how that happened, and what I would tell anyone trying the same route.

## Where I started

I joined Monzo in April 2022 in customer service. From there I moved into card payment disputes, where I ran the chargeback process with Mastercard and became an escalation point. Then I became a Quality Assessor, reviewing processes end to end for regulatory compliance.

> TODO (Alex): what was it like? What did disputes teach you that you still use?

None of that is engineering. All of it turned out to matter.

## Getting into the code

> TODO (Alex): this is the part readers will want most. How did you make your first change to the internal tools? Did someone invite you, did you ask, did you just open a pull request? What made it possible?

Since then I have shipped:

- An image flip feature used by thousands of people a day
- Waveform graphs for navigating calls
- Improvements to customer notes, including a soft block on empty notes that reduced QA fails
- Scroll-to-view for search
- More than 20 merged changes in a frontend theme migration, with the Web Tech Lead

## Why the ops background helped

The empty-notes soft block is the best example. I knew empty notes caused QA fails because I had marked them as fails. An engineer who had never done QA would not have known that was a problem worth fixing.

> TODO (Alex): check that is the real story. Add another example if you have one.

I think this is the main advantage of coming from operations. I know where the work hurts, because I did the work.

## Now: QA Analyst

Since February 2025 I have been a Quality Assurance Analyst. The job sits between operations and data. I write BigQuery sampling logic, build allocation tools in Apps Script, report in Looker, and I trained 11 analysts to write their own SQL and dbt.

> TODO (Alex): how does the frontend work fit alongside this role?

## What I would tell someone trying the same route

> TODO (Alex): replace or keep. These are guesses at advice that fits your story.

- **Fix the thing that annoys you.** Your first change does not need to be big. It needs to be a real problem you understand better than most.
- **Pass code review like everyone else.** Do not ask for special treatment because you are not an engineer. Meet the same bar.
- **Your other job is your advantage.** You know the users because you were one.
