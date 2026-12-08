---
name: ticket
description: >-
  Plan a bounded software change into .workaholic/tickets/todo/ (or decompose a
  multi-ticket goal into .workaholic/missions/active/ plus ordered tickets),
  grounding the plan in live qmu MCP policies and resolving human judgment
  points upfront before execution. Use when planning features, refactors, fixes,
  or multi-step missions.
---

# Ticket & Mission Planning (`ticket`)

Move judgment before execution: explore the codebase and existing `.workaholic/` history, consult relevant `qmu` policies via MCP, clarify ambiguous trade-offs with the developer, and record self-contained execution units under `.workaholic/`.

## Ticket vs. Mission

Choose the smallest artifact that matches the work:

- **Single Ticket** (`.workaholic/tickets/todo/<YYYYMMDD-HHMMSS>-<slug>.md`): One bounded, independently verifiable change. Never wrap a single ticket in a mission.
- **Mission** (`.workaholic/missions/active/<slug>.md` + **2 or more** tickets in `.workaholic/tickets/todo/`): An epic-level goal that decomposes into two or more ordered or parallelizable tickets sharing coherent completion criteria.

*(Note: replace `/` with `-` whenever deriving a slug from a branch or topic name, and never generate `index.md` files under `.workaholic/`.)*

## Workflow

1. **Explore context**:
   - Inspect relevant source files, recent `git log`, `.workaholic/terms/` (if present), active missions (`.workaholic/missions/active/`), and queued tickets (`.workaholic/tickets/todo/`).
2. **Consult `qmu` MCP policies**:
   - Search `https://mcp.qmu.co.jp/mcp` (`search_content` / `get_article`, or `qmu_search_content` / `qmu_get_article` in Pi) for engineering policies applicable to the change (e.g., `/en/implementation/directory-structure`, `/en/implementation/test`, `/en/design/modeless-design`).
3. **Resolve human judgments upfront**:
   - Identify decisions an executing agent should not guess (scope boundaries, UX/API contracts, dependency choices, migration trade-offs). Ask the developer concisely now and record the answers in `## Decisions` so execution can run unattended without stalling.
4. **Write the artifact(s)** in English:

### Ticket Template (`.workaholic/tickets/todo/<YYYYMMDD-HHMMSS>-<slug>.md`)

```markdown
---
id: 20261208-183000-example-change
title: Short imperative summary of the change
status: todo
created_at: 2026-12-08T18:30:00Z
mission: optional-mission-slug
depends_on: []
---

# Short Imperative Summary

## Motivation & Context
Why this change is needed and what current repository behavior it modifies.

## Applicable Policies
- `/en/implementation/test` — key practice applied to this ticket.

## Decisions
- Pre-answered design choices and explicit out-of-scope boundaries.

## Implementation Plan
1. Concrete file/module changes in execution order.

## Verification
- [ ] Exact commands, tests, or observable checks that prove completion.
```

### Mission Template (`.workaholic/missions/active/<slug>.md`, only when ≥2 tickets)

```markdown
---
slug: example-mission
title: Outcome-focused mission title
status: active
created_at: 2026-12-08T18:30:00Z
---

# Outcome-Focused Mission Title

## Goal & Boundaries
Desired user/system outcome and explicit non-goals.

## Pre-Answered Decisions
Key architectural or product rulings settled with the developer before execution.

## Completion Criteria
- [ ] Criterion 1 (linked to ticket ids)
- [ ] Criterion 2

## Tickets
1. `20261208-183001-first-step`
2. `20261208-183002-second-step`

## Changelog
- 2026-12-08: Created mission and initial ticket set.
```
