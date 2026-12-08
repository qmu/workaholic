---
name: story
description: >-
  Synthesize a structured branch narrative at
  .workaholic/stories/<branch-slug>.md from archived tickets and git commit
  history, run pre-PR safety checks, and open or update the Pull Request. Use
  when preparing a branch for review or merge.
---

# Branch Story & Pull Request (`story`)

Generate a durable, repository-stored narrative at `.workaholic/stories/<branch-slug>.md` from the branch's primary source records (archived tickets + `git log`) before opening or updating a Pull Request.

## Workflow

1. **Gather primary source material**:
   - Determine the current branch and base branch (typically `main`), and compute `<branch-slug>` (`/` replaced with `-`, e.g., `work/v2-redesign` -> `work-v2-redesign`).
   - Read `git log <base>..HEAD` and `git diff --stat <base>...HEAD`.
   - Read archived tickets under `.workaholic/tickets/archive/<branch-slug>/` and any referenced mission under `.workaholic/missions/`.
2. **Run pre-PR safety checks**:
   - Scan `git diff <base>...HEAD` to verify no secrets, tokens, private keys, or unintended local artifacts are included. If any secret is detected, **halt immediately** and alert the developer.
   - Confirm verification checks/tests pass and the working tree has no unintended untracked clutter.
3. **Write `.workaholic/stories/<branch-slug>.md`** in English:

```markdown
---
branch: work/example
base: main
title: Concise pull request title
created_at: 2026-12-08T18:45:00Z
tickets:
  - 20261208-183000-example-change
---

# Concise Pull Request Title

## Overview
High-level summary of what this branch delivers and why.

## Motivation & Context
Problem statement and background drawn from the tickets and codebase.

## Key Decisions & Trade-offs
Architectural choices, applied `qmu` policies, and alternatives rejected.

## Changes
Structured breakdown of major changes across modules/files.

## Verification
Commands executed and observed results proving correctness.

## Follow-up & Concerns
Remaining risks, deferred ideas, or operational checks needed after merge.
```

4. **Commit & publish PR** (when requested or in a PR workflow):
   - Commit `.workaholic/stories/<branch-slug>.md` onto the branch.
   - Push the branch and create or update the Pull Request (`gh pr create` / `gh pr edit`) using the story content as the PR body.
