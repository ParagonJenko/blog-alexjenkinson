---
title: 'Monitoring That Informs and Never Protects'
date: '2026-11-18'
tags: ['homelab', 'proxmox', 'monitoring', 'prometheus', 'grafana', 'smart']
series: 'Homelab'
series_order: 3
draft: false
summary: 'How I monitor a Proxmox homelab with Prometheus, Alertmanager and Grafana, the two rules that shaped the alerts, and the exporter bugs that cost me an evening.'
---

A monitoring stack can fail in two quiet ways. It can say nothing while something breaks, or it can shout so often that you stop reading it. I have hit both in the first few days of running this one, and most of the decisions below exist because of that.

The stack runs on a Raspberry Pi, separate from the machines it watches, so a problem on the main hosts does not take the monitoring down with it. The whole setup is defined as files in the [home-server repo](https://github.com/ParagonJenko/home-server).

## What is in the stack

- **Prometheus** scrapes everything and evaluates the alert rules.
- **Alertmanager** sends alerts to a small relay that turns them into chat messages, coloured by severity: red for critical, amber for warning, green for resolved.
- **Grafana** holds the dashboards, all provisioned from JSON files in the repo.
- **node_exporter** runs on every host.
- **blackbox_exporter** probes every service over HTTP and pings the hosts, the gateway and the internet over ICMP.
- **A Proxmox exporter** gives per-guest and per-node CPU, memory and disk.
- **Application exporters** cover the media apps, the backup server, the DNS server, and Frigate.
- **A SMART collector** script writes drive health into a file that node_exporter picks up.

## Two rules the alerts follow

The repo has a file of numbered rules, each with a reason and a way to verify it. Two of them decide how alerts behave.

**R11: alerts inform, they never protect.** The reason is written down: any safety that depends on a human seeing an alert will eventually fail when the alert is missed. So anything that must not happen, like a disk filling and corrupting something, is prevented by a hard mechanism such as a quota or reserved headroom. The check is blunt: if I disabled all alerting, no corruption path should open up. Alerts at 80 percent are a heads-up and nothing more.

This changed how I write alerts. I stopped asking "how do I make sure I notice this?" and started asking "what makes this impossible, and what do I want to hear about on the way there?".

**R24: failing hardware warns before it fails.** A dead drive in a pool with no parity turns "add another disk" into "restore from backup". So SMART health and temperature are scraped for every disk, a predicted failure raises a critical alert, and a scheduled self-test is meant to run and be recorded.

I also split severity along one line. Critical means act now. Warning means note it and act only if it persists. That is why the alert runbook has an "act now?" column. A warning I can glance at, a critical I cannot.

## Unreadable is not failed

My worst false alarm came from the SMART collector. Some drives sit behind USB bridges and need the right device flag before `smartctl` can read them. The first version of my script treated any non-zero exit from `smartctl` as a failed disk. Healthy drives with a few logged errors were being reported as failed, and I got critical "replace the disk" pages for perfectly fine hardware.

The fix was to separate two signals:

| Signal | Alert | Means |
|---|---|---|
| Readable disk reports SMART failure | critical | Act. |
| `smartctl` could not read the disk at all | warning, after 30 minutes | A reader problem, not a verdict on the disk. |

The script now ignores the exit code, parses the JSON instead, and only emits a health series for disks it could actually read. I also raised the temperature alert from 55 to 60 degrees held for 15 minutes, because the NVMe drives run hot under load and it was flapping.

The drive-health runbook opens with this lesson. It then covers which SMART attributes matter, how to run short and long self-tests, how to decide between watching and replacing, and how to replace a drive depending on its role. One example: a rising cable error count points at the cable or enclosure, not the platters. Another: if I get a flood of criticals right after changing monitoring, suspect the reader first.

## One script for all the credentials

The application exporters need credentials: a read-only Proxmox token, a backup server token, API keys for the media apps, and a few logins. Collecting these by hand was slow and I kept missing one. So there is a wizard script that walks through each credential, reads what it can off the machines and offers it as a suggestion, creates or rotates the read-only tokens when I say yes, and writes everything into a gitignored environment file. Passwords are typed hidden. At the end it offers to restart the containers.

Nothing goes into git. Re-running it replaces values in place, so it doubles as the way to rotate a credential.

## Real problems I hit

These are from the commit history, not a cleaned-up version of it.

- **The Proxmox exporter crash-looped.** The image reads only a config file and ignores the environment variables I had set. I made the redeploy script render the config from the environment file. Then it could not read that file, because the file is mode 600 and the image ran as a non-root user. I ran that one container as root instead of loosening the token file. Then a single-file bind mount silently became a directory and compose would not recreate the container, so I mounted the whole directory.
- **One exporter returned 401 on every collection.** The app left its UI open but protected its stats API with a key. Only the open endpoints came through, so the dashboard looked half-alive. Passing the key fixed it.
- **Service probes flapped.** The "services down" count jumped between zero and five. Some services take more than five seconds to answer under load, and probes timed out in batches. I raised the probe timeout to 15 seconds and the scrape timeout to 20. A dead service fails fast, so a longer timeout forgives slow, not down. I also made the phone alert wait 15 minutes instead of five.
- **A dashboard query returned a fake zero.** A disk-free query hit duplicate series and came back empty, which the bridge rendered as 0.0. Those sensors now show "unknown" when there is no data.

## What I would do differently

I would write the severity rule first. I only wrote "critical means act now" down after the false SMART pages. I would also treat "the thing that reads the data" as a suspect before "the thing being measured". Three of the four problems above were the monitoring being wrong, not the hardware.

The other lesson is about blind spots. There are alerts for the SMART collector going stale and for a failing probe, because a monitor that quietly stops is worse than one that complains.
