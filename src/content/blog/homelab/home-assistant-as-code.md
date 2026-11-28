---
title: 'Home Assistant as Code'
date: '2026-11-24'
tags: ['homelab', 'home-assistant', 'automation', 'prometheus', 'mcp', 'cloudflare']
series: 'Homelab'
series_order: 7
draft: false
summary: 'Home Assistant kept its brain inside the VM, the one part git could not rebuild. This is how I got dashboards and automations into the repo, and the trade-offs of the MCP access I used to do it.'
---

Everything else in my homelab can be rebuilt from the [home-server repo](https://github.com/ParagonJenko/home-server). Every container and VM is defined by a script. Home Assistant was the exception. Its automations, helpers and dashboards live in the VM's storage, so a catastrophe would have taken the one thing I could not recreate from files.

The repo's README says it directly: this is the one part of the stack that a disaster could not rebuild from git. This post is about closing that gap, and what I accepted along the way.

## Two restore paths

I kept both. HA's own encrypted backup restores everything in one go, including the database and add-ons. It is fast, and the encryption key lives in my password manager because without it the backup is useless.

The repo is the second path. It is granular and diffable, so it survives even if the backups are lost, and it shows what changed and when. The dashboard JSON can be redeployed. The automations file is a plain export.

To be honest about the state of things: the automations file is not yet wired in as the live source. They still load from HA's UI-managed store, and the backup is the current fast path for a rebuild. The repo file is the committed source of truth, but making it the live include is still to do.

## Deploying through an MCP integration

I author dashboards and automations by deploying them live through a Home Assistant MCP integration, then committing the result. That order matters. I can see it working in the real system, and then the file in git is the thing that worked.

It also meant I could stop pasting entity dumps back and forth. Claude can list entities, read state and push a dashboard directly. Each write needs my approval.

## The Prometheus bridge

The monitoring stack already collects infrastructure metrics. I did not want a second collector inside Home Assistant, so I added a package of REST sensors that query Prometheus directly. HA reads host reachability, latency, how many services are down, and disk free space.

Prometheus stays the single source of truth. Home Assistant just asks it. On top of that sit an infrastructure view on the dashboard and push alerts for an unreachable host and for services down.

This bridge has to be YAML, because HA has no UI flow for a generic JSON REST pull. So it does not go in through the MCP integration. A script copies it into place, runs the configuration check, restores the previous config if the check fails, and then restarts.

One bug is worth recording. A disk query hit duplicate series and returned nothing, which the sensor showed as 0.0 free space. A fake zero looks like a real reading. Now the sensors show "unknown" when there is no data.

## Automations, at a generic level

The automations are small and practical:

- A robot vacuum schedule. It runs at set times and checks the real battery level before an evening run. When I moved it to a different integration I also made the schedule check and repair its own connection.
- A step-count nudge. It started as a simple reminder and then got smarter: it scales to the distance still needed, checks the forecast, and suggests an indoor option when it is wet.
- Energy cost tracking. I first built weekly and monthly cost helpers using `utility_meter`. Then I realised those only accumulate going forward, from the day I create them. The built-in Energy Dashboard reads the long-term statistics the integration backfills, so week, month and history were correct immediately. I deleted the four helpers.

That last one is a good example of committing something and then removing it. Git kept the record of why.

## Remote access, and what it costs

For the MCP endpoint to be reachable from outside, I use an outbound-only Cloudflare tunnel. A small container opens a connection out to Cloudflare, so nothing listens on my home network and I have no port forwards. The tunnel exposes only the MCP endpoint, not Home Assistant's login page.

I want to be clear about the trade-offs, because exposing an endpoint that can control my house is not nothing.

- **The credential is a secret path.** The endpoint is protected by an unguessable path over HTTPS. The path is the password. I tried the proper OAuth mode first and it did not work over this kind of tunnel, because the client registration step cannot reach the right endpoints. So I used the weaker option that works.
- **It can change things.** The connected tools can edit configuration and call services, which is the point, and also the risk.
- **A leaked path is full access** until it is rotated.

How I limited that:

1. The tunnel targets only the MCP port, so the normal HA interface stays private.
2. The tunnel container is unprivileged and outbound-only, with no inbound ports.
3. The secret stays out of git and out of chat. It lives only in HA and in the connector, and regenerating it invalidates old connectors.
4. The tunnel token is set on the machine itself and never committed.
5. Each write needs my approval, and the runbook recommends a dedicated account for the integration rather than my own.

It is not perfect. If I wanted stronger protection I would put an access policy in front of the tunnel, and I would revisit OAuth if it becomes workable.

## What I learned

Do the thing live where you can see it work, then commit it. Be honest in the docs about which parts are live and which are only committed. And when you open a door for convenience, write down exactly how wide it is and how you made it narrower.
