# Project Memory: .agents/memory/

Load when: starting work in any project, before planning a structural change, and before finishing a change that alters architecture, flows, schema, dependencies or a past decision.

Pair with: nothing required; it applies to every task, UI or not.

Each project keeps a memory folder at `.agents/memory/` in the repo root. It records facts the code alone does not make obvious, so the next agent session starts with context instead of re-deriving it.

## The six files
| File | What it holds |
|---|---|
| `README.md` | Index, quick facts about the project, rules for keeping the folder current |
| `architecture.md` | Stack and versions, folder layout, request pipeline, infrastructure behaviour |
| `data-model.md` | Schema/ORM setup and the models, with notes the code doesn't make obvious |
| `flows.md` | Runtime flows (requests, auth, events, background jobs, sync) |
| `decisions.md` | Decisions with absolute dates, the reason, and what was ruled out (newest first) |
| `open-issues.md` | Known breakage, gaps and TODOs; delete an entry once it's fixed |

A file with nothing to say yet (e.g. `data-model.md` in a static site) still exists, with one line stating that: "No persistent data. Content lives in `src/content/*.mdx`."

## Rules
1. At the start of work in a project, check for `.agents/memory/`. If it doesn't exist, create it before planning: read the code, git history and existing docs, then write all six files with facts, not guesses. Tell the user you created it.
2. Read it before planning. It is the project context for any plan or hand-off to another agent.
3. Update it in the same change whenever what it says stops being true: record new decisions, delete fixed issues, keep `data-model.md` in sync with the schema.
4. Before discarding a plan or scratch notes, move any decision worth keeping into `decisions.md`.
5. Write facts the code alone doesn't make obvious. Don't copy code. Use absolute dates (YYYY-MM-DD).

## What belongs, what doesn't
| Write | Don't write |
|---|---|
| Why Postgres over SQLite (2026-11-02: needs concurrent writers) | List of every table column (read the schema) |
| Auth cookie is set by the edge proxy, not the app | Function signatures |
| `npm run seed` must run before e2e tests | Generic best practices |
| Known: webhook retries can double-charge (#42) | Guesses or plans not yet decided |
| Absolute dates: 2026-12-01 | Relative dates: "last week", "recently" |
| Where a secret is kept: "API key lives in the deploy platform's env settings" | Tokens, keys or passwords. Never write them |

## Update triggers
| Change you made | Update |
|---|---|
| New dependency or version bump | `architecture.md` |
| New route, job, event or auth step | `flows.md` |
| Migration or model change | `data-model.md` |
| Chose between options or reversed an earlier choice | `decisions.md`: new dated entry; never rewrite old ones |
| Found a bug you are not fixing now | `open-issues.md` |
| Fixed a listed issue | Delete it from `open-issues.md` |
| New folder or convention | `architecture.md` + `README.md` quick facts |

## Skeletons
`README.md`
```markdown
# Project memory
## Files
- `architecture.md`: stack, layout, request pipeline
## Quick facts
- Run: `npm run dev` (port 3000)
## Keeping it current
Update in the same change that makes a line untrue; follow the project-memory rules.
```

`architecture.md`
```markdown
# Architecture
## Stack
- Next.js 15.1, React 19, Tailwind 4.0
## Layout
## Request pipeline
## Infrastructure
```

`data-model.md`
```markdown
# Data model
## Setup
- Prisma; schema in `prisma/schema.prisma`
## Models
- `Order`: `total` is stored in cents, never floats
```

`flows.md`
```markdown
# Flows
## Sign-in
1. Browser posts credentials to `/api/login`.
2. Edge proxy sets the session cookie.
3. App reads the session on each request.
```

`decisions.md` (newest first)
```markdown
# Decisions
## 2026-12-01 — Use Tailwind v4 `@theme` tokens
**Why:** one source of truth for colors; no `tailwind.config` file.
**Ruled out:** CSS-in-JS (runtime cost), v3 config (duplicates tokens).
```

`open-issues.md`
```markdown
# Open issues
- `src/jobs/retry.ts`: webhook retries can double-charge. Impact: duplicate orders (#42)
```

## Review checklist
- [ ] `.agents/memory/` exists with all six files.
- [ ] Nothing in it contradicts the code after this change.
- [ ] New decisions are dated and placed newest-first.
- [ ] Fixed issues are removed from `open-issues.md`.
- [ ] No secrets, no copied code, no relative dates.
