---
title: Merge through reviewed pull requests without asking
status: done
---
## Why

The owner always wants a pull request, so "pull request or merge into the base?" asked nothing. The only real choice left, merging now or after review, is not a choice either: a code review does not slow the work, so every change gets one. The merge question goes away; deploy and release still need a yes.

## Decisions

- Once a change is verified, committed, its record `done`, and its commits free of secrets, the agent opens a pull request, has a fresh agent review the diff, fixes what holds up, and merges once checks pass.
- Pushing a work branch and merging a pull request no longer need a yes. Pushing to the base outside a pull request still does, as do releases, deploys, destructive operations, and `scan-allow` additions.
- Where merging itself deploys, the deploy question is asked before the merge, as before.
- Minor version bump (3.4.0): the default behavior changes.

## Verification

`node scripts/sync-manifests.mjs`, `node scripts/validate.mjs` ("All multi-harness checks passed"), and `agy plugin validate plugins/workaholic --strict` ("Validation passed"). `SKILL.md` is 4081 bytes.

## Follow-ups

- The documentation site still describes the merge question: `site/usage/merge-check-in.md`, `site/en/usage/merge-check-in.md`, the worktree diagrams, the approval reference, and other pages that mention merging.
