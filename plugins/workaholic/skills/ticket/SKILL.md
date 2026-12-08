---
name: ticket
description: >-
  Plan a bounded software change into .workaholic/tickets/todo/ (or decompose a
  multi-ticket goal into .workaholic/missions/active/ plus ordered tickets),
  grounding the plan in live qmu MCP policies and resolving human judgment
  points upfront. Also triages parked feedback. Use when planning features,
  refactors, fixes, or multi-step missions.
---

# Plan (`ticket`)

Move judgment before execution so `drive` can run unattended.

1. Read the **Ticket** and **Mission** templates in [schema.md](../../references/schema.md).
2. **Explore**: relevant source, recent `git log`, `.workaholic/terms/`, `missions/active/`, `tickets/todo/`, and `feedbacks/todo/` for related findings.
3. **Consult policies** with the `qmu-policies` skill and note the paths used.
4. **Resolve judgments now**: ask the developer about scope, contracts, dependencies, and migration trade-offs an executor should not guess; record answers under `## Decisions`.
5. **Write**: one ticket for one independently verifiable change; a mission plus 2+ tickets only when the goal needs several. Never wrap a single ticket in a mission.
6. **Triage feedback** the plan absorbs: set `status: promoted` (or `closed` with a reason) and move it to `feedbacks/archive/`.
