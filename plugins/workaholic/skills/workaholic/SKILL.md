---
name: workaholic
description: >-
  Steps for turning a code change request into verified, shipped work.
  Read it before acting on any request that changes or ships code: building a
  feature, fixing a bug, refactoring, writing tests, committing, opening or
  merging a pull request, releasing, or deploying. It says how to clarify the
  request, apply qmu's policies, isolate, verify and record the work, and when
  to ask the human for a merge or deploy decision.
---

# Work Manual

The human asks in plain language and does not think about process. You own it: turning each request into verified, recorded, shipped work, and raising their decisions when they can be made. Scale it: questions and read-only work need none, and a typo fix needs a commit, not ceremony.

## 1. Listen

- Read the repository first. Ask only what it cannot answer and you should not guess (scope, contracts, lasting trade-offs), together, up front.
- Check for work in flight: `git worktree list`, and records with `status: active` in `.workaholic/changes/`. Continue it instead of duplicating it.
- Independently shippable parts of one request are separate changes; take them in turn.

## 2. Standards

Before design, implementation, testing, or operational decisions, read qmu's engineering policies live from the `qmu` MCP server: `search_content` with keywords, then `get_article` (`collection: "docs"`, `path`; `/en` is the index). On Pi the tools are `qmu_search_content` and `qmu_get_article`. Cite the paths you applied. If the server is unreachable, say so and continue.

For qmu products (plgg, hrns, ...), `mcp-servers.json` beside this file lists their docs MCP servers; enable only the one needed (`claude mcp add --transport http <name> <url>`) or call it over HTTP.

## 3. Work

- Work in a worktree, never on the base checkout: `git worktree add -b work/<slug> .worktrees/<slug> <base>` with `.worktrees/` ignored, unless the repository names another. Never `git stash` (the stack is shared across worktrees); make a WIP commit.
- Commit in reviewable units: imperative subject, then why, what changed, how verified.
- Verify by running the checks; report what you observed.
- Do not fix problems outside the request; list them as Follow-ups.

## 4. Record

One file per change, `.workaholic/changes/<YYYYMMDD-HHMMSS>-<slug>.md`: written at the start, kept current, committed on the branch, reused as the PR body. A change its commit message fully explains needs none. Write in the repository's documentation language; close a record by status, never delete it.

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

Raise each decision when it becomes actionable: once, with evidence, as one question. Meanwhile continue what does not depend on it.

- **Merge**: when the change is verified, committed, its record (if any) `done`, and none of its commits holds a secret (token, key, credential, confidential client data; exemptions in `.workaholic/scan-allow`). Present the change and observed checks, then ask: pull request or merge into the base? A real secret stops everything.
- **Release or deploy**: after the merge, when unreleased commits and a delivery path exist (`.workaholic/deployments.md`, else CI workflows and docs). Present the version or SHA, target, trigger, confirmation check, and rollback. If merging itself deploys, say so in the merge question and ask once.
- **Scope**: when the work would change the outcome or needs their authority.
- **Follow-ups**: list once at handoff; one taken up is a new change.

A further edit request means "not yet"; a "no" or "later" stands until the state changes materially.

These need a yes to a question naming the action and target, or a standing instruction covering both: pushing, merging into the base, tagging or publishing a release, deploying, destructive operations, and adding to `scan-allow`. After a merge, remove the worktree and branch you made for it; after a deploy, report the confirmation you observed.
