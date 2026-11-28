---
title: 'Designing for a Full Disk'
date: '2026-11-20'
tags: ['homelab', 'proxmox', 'storage', 'mergerfs', 'lvm', 'reliability']
series: 'Homelab'
series_order: 5
draft: false
summary: 'My homelab rules file says one workload filling up must be graceful and the shared system filling up must be impossible. Here is how that turns into ceilings, a deliberate fill test, and the bugs the testing found.'
---

The previous version of my homelab failed three times, and the repo is blunt about why: a shared pool hit 100% and aborted the ext4 journals inside the container images. Nobody chose that outcome. It was simply what happened at full, because I had never decided what should happen at full. This post is about the rule that came out of that, and the work it forced.

## Rules in three parts

The repo has a file called `rules.md`. Every rule has a number, a statement, a reason it exists, and a way to verify it. The file says a rule is only done when its verify step has actually been performed and recorded. I like this format because it stops me writing rules I cannot check.

The one that matters most here is R5:

> A workload filling is graceful; the system filling is impossible.

Its stated reason is the one above: all three past failures came from a shared pool hitting 100%. Its verify step points at two other things: the fill test (R10) passes on every data filesystem, and rules R6 to R11 all hold. So R5 is not really a rule of its own. It is a summary of six others.

## Graceful for one, impossible for all

The distinction in R5 is deliberate. If one service fills its own space, I want that service to stop or prune, and everything else to carry on. That is normal. What I never want is the shared filesystem reaching 100%, because that is where the corruption happens. R8 says why: it happens at metadata exhaustion near full, so every filesystem keeps reserved headroom that no workload can allocate.

R9 adds that the host operating system must survive anything a workload or disk does. Workloads run on capped volumes, never on the host root filesystem, and anything that can grow without a cap (media, recordings, backups) lives off the host SSD entirely.

## The ceilings

R6 says every workload has an enforced hard ceiling below the real capacity, and R7 says what happens at that ceiling is a chosen behaviour, not the default. The default is writes failing and then the filesystem aborting, which is exactly the catastrophic path. `storage.md` lists each ceiling and what happens at full:

- **Container root filesystems** sit on LVM-thin volumes with fixed sizes, from 16 G to 32 G for most services and 260 G for the camera recorder. A full one goes read-only without taking the host down. The sum of the caps on each SSD has to stay under its size minus about 10% headroom.
- **The media pool** uses mergerfs with `minfreespace=250G`. New files are refused once a disk is that full, qBittorrent pauses, and the Arr apps stop grabbing.
- **Camera recordings** are pruned by retention. The config keeps 48 hours of continuous footage, then 14 days around detected objects, so the oldest footage goes first.
- **Backups** have a retention policy on the backup server: keep 7 daily, 4 weekly and 6 monthly, with a scheduled prune and garbage collection. The scripts note that you need both, and never keep-all.

R8 also wants the LVM-thin metadata volume set to autoextend and monitored, and `stage-a` has a check-and-fix for that.

## Alerts inform, they never protect

R11 is the rule I most want to remember: "Alerts inform; they never protect." The reason is that any safety depending on a human seeing an alert will eventually fail when the alert is missed. The verify step is a thought experiment: disabling all alerting would not enable any corruption path. Alerts fire at 80% full as a heads-up only, and the hard stops are the ceilings above. I find this freeing. I do not have to be a reliable alert-watcher for the system to be safe.

## The fill test

R10 says limits must be proven by a deliberate fill test before sign-off. The reason is that the old setup's behaviour at 100% was discovered in production. So there are two scripts. `configs/mergerfs/filltest.sh` writes blobs until the pool refuses, and `configs/lvm-filltest.sh` creates a throwaway thin volume, fills it, and checks that writes fail while the host root stays writable.

Filling a multi-terabyte pool on slow disks would take more than a day, so the mergerfs script has a `--quick` mode that temporarily raises `minfreespace` through mergerfs' runtime control file, proves the same graceful stop, and restores the floor on exit. Both results are recorded in `storage.md`, both on 16 November:

- The mergerfs pool refused writes at about 70 G with a graceful out-of-space error, stayed mounted, showed no corruption, and the 250 G floor was restored.
- A full 5 G throwaway volume refused writes and the host root stayed writable.

One caveat is written next to the second result. The ceiling sum was about zero because no container volumes existed yet, so it needs re-checking once they do.

## What testing found

The fill test did not find the bugs I expected, but running the storage stage did. After the disks were formatted, `mount -a` failed, because `category.create=epmff` is not a valid mergerfs policy. The commit changes it to `epmfs` and makes the script repair a bad fstab line on re-run. That policy matters beyond the typo: it keeps a path's files on one disk so hardlinks work.

The fill-test script itself had a bug too. It refuses to run on a pool that already holds files, but it was counting my empty folder scaffold as files. One commit changed it to refuse only on real files. Another made the volume script remove its throwaway volume before summing ceilings, so it would not count itself.

## The memory version of the same lesson

Disk is not the only resource. `storage.md` also tracks RAM ceilings, and its notes record a failure. The media container was created with 2 GB for six services. A spike, from a subtitle scan or a headless Chrome, pushed it into swap, and swap thrash made the services time out with 504 errors on 18 November. I raised it to 6 GB with 2 GB of swap and added a `GuestMemoryHigh` alert that fires when any guest is over 90% memory for 15 minutes. By R11 that alert is only a warning. The ceiling is the protection.

## What I learned

Writing "what happens at full" for each workload was more useful than any tool. It turned a vague worry into a table with a number and a behaviour on each row. I would also record the fill-test result in the same commit that changes the limit, so the table never claims something I have not checked. And the repo's README still says the build is untested on hardware, which is only partly true now. I need to fix that.
