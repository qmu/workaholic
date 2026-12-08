---
name: drive
description: >-
  Execute queued tickets from .workaholic/tickets/todo/ (or an active mission)
  inside an isolated git worktree, applying live qmu MCP policies, verifying
  completion criteria, archiving completed tickets under
  .workaholic/tickets/archive/<branch-slug>/, and creating structured commits at
  reviewable granularity.
---

# Isolated Execution (`drive`)

Drain queued work from `.workaholic/tickets/todo/` safely inside an isolated `git worktree`, leaving traceable commits and verification records without disturbing the operator's primary checkout.

## Workflow

1. **Select bounded work**:
   - List `.workaholic/tickets/todo/` and `.workaholic/missions/active/`.
   - Respect `depends_on` ordering. Check `git worktree list` and unmerged `work/*` branches so you do not pick a unit already in flight in another worktree.
   - If multiple independent missions or ticket batches exist and the user did not specify one in an interactive session, ask once which unit to drive.
2. **Isolate in a `git worktree`**:
   - If not already inside a dedicated worktree/branch for this unit, create one from the base branch (e.g., `git worktree add -b work/<slug> .worktrees/<slug> main`) and ensure `.worktrees/` is ignored (`.gitignore` or `.git/info/exclude`).
   - Derive `<branch-slug>` by replacing `/` with `-` (e.g., branch `work/auth-flow` -> `work-auth-flow`).
3. **Load referenced `qmu` policies**:
   - Read each policy path listed in the ticket's `## Applicable Policies` via `qmu` MCP `get_article` (`qmu_get_article` in Pi) before implementing.
4. **Implement & verify**:
   - Implement the ticket following its `## Decisions` and `## Implementation Plan`.
   - Execute every check in `## Verification`.
   - If you hit an unanticipated external blocker or a decision that genuinely requires human authority, stop at a clean boundary, record the blocker and options in the ticket, and report back rather than guessing destructively.
5. **Archive the ticket & update mission**:
   - Move the completed ticket from `.workaholic/tickets/todo/<file>.md` to `.workaholic/tickets/archive/<branch-slug>/<file>.md`.
   - Update frontmatter `status: done` (or `status: abandoned` when intentionally dropped, recording why) and append a `## Result` section summarizing the actual changes and observed verification output.
   - If the ticket belongs to a mission in `.workaholic/missions/active/<mission>.md`, check off satisfied criteria and append a dated `## Changelog` entry. When every mission ticket is archived and all completion criteria are verified, set `status: achieved` and move the mission file to `.workaholic/missions/archive/<mission>.md`.
6. **Commit in reviewable units**:
   - Stage and commit logical, reviewable units with AI-generated structured English commit messages:
     - Imperative subject line summarizing *what* changed.
     - Body stating **Motivation**, **Changes**, and **Verification** (referencing the ticket id).
   - Never squash or rewrite commit history merely to tidy trial-and-error; branch-level narrative alignment belongs in `story`.
