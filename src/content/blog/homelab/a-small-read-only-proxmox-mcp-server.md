---
title: 'A Small, Mostly Read-Only Proxmox MCP Server'
date: '2026-11-17'
tags: ['homelab', 'proxmox', 'mcp', 'security', 'python', 'least-privilege']
series: 'Homelab'
series_order: 2
draft: false
summary: 'Why I wrote a 158-line Proxmox MCP server instead of installing a community one, what it deliberately cannot do, and how a scoped token and a read-only flag limit what an AI assistant can touch.'
---

I wanted Claude to be able to look at my Proxmox hosts. Which guests are running, what a container is configured with, whether a snapshot exists. I did not want to hand an unaudited third-party program an API token for the machines that run my house.

So I wrote my own MCP server. It is one Python file, 158 lines when I counted with `wc -l`, and the goal was that I can read all of it before trusting it. This post covers what it exposes, what it refuses to do, and the one thing that bit me straight away.

## Why build a tiny one

Community Proxmox MCP servers exist. The problem is not that they are bad. It is that I have not read them, and the thing I would be giving them is a credential with power over every virtual machine and container I own. An MCP server is code that runs on my machine and holds that credential. The size of its tool list is the size of what a confused or manipulated assistant can do.

A small server flips that. I can see every tool. If a tool is not in the file, the assistant cannot call it. The commit that added it says the same thing: a single-file auditable server instead of trusting an unaudited one with the automation token.

## The tool list

There are ten tools. Eight only read:

- `list_nodes`
- `cluster_resources`
- `list_guests`
- `guest_status`
- `guest_config`
- `node_status`
- `snapshot_list`
- `task_status`

Two change things:

- `guest_power`, which takes start, stop, shutdown or reboot
- `snapshot_create`

I should be honest about the title. The server is not purely read-only. It does guest lifecycle, because being able to ask for a snapshot before I change something is useful. What it has is a read-only switch, covered below.

## What it cannot do

There is no shell. No tool runs a command inside a guest or on the host. There is also no tool to create a guest, and none to delete one. Building guests stays in the scripts in my repo, where I can review them and re-run them. The assistant can look, power things on and off, and take a snapshot. That is the whole surface.

This is a deliberate gap. The Proxmox API can do far more than I expose, and leaving it out is the point.

## Defining a tool

With the MCP SDK a tool is a decorated function. The docstring becomes the description the model sees. This is the generic shape, not a copy of my file:

```python
from mcp.server.mcpserver import MCPServer

mcp = MCPServer("example-server")

@mcp.tool()
def guest_status(node: str, vmid: int, kind: str) -> dict:
    """Current status of one guest. kind: 'lxc' or 'qemu'."""
    if kind not in ("lxc", "qemu"):
        raise ValueError("kind must be 'lxc' or 'qemu'")
    return api_get(f"/nodes/{node}/{kind}/{vmid}/status/current")
```

Input validation sits in the function, and the write tools call a small guard before they do anything. That guard is the read-only flag.

## The read-only flag

An environment variable called `PROXMOX_READONLY` turns the two write tools into refusals. When it is set to true, `guest_power` and `snapshot_create` raise a permission error before they make a request. The default is false, which is worth knowing: the safe setting is opt-in, not automatic. I think of it as a second lock rather than the main one.

## The main lock is the token

The server authenticates with a Proxmox API token, and the token has its own limits. The host setup script I run on each Proxmox box creates a dedicated role and a dedicated user, grants the role at the top of the tree, then creates the token. The privileges are lifecycle, config, disk allocation and audit. It leaves out the host console privilege and the guest console and monitor privileges. In the script's own words, the token builds guests but never reaches inside one.

I want to be precise about this, because it is easy to overstate. The token can allocate and clone guests, so the token alone is broader than the MCP tools. The tool list is the narrower layer on top. Two layers, each limiting the other: the API refuses a shell no matter what the server does, and the server refuses guest creation no matter what the API would allow.

The same script writes the secret into an env file the first time it creates the token, with permissions set to 600. That file is in `.gitignore`, and only an example template with a placeholder is committed. The secret is shown once, and it never goes into the Claude client config. The server reads the env file itself. If the token ever leaks, the fix is to remove it and re-run the setup script, which has a rotate option.

Two other defaults deserve a mention. TLS verification is off by default, because the hosts use self-signed certificates. That is fine on a wired home network and weak anywhere else, and the README says so. Requests also have a 15 second timeout.

## The SDK version churn

This is the bit that bit me straight away. I wrote the server against the v1 `FastMCP` class. The `mcp` package that was installed turned out to be 2.x, which had renamed it to `MCPServer` in a different module, and the import broke.

The git log shows what I did. About twenty minutes after the server was first committed, one commit pinned the dependency below version 2, and about a minute later the next migrated the server to the v2 API and set the requirement to `mcp>=2,<3`. The migration was small: a new import, a new constructor, an explicit stdio transport when running, and one change to the self-test. The self-test had been calling a tool function directly. In v2 that call goes through a wrapper, so it now calls the plain API helper instead.

The lesson for a small server is to pin a major version range from the start. A one-file server is easy to fix, but you do not want to find out about a rename at the moment you are trying to use it.

## What I would do differently

I would make the read-only flag default to true. At the moment writes work unless I opt out, which is the wrong way round for something an assistant drives. I would also add a note in the README about how to check the token's privileges after setup, so the "no shell" claim is something I verify rather than something I trust the script about.

The main thing I took from it is that least privilege works best in layers. A scoped token, a short tool list, and a flag are each weak alone and reasonable together. Being able to read the whole thing in one sitting is what lets me believe it.

The code is in the public repo: https://github.com/ParagonJenko/home-server
