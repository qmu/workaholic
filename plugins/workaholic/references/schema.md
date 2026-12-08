# `.workaholic/` Record Contract

The single definition of every record the workaholic skills read or write. Skills link here instead of restating it.

## Conventions

- **Branch slug**: replace `/` with `-` in the branch name (`work/auth-flow` -> `work-auth-flow`).
- **Timestamps**: file prefixes use `YYYYMMDD-HHMMSS`; frontmatter uses ISO 8601 UTC.
- **Language**: write records in English Markdown.
- **No `index.md`**: discover records by listing directories, so parallel branches never collide.
- **Append-only history**: never delete or rewrite archived records; close them with a status instead.

## Active Areas

| Path | Writer | Meaning |
| :--- | :--- | :--- |
| `tickets/todo/<ts>-<slug>.md` | ticket | Queued bounded change |
| `tickets/archive/<branch-slug>/<ts>-<slug>.md` | drive | Finished (`done`) or dropped (`abandoned`) ticket with `## Result` |
| `missions/active/<slug>.md` | ticket, drive | Plan grouping 2+ tickets |
| `missions/archive/<slug>.md` | drive | Achieved or closed mission |
| `feedbacks/todo/<ts>-<slug>.md` | feedback | Parked finding awaiting triage |
| `feedbacks/archive/<ts>-<slug>.md` | ticket | Triaged finding (`promoted` or `closed`) |
| `stories/<branch-slug>.md` | story | Branch narrative and PR body |
| `release-notes/<version-or-branch>.md` | ship | Release summary and verification plan |
| `deployments/<target>.md` | developers | Delivery target catalog read by ship |
| `terms/<term>.md` | developers | Domain glossary |
| `scan-allow` | developers | Secret-scan allowlist (see [safety-gates](./safety-gates.md)) |

## Scoped Reads

Read only what the step needs: open queues (`tickets/todo/`, `missions/active/`, `feedbacks/todo/`), catalogs (`deployments/`, `terms/`), and the current branch's `tickets/archive/<branch-slug>/`. Search older history with targeted `grep`, never by listing whole archives.

## Frozen v1 History

Written by v1 and never written by v2: `strategies/`, `trips/`, and loose `feedbacks/*.md` files directly under `feedbacks/`. Older archives under `tickets/`, `missions/` and `stories/` may use v1 layouts (for example `missions/archive/<slug>/mission.md`); read both layouts, write only the v2 layout.

## Ticket

```markdown
---
id: 20261208-183000-example-change
title: Short imperative summary
status: todo            # todo | done | abandoned
created_at: 2026-12-08T18:30:00Z
mission: optional-mission-slug
depends_on: []
---

# Short Imperative Summary

## Motivation & Context
## Applicable Policies
- `/en/implementation/test` - practice applied.
## Decisions
## Implementation Plan
## Verification
- [ ] Exact command or observable check.
## Result            <!-- added by drive -->
```

## Mission (only for 2+ tickets)

```markdown
---
slug: example-mission
title: Outcome-focused title
status: active          # active | achieved | abandoned
created_at: 2026-12-08T18:30:00Z
---

# Outcome-Focused Title

## Goal & Boundaries
## Pre-Answered Decisions
## Completion Criteria
- [ ] Criterion (ticket ids)
## Tickets
## Changelog
- 2026-12-08: Created.
```

## Feedback

```markdown
---
id: 20261208-190000-flaky-login-test
kind: bug               # bug | insight | debt
status: open            # open | promoted | closed
found_in: work/auth-flow
created_at: 2026-12-08T19:00:00Z
---

# One-line finding

What was observed, where (paths, commands), and why it was out of scope.
```

## Story

```markdown
---
branch: work/example
base: main
title: Pull request title
created_at: 2026-12-08T18:45:00Z
tickets: [20261208-183000-example-change]
---

# Pull Request Title

## Overview
## Motivation & Context
## Key Decisions & Trade-offs
## Changes
## Verification
## Follow-up & Concerns
```

## Release Note

```markdown
---
release: v2.1.0
created_at: 2026-12-08T19:00:00Z
---

# Release v2.1.0

## Summary
## Notable Changes
## Breaking & Operational Notes
## Deployment & Verification Plan
- **<target>**: how it deploys and the check that confirms it.
```

## Deployment Target

```markdown
---
target: docs-site
environment: production
trigger: merge to main  # merge | tag | manual command
confirmation: https://example.com/health returns 200
---

# docs-site

How it deploys, who may trigger it, and how to roll back.
```
