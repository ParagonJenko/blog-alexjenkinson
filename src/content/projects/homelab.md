---
title: Homelab
description: A Proxmox homelab designed so the whole thing can be rebuilt from a public git repo, a backup server and a password manager
date: 2026-11-16
tech:
  - Proxmox
  - Home Assistant
  - Prometheus
  - Grafana
  - Python
blog_posts: [a-homelab-you-can-rebuild-from-git, a-small-read-only-proxmox-mcp-server, monitoring-that-informs, cameras-frigate-and-go2rtc, designing-for-a-full-disk, leaving-a-usb-das-for-truenas, home-assistant-as-code]
status: Active
---

# Homelab

My home runs on a Proxmox homelab. The rule is that it can be rebuilt from three things: a public git repo, a backup server and a password manager.

## What is in it

- Proxmox hosts, with guests built by scripts in the repo
- Monitoring with Prometheus, Alertmanager and Grafana, which informs and never protects
- Cameras in Home Assistant through go2rtc, Frigate and MQTT
- Storage designed so one workload filling up is graceful and the shared system filling up is impossible
- Home Assistant dashboards and automations kept as code
- A small, mostly read-only Proxmox MCP server so an AI assistant can look without being able to break things

The full story is in the Homelab series below.
