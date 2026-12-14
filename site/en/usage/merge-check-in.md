# Pull requests and merging

The agent does not ask whether to open a pull request or merge. Once a change is verified, committed, and free of secrets, it opens a pull request, has the diff reviewed by a fresh agent, and merges when the required checks pass. It reports what it did; you step in only when you want to.

## Three conditions before the agent opens a pull request

The agent opens a pull request only after all three of these conditions hold:

1. Relevant checks in the repository — tests, type checks, linters, or builds — have actually been executed and observed passing.
2. Changes are committed in reviewable units on the `work/<slug>` branch.
3. None of the branch's commits holds a secret, including tokens, keys, credentials, or confidential client data.

If a real secret is present in any commit, everything stops immediately: nothing is pushed, opened, or merged. See [Secret checks and exemptions](/team/secrets-and-scan-allow) for how test fixtures that merely resemble tokens are handled.

## From pull request to merge

With those conditions met, the agent carries the change through on its own:

1. It pushes the work branch and opens a pull request against the base branch, using the change record (if any) as the pull request body.
2. A fresh agent, which did not write the change, reviews the diff.
3. The agent fixes the findings that hold up and re-runs the checks.
4. It sets the change record to `status: done`.
5. It merges once the required checks pass.

The agent never bypasses branch protection. If protection blocks the merge — a required human approval, for example — it stops and reports what is blocking. In a repository with no pull request host, it merges locally after the same review.

When it is done, the agent reports what happened:

```text
Agent:
HMAC signature verification is merged into main (pull request #142).

- Changes: added HMAC-SHA256 verification middleware on POST /webhooks/payment returning 401 on missing or invalid signatures, plus unit and integration tests.
- Verification: ran npm run typecheck and npm test (74 passed, including 6 new tests). Commit check found no secrets.
- Review: a fresh agent flagged a timing-unsafe string comparison; replaced it with crypto.timingSafeEqual and re-ran the tests.
```

## How you can still step in

| Goal | What to do | What the agent does |
| --- | --- | --- |
| Request another adjustment before merge | `Include the request ID in the 401 log line too` | Treats this as "not yet", edits and re-verifies in the same worktree, and carries on to merge when ready |
| Stop at the pull request this time | `Open the pull request but do not merge it this time` | Opens the pull request and reports without merging |
| Review every change yourself | Turn on branch protection that requires a human approval | Opens the pull request, then stops and reports that your approval is needed |
| Change how it ships | A standing instruction in your prompt or project instructions | Follows it, as long as it names the action and the target |

Pushing to the base branch outside a pull request still needs your yes. See [What always needs your yes](/help/approval-reference).

## When merging itself deploys

In repositories where merging into `main` triggers a release or deployment, merging first and asking to deploy afterward would be too late.

Whenever merging itself releases or deploys, the agent asks before merging, with the deployment target, trigger, confirmation check, and rollback plan, as one question. Otherwise the release or deploy question comes after the merge.

## Automatic cleanup after merge

Right after merging into the base branch, the agent deletes the `.worktrees/<slug>` directory and removes the `work/<slug>` branch it created for that change, keeping your repository free of stale worktrees.

Continue to [Release and deploy check-ins](/usage/deploy-check-in) for post-merge releases, deferring decisions, and follow-ups, or see [Change records and pull requests](/repository/change-records) for how pull request bodies are structured.
