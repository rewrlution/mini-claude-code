# mini-claude-code

## What This Is
A tutorial project teaching how to build a simplified version of Claude Code from scratch.
Target audience: senior developers with TypeScript experience.
Goal: learn AI agent architecture AND produce a sellable tutorial product.

## Tech Stack (Decisions Made)
- **Runtime:** Bun (>= 1.3.5)
- **Language:** TypeScript (strict)
- **Terminal UI:** React + Ink
- **AI SDK:** @anthropic-ai/sdk
- **CLI:** Commander.js
- **Validation:** Zod

## Curriculum (4 Weeks)
- **Week 1:** Core agent loop + tool use (read/write/bash)
- **Week 2:** Terminal UI with Ink + permission system + better tools (glob/grep/edit)
- **Week 3:** Context management + token counting + CLAUDE.md injection + session persistence
- **Week 4:** Multi-agent (sub-agents) + hooks system + MCP basics

## Repo Structure (Branch-Based)
- `main` — README + lessons only, no runnable code
- `week1/start`, `week1/solution`
- `week2/start`, `week2/solution`
- `week3/start`, `week3/solution`
- `week4/start`, `week4/solution`

## Content Philosophy
- Write lesson file FIRST, then write code
- Lesson files live in `lessons/` — long-form (2000–5000 words each)
- Blog posts are separate (shorter, opinionated, SEO-driven) — NOT in this repo
- Starter code = minimal scaffolding (no hand-holding, senior audience)
- Solution code = complete working reference implementation

## Conventions
- One lesson per week, named `lessons/0N-topic.md`
- Each lesson covers: concept explanation, what to build, step-by-step, gotchas, exercises
- Code is idiomatic Bun/TypeScript — no unnecessary abstractions
- Comments only where logic is non-obvious

## Working With Claude
- Read PROGRESS.md at the start of each session to resume context
- Update PROGRESS.md at the end of each session
- Lessons are the primary deliverable — get those right before polishing code
