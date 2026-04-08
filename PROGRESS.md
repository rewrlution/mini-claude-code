# Progress Tracker

## Current Status
**Phase:** Project setup & curriculum design
**Week:** Pre-Week 1 (planning done, building not started)

## Completed
- [x] Curriculum designed (4 weeks, concept → advanced progression)
- [x] Repo structure decided (branch-based: `weekN/start` + `weekN/solution`)
- [x] Content philosophy decided (lesson-first, then code)
- [x] Tech stack locked (Bun + TypeScript + Ink + Anthropic SDK)
- [x] Project scaffolded (CLAUDE.md, PROGRESS.md, README.md, lessons/ stubs)

## Next Up
- [ ] Write `lessons/01-agent-loop.md` (full lesson)
- [ ] Scaffold `week1/start` branch with minimal Bun + TypeScript project
- [ ] Build `week1/solution` — working agent loop + 3 tools (read_file, write_file, bash)

## Decisions Log
| Date | Decision | Rationale |
|------|----------|-----------|
| 2026-04-07 | Branch-based structure over packages/ folder | Cleaner student UX — `git checkout week1/start` is natural |
| 2026-04-07 | Lesson-first writing approach | Forces articulating every decision, easier to blog from |
| 2026-04-07 | Bun as runtime | Matches Claude Code source, fast, native TypeScript |
| 2026-04-07 | Week 1 = agent loop + tools (not UI first) | Tools are 80% of the complexity — learn core before decoration |

## Open Questions
- Blog platform? (separate from this repo — Medium / personal site / Substack?)
- Pricing model for tutorial? (one-time purchase / GitHub Sponsors / Gumroad?)
- Video companion? Or text-only course?

## Session Log
- **2026-04-07** — Initial planning session. Curriculum, repo structure, content philosophy all decided.
