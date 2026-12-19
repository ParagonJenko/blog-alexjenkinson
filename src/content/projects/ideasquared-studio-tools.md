---
title: ideaSquared studio tools
description: A platform team written in code. Deploys, logging, log reading, machine setup and social posting for every venture
date: 2026-11-28
tech:
  - TypeScript
  - GitHub Actions
  - Cloudflare Workers
  - MCP
repository: https://github.com/ideaSquared/shipper
blog_posts: []
live: https://ideasquared.co.uk/tools/
status: Active
---

# ideaSquared studio tools

A one-person studio has no platform team, so I wrote one down in code. The safety rules live inside the tools, not in a document someone has to remember.

## The tools

- **[shipper](https://github.com/ideaSquared/shipper).** One way to deploy every product. Each repo describes its deploy in a short `ship.yaml`. It will not deploy a commit whose checks failed, runs a health check after every deploy, and rolls back if it fails.
- **[@ideasquared/log](https://github.com/ideaSquared/agent-idea/tree/main/packages/log).** How every server writes a log line, with no personal data.
- **[Agent Idea](https://github.com/ideaSquared/agent-idea).** Reads logs back, sanitised, for people and for Claude. Emails, tokens, IP addresses and card numbers are scrubbed. `idea mcp` lets Claude Code read the same sanitised logs.
- **[eng](https://github.com/ideaSquared/eng).** Sets up a developer machine with one command: installs what it needs, clones every repo, and installs the other tools.
- **Social Publisher.** Plans every brand's social posts on one calendar. Added in December 2026.

The first four were built in November 2026 and are public on GitHub.

## Writing about them

- [One way to deploy: building shipper](https://ideasquared.co.uk/blog/building-shipper/)
- [One command to set up a machine: building eng](https://ideasquared.co.uk/blog/building-eng/)
- [Logs you can hand to an AI: building Agent Idea](https://ideasquared.co.uk/blog/building-agent-idea/)
