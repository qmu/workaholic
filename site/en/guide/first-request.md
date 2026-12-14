# Your first request

This walkthrough follows one realistic task from the opening message to deployment, showing both the conversation with the agent and what changes on disk at each step.

Suppose you maintain a Node.js order API repository whose base branch is `main`, with staging deployment documented in `.workaholic/deployments.md`.

## 1. Make the request in plain words

Open your coding agent in the repository root and describe what you want. You do not name a skill or command.

```text
You:
Add a shipped_date query parameter to GET /orders so operators can filter orders by shipping date.
```

Before replying, the agent reads the repository. It inspects existing route handlers, date and timezone conventions, and the test suite, and checks `git worktree list` and `.workaholic/changes/` to make sure no active work already covers this feature.

It then asks only what the repository cannot settle on its own, grouped into a single message:

```text
Agent:
Two quick questions before I start:

1. Existing created_from and created_to parameters take a YYYY-MM-DD calendar date in Asia/Tokyo (00:00:00 to 23:59:59 JST). Should shipped_date follow the same single-day JST boundary?
2. Should unshipped orders (where shipped_at is null) always be excluded when shipped_date is supplied?
```

```text
You:
Yes to both.
```

## 2. Policy lookup and isolated work in a worktree

With the requirements clear, the agent handles implementation without touching your base checkout:

1. It searches and reads applicable engineering policies from the qmu MCP server.
2. It makes sure `.worktrees/` is ignored by Git and creates an isolated worktree at `.worktrees/orders-shipped-date` on a new branch.
3. Inside the worktree, it creates `.workaholic/changes/20261211-101500-orders-shipped-date.md` with `status: active`.
4. It implements the filter and tests, then runs `npm test` to verify behavior.
5. It records the decisions, applied policy paths, and test output in the change record, sets `status: done`, and commits on the work branch.

During all of this, your own checkout remains clean on `main`. Running `git worktree list` in another terminal shows both trees side by side:

```sh
git worktree list
```

```text
/path/to/orders                                    4a19c2e [main]
/path/to/orders/.worktrees/orders-shipped-date     9d08b71 [work/orders-shipped-date]
```

The committed change record on the branch looks like this:

```markdown
---
title: Filter GET /orders by shipped_date in JST
status: done
---
## Why

Operators need to list orders shipped on a specific calendar date from GET /orders.

## Decisions

- Accepted `YYYY-MM-DD` in JST to match existing `created_from` and `created_to` parameters, returning 400 on invalid dates (applied `/design` and `/implementation/test`).
- Excluded rows where `shipped_at` is null whenever `shipped_date` is provided.

## Verification

- `npm test`: 48 passed, including new unit and route tests for JST day boundaries, null `shipped_at`, and malformed date input.

## Follow-ups

- `GET /exports/orders.csv` builds its own filter query and does not yet accept `shipped_date`.
```

## 3. The pull request and merge

Once tests pass and the commits are verified free of secrets, the agent does not ask how to ship. It opens a pull request with the change record as its body, has a fresh agent review the diff, fixes what holds up, sets the record to `done`, and merges once the required checks pass:

```text
Agent:
The shipped_date filter is merged into main (pull request #87).

- Changes: added YYYY-MM-DD JST validation and filtering on GET /orders, unit and route tests, and change record .workaholic/changes/20261211-101500-orders-shipped-date.md.
- Verification: npm test passed (48 tests). No secrets present in the commits.
- Review: a fresh agent noted a missing test for an empty shipped_date; added it and re-ran npm test (49 passed).
```

If you want another change before it merges, say so while it is in progress; the agent treats that as "not yet". If your branch protection requires a human approval, the agent stops at the open pull request and tells you.

After merging, the agent removes `.worktrees/orders-shipped-date` and deletes the local `work/orders-shipped-date` branch.

It also mentions once that `GET /exports/orders.csv` was left untouched as a follow-up outside your request.

## 4. Respond to the deploy check-in

Because `main` now holds an unreleased commit and `.workaholic/deployments.md` defines a staging delivery path, the agent asks whether to deploy:

```text
Agent:
Commit 9d08b71 on main is ready for staging deployment per .workaholic/deployments.md. Shall I deploy to staging now?

- Version / SHA: 9d08b71
- Target: staging (https://staging-orders.example.jp)
- Trigger: npm run deploy:staging
- Confirmation check: curl -sf https://staging-orders.example.jp/health and verify reported commit SHA
- Rollback: npm run rollback:staging to restore the previous release
```

```text
You:
Yes, deploy to staging.
```

The agent runs the deploy command, executes the health check, and reports the response it observed.

Next, read [Phrasing requests](/usage/requests) to see how questions, small fixes, and multi-part tasks behave, or see [Documenting deployments](/team/deployments) to write `.workaholic/deployments.md` for your own project.
