# mini-claude-code

> Build your own AI coding agent from scratch — a structured, hands-on tutorial for senior TypeScript developers.

## What You'll Build

A working, simplified version of Claude Code: a CLI agent that can read/write files, run shell commands, manage context, and spawn sub-agents — built with Bun, TypeScript, React/Ink, and the Anthropic API.

## Who This Is For

Senior developers who want to deeply understand how AI coding agents work by building one. You should be comfortable with TypeScript. No prior AI/LLM experience required.

## Curriculum

| Week | Topic | What You Build |
|------|-------|----------------|
| 1 | Core Agent Loop + Tool Use | CLI chat + file/bash tools |
| 2 | Terminal UI + Permissions | Ink UI + permission system + edit/glob/grep tools |
| 3 | Context Management | Token counting + compaction + session persistence |
| 4 | Multi-Agent + Hooks | Sub-agents + hook system + MCP basics |

## How to Use This Repo

Each week has a `start` and `solution` branch:

```bash
# Start a week from scratch
git checkout week1/start

# Check the reference solution
git checkout week1/solution
```

Lessons are in the `lessons/` folder — read these first before touching code.

## Lessons

- [Week 1: The Core Agent Loop](lessons/01-agent-loop.md)
- [Week 2: Terminal UI & Permissions](lessons/02-terminal-ui-permissions.md)
- [Week 3: Context Management](lessons/03-context-management.md)
- [Week 4: Multi-Agent & Hooks](lessons/04-multi-agent-hooks.md)

## Prerequisites

- Bun >= 1.3.5
- An [Anthropic API key](https://console.anthropic.com)
- TypeScript familiarity
