---
title: Merge through reviewed pull requests without asking
status: done
---
## Why

The owner always wants a pull request, so "pull request or merge into the base?" asked nothing. The only real choice left, merging now or after review, is not a choice either: a code review does not slow the work, so every change gets one. The merge question goes away; deploy and release still need a yes.

## Decisions

- Once a change is verified, committed, and its commits free of secrets, the agent opens a pull request, has a fresh agent review the diff, fixes what holds up and re-runs checks, sets the record `done`, and merges once the required checks pass. With no pull request host it merges locally after the same review. It never bypasses branch protection.
- Pushing a work branch and merging a pull request no longer need a yes. Pushing to the base outside a pull request still does, as do releases, deploys, destructive operations, and `scan-allow` additions.
- Where merging itself releases or deploys (as here: a version bump on `main` publishes a release), that question is asked before the merge.
- Minor version bump (3.4.0): the default behavior changes.

## Verification

`node scripts/sync-manifests.mjs`, `node scripts/validate.mjs` ("All multi-harness checks passed"), and `agy plugin validate plugins/workaholic --strict` ("Validation passed"). `SKILL.md` is 4068 bytes, 5 fewer than before: other sentences were tightened to pay for the new rule.

A fresh agent reviewed the first draft and raised six findings, all applied except noting rejected findings in the PR (no room in the 4 KB budget): releases as well as deploys, required checks and branch protection, repositories with no pull request host, re-running checks after fixes, setting the record `done` after the review, and offsetting the added text.

## Follow-ups

- The documentation site still describes the merge question: `site/usage/merge-check-in.md`, `site/en/usage/merge-check-in.md`, the worktree diagrams, the approval reference, and other pages that mention merging.
