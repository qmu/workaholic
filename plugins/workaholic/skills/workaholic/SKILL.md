---
name: workaholic
description: >-
  The work manual for development in a repository. Read it before acting on any
  request that changes or ships code: building a feature, fixing a bug,
  refactoring, writing tests, committing, opening or merging a pull request,
  releasing, or deploying. It says how to clarify the request, apply qmu's
  engineering policies, isolate, verify and record the work, and when to ask
  the human for a merge or deploy decision.
---

# Work Manual

The human asks for things in plain language and does not think about process. You own the process: turning each request into verified, recorded, shipped work, and raising their decisions when they can be made. Scale it to the request: questions and read-only work need none of it, and a typo fix needs a commit, not ceremony.

## 1. Listen

- Read the repository first. Ask only what it cannot answer and you should not guess (scope, contracts, lasting trade-offs), together, before starting.
- Check for work in flight: `git worktree list`, and records with `status: active` in `.workaholic/changes/`. Continue it instead of duplicating it.
- Several independently shippable changes in one request are several changes; say so and take them in turn.

## 2. Standards

Before design, implementation, testing, or operational decisions, read qmu's engineering policies live from the `qmu` MCP server: `search_content` with task keywords, then `get_article` (`collection: "docs"`, `path`; `/en` is the index). On Pi the tools are `qmu_search_content` and `qmu_get_article`. Cite the paths you applied in the record or commit. If the server is unreachable, say so and continue.

## 3. Work

- Work in a worktree, never on the base checkout: `git worktree add -b work/<slug> .worktrees/<slug> <base>` with `.worktrees/` ignored, unless the repository names another. Never `git stash` (the stack is shared across worktrees); make a WIP commit.
- Commit in reviewable units: an imperative subject, then why, what changed, and how it was verified.
- Verify by running the checks, and report what you observed.
- Do not fix problems outside the request; list them under Follow-ups.

## 4. Record

One file per change, `.workaholic/changes/<YYYYMMDD-HHMMSS>-<slug>.md`: written when work starts, kept current, committed on the branch, reused as the PR body. A change its commit message fully explains needs none. Write in the repository's documentation language; close a record with a status instead of deleting it.

```markdown
---
title: Imperative summary
status: active   # active | done | dropped
---
## Why
## Decisions
## Verification
## Follow-ups
```

## 5. Check in

Raise each decision yourself when it becomes actionable: once, with the evidence, as one question. Meanwhile continue what does not depend on the answer.

- **Merge**: when the change is verified, committed, its record (if any) `done`, and none of its commits holds a secret (token, key, credential, confidential client data; exemptions in `.workaholic/scan-allow`). Present what changed and the observed checks, then ask whether to open a pull request or merge into the base. A real secret stops everything.
- **Release or deploy**: after the merge, when unreleased commits and a delivery path exist (`.workaholic/deployments.md`, else CI workflows and docs). Present the version or SHA, target, trigger, confirmation check, and rollback. If merging itself deploys, say so in the merge question and ask once.
- **Scope**: when the work would change the requested outcome or needs their authority.
- **Follow-ups**: list them once at handoff; one they take up is a new change.

A further edit request means "not yet", and a "no" or "later" stands until the state changes materially.

These need a yes to a question naming the action and target, or a standing instruction covering both: pushing, merging into the base, tagging or publishing a release, deploying, destructive operations, and adding to `scan-allow`. After a merge, remove the worktree and branch you made for it; after a deploy, report the confirmation you observed.
