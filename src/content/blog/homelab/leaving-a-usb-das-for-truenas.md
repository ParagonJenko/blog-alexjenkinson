---
title: 'Leaving a USB DAS for a DIY TrueNAS Box'
date: '2026-11-21'
tags: ['homelab', 'storage', 'truenas', 'zfs', 'nas', 'planning']
series: 'Homelab'
series_order: 6
draft: false
summary: 'The decision and plan to move my media storage off a USB disk enclosure onto a DIY TrueNAS SCALE NAS. This is a plan, not a finished migration, and the post says what is decided, what is rejected and what is still open.'
---

My media library lives on two 4 TB disks in a USB enclosure, joined into one pool with mergerfs. It works. It is also the part of the homelab I trust least, so I have written down a decision to move it to a proper network-attached NAS running TrueNAS SCALE on ZFS.

To be clear about the state of things: this is a decision and a plan. As of the last commit I can see in the repo, the NAS has not been built, no hardware is recorded in the disk register, and nothing has been migrated. The docs say "planned" and I am going to keep to that.

## Where it stands

The decision is recorded in my storage notes, dated 19 November 2026. A runbook for the build and cutover was committed the same day. Searching the whole repo for TrueNAS finds only those two files. So everything below is intent.

## Why move

The reasons I wrote down:

- SATA reliability. The USB enclosure has been flaky enough that I already changed the mounts so the host still boots if a disk goes missing.
- Real redundancy. The current pool has no parity, so a dead disk loses whatever was on it. I want to survive one or two drive failures.
- Storing more than media. I would like general file storage on the same box.
- Growing over time with bigger disks.
- Decoupling storage from the main mini PC, so rebuilding one does not mean touching the other.

One thing I was careful about: the irreplaceable data is already backed up to a backup server and offsite, regardless of this move. The media itself can be re-fetched. So ZFS integrity checking is a bonus, not the load-bearing reason. The reasons are reliability and redundancy.

## Alternatives and why I rejected them

**unRAID.** My notes give a short reason for choosing TrueNAS over it: real-time parity, snapshots and replication, plus a config that exports to a file. That is all the repo says, so I will not pretend it was a long comparison.

**HexOS.** This one has more written down. HexOS is a paid layer on top of TrueNAS SCALE that gives an easier interface and remote management. My notes describe it as a paid per-server layer and say it carries a cloud-authentication dependency, where even local access goes through its managed flow. They also call it still maturing, and say that reviews from mid-2026 steer technical DIY builders towards vanilla TrueNAS. I have not tested HexOS myself. The rejection rests on those notes, not on my own hands-on use.

My own reasoning is simpler. The rest of the homelab is hand-scripted, so I do not need the hand-holding it sells. Plain TrueNAS is free and I can document it in git. HexOS is TrueNAS underneath, so it stays a fallback if the interface ever appeals.

## Keeping the rebuild-from-repo rule

The principle behind the whole repo is that I can rebuild from catastrophe using what is in it. A NAS appliance threatens that, because appliances tend to become hand-built things nobody can reproduce.

The answer is that TrueNAS can export its configuration to a file. The runbook is careful about it though. The config can contain secrets, so the export is treated like an env file: the encrypted copy goes in the password manager, not the repo. What gets committed is a plain-text description of the pool layout, the datasets, the share and ownership mapping, and the NFS version. Every NAS disk gets recorded by its stable by-id path, because device letters reorder across reboots. So the story becomes disks, an exported config, and a written description, rather than something I clicked together once.

## The migration plan

The one rule at the top of the runbook is that the old enclosure is the rollback. The copy only ever reads from the current pool, and that pool stays mounted and untouched until the migration has been verified for a few days. The old disks are not wiped before then.

The order, in summary:

1. Build the box, install TrueNAS to a boot SSD, never to a pool disk.
2. Create the pool and one dataset holding the whole media tree. It has to be one filesystem, because the download tools rely on hardlinks and atomic moves, which break across filesystems.
3. Export it over NFS, with ownership mapped so unprivileged containers can write.
4. Mount it on the host at a new path, with options that stop a NAS outage from hanging boot.
5. Copy with `rsync -aHAX`. The `-H` keeps hardlinks, which matters a lot. Run it a few times, then stop the services, run a final pass and repoint the container mounts.
6. Verify: hardlinks survived, imports still hardlink rather than copy, permissions work, the pool is healthy and a scrub is scheduled.
7. Move the backup datastore, verify a restore, then retire the old USB drive.
8. Only then decommission the enclosure.

The rollback is short: stop the two containers, point their mounts back at the old path, start them again.

## The HBA

If the board does not have enough SATA ports, the notes call for an LSI-style host bus adapter. It must be flashed to IT mode, not RAID. ZFS wants to see the raw disks and manage them itself. A hardware RAID layer in between hides the disks and defeats the point.

## Mirror or RAIDZ2

This is the decision I cannot undo cheaply. The runbook says to pick one and notes that you cannot convert between them without rebuilding the pool.

- A mirror: two disks make a vdev, you grow by adding pairs of any size, and rebuilds are fast.
- RAIDZ2: a six-disk endgame, more space-efficient, survives two failures.

My notes lean towards starting with a large-disk mirror and growing by pairs, or aiming for six-disk RAIDZ2 later. I have not committed to either in the repo, and I have not priced the build. The notes say to do that before buying.

## What I would flag

I wrote the plan before buying anything, which is the cheap time to find the awkward parts. The ones I found by writing it: the container ownership mapping, keeping everything in one export for hardlinks, and the one-way pool choice. I would rather meet those on paper.

What I am not sure of yet is whether a mirror is enough for me. I will find out when I price the disks, and I will write up what actually happens when I do the migration, including the parts that go wrong.

The plan and runbook are in the public repo: https://github.com/ParagonJenko/home-server
