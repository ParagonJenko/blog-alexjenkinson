---
title: 'A Homelab You Can Rebuild From Git'
date: '2026-11-16'
tags: ['homelab', 'proxmox', 'infrastructure-as-code', 'git', 'documentation']
series: 'Homelab'
series_order: 1
draft: false
summary: 'I am building a Proxmox homelab so that the whole thing can be rebuilt from a public git repo, a backup server and a password manager. This is the design, the rules, and what is still untested.'
---

My old home server worked until it did not. The repo behind my new one describes the old layout as corruption-prone and says it grew by accident, with extra mounts bolted onto a shared pool, and it failed three times. Diagnosing a broken system when you cannot remember how it was put together is slow, so this time the system is written down in a form a machine can run, not a form I have to remember.

The result is a public repo, [home-server](https://github.com/ParagonJenko/home-server). Its README calls it the "off-box source of truth" for the homelab. This post is about how it is organised and why. I should say early that the repo is still being proven. More on that below.

## The hardware, generically

Two mini PCs running Proxmox, a Raspberry Pi, a pair of 4TB disks in a USB enclosure, and a 2TB USB hard drive. That runs media, cameras, backups, monitoring and DNS. A dedicated NAS is planned, but it is a plan, not something I have built. I am deliberately not describing the network here. The repo is public and this post does not need to be a map.

## Three invariants

The README opens with three things the whole build is designed around:

1. A single workload filling up is normal and graceful. The shared system filling up is impossible.
2. Power loss pauses the system and never corrupts it.
3. The whole system rebuilds from off-box state alone, secrets included.

Everything else is detail that serves one of those. The third is the subject of this post. The first gets its own post later in the series.

## One command per box

Each machine has a bootstrap script: one for each mini PC and one for the Pi. They run the stages for that box in order and do three things I care about.

They prompt for what they need, such as which disk to use or a value only I know. They remember the answers in a gitignored file in my home directory, so I type each value once. And they show every terminal command and ask for confirmation before running it.

```sh
sudo ./bootstrap-nuc1.sh   # host base, storage, media stack
sudo ./bootstrap-pi.sh     # DNS now, monitoring later
sudo ./bootstrap-nuc2.sh   # host base, cameras, backup server
```

The order matters, and the scripts tell me when to switch machines. Some steps cannot be scripted: installing Proxmox from media, imaging the Pi, a few sign-ins, physical cabling. The scripts stop and say so instead of pretending.

## The runbook and verify.sh

The step-by-step guide is an interactive page in the repo, `docs/runbook.html`. The repo holds the rules, the runnable configs and the living docs. The page walks through them in order.

Where a step has a deterministic check, `configs/verify.sh` runs it and prints PASS or FAIL. It currently covers 15 steps. For example, the check for the storage step confirms the media pool is a mergerfs mount and about the size it should be. Steps I can only judge by eye or by hand, like an alert arriving on my phone, stay manual. The script says so in its header, and also says "untested on hardware", which brings me to the honest part.

## The markers: TODO, ENTER, SAVE

An unfinished script and a script that needs me are different things, and I kept confusing them. So the scripts use three labels:

- `TODO:` is code that is not written. The script will not do the thing.
- `ENTER:` is a value I type in. The code around it works.
- `SAVE:` is a value the step prints that I must copy to my vault, like an API token. Nothing stores it for me.

After I implemented the remaining TODOs, the README says there is no `TODO:` code left, only `ENTER:` and `SAVE:` values.

## No secret, ever

A public repo means a committed password gets scraped quickly. So the rule is blunt: no password, token, webhook or credential goes in the repo. Secrets live in gitignored files on each box and in an off-box vault.

The mechanism is `*.example` templates and a `.gitignore`. The repo tracks 11 `.example` templates, such as an `.env.example` for each stack and a template for the alert webhook. Real `.env` files, keys, certificates and anything matching `*secret*` or `*credential*` are ignored, with a note that a false ignore is safer than a false commit.

The ignore file does not make me safe, though. A rule in the repo (R21) says every secret needs an off-box copy in a password manager so a rebuild restores from there and not from a surviving box. If a secret only exists as a file on a machine that just died, the claim that everything rebuilds from git is false.

## The commit rhythm

By the end of 16 November the repo had 88 commits since it was scaffolded on 8 November, 82 of them on that last day. 15 of those commit subjects contain the word fix. They are small and almost embarrassingly practical:

- A fresh Proxmox or Pi install has no git, so cloning the repo fails. Fixed by checking and installing git first.
- A mergerfs mount option I had typed was not a valid policy, so mounting failed after the disks had already been formatted.
- A container template picked the wrong CPU architecture.
- A script for a secret could overwrite a secret already there.
- Stale step numbers after I re-sequenced the stages.

Every one of those is a bug I found by following my own runbook and having it break. That is the point of writing it as scripts. A bug found at the keyboard becomes a commit, and the next rebuild does not hit it. Every commit in the repo also carries a Claude co-author trailer, because I built it working with Claude Code.

## What is still untested

The README says it plainly: "Untested on hardware (no Proxmox in the authoring environment)", and that the destructive steps keep their interactive confirms. That wording is still there as I write this, but it is partly out of date. My storage notes record two fill tests passing on 16 November, so some of this has now met real disks. I will fix the README. The real test is the one the README names: whether the stack rebuilds from this repo plus the backups on hardware that has never seen it. I have not done that yet.

One more loose end: the README mentions a `secrets-init.sh` script for creating the secret files, and it is not in the repo yet.

## What I would do differently

I would write the verify step at the same moment as the setup step, not afterwards. The steps with a PASS or FAIL are the ones I trust. I would also have written `rules.md` before any scripts. Having to state each rule as a statement, a reason and a way to check it forced me to find out which of my ideas were vague. A later post in this series covers that rules file.
