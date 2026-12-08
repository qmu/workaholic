---
name: drive
description: >-
  Execute queued tickets from .workaholic/tickets/todo/ (or an active mission)
  inside an isolated git worktree, applying live qmu MCP policies, verifying
  completion criteria, archiving finished tickets, and committing in reviewable
  units.
---

# Implement (`drive`)

1. Read [schema.md](../../references/schema.md) (Ticket, Mission) and [safety-gates.md](../../references/safety-gates.md) (Worktree Isolation, Commits).
2. **Select**: list `tickets/todo/` and `missions/active/`, honor `depends_on`, skip units already in flight. If several independent units exist and none was named, ask once.
3. **Isolate** in a worktree per the safety gates.
4. **Load policies** listed under `## Applicable Policies` via the `qmu-policies` skill.
5. **Implement and verify**: follow `## Decisions` and `## Implementation Plan`, run every `## Verification` check. On a blocker that needs human authority, stop at a clean boundary and record it in the ticket. Park unrelated findings with the `feedback` skill.
6. **Archive**: move the ticket to `tickets/archive/<branch-slug>/`, set `status: done` (or `abandoned` with a reason), append `## Result` with observed output. Update the mission's criteria and changelog; when all are met, set `status: achieved` and move it to `missions/archive/<slug>.md`.
7. **Commit** in reviewable units per the safety gates.
