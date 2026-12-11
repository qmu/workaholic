# The merge check-in

Finishing code edits never triggers an automatic push or merge. The agent gathers verification evidence first, checks the branch for secrets, and raises the merge decision once as a single question.

## Four conditions before the agent asks

The agent asks whether to merge only after all four of these conditions hold:

1. Relevant checks in the repository — tests, type checks, linters, or builds — have actually been executed and observed passing.
2. Changes are committed in reviewable units on the `work/<slug>` branch.
3. The change record in `.workaholic/changes/`, if the change has one, is up to date and set to `status: done`.
4. None of the branch's commits holds a secret, including tokens, keys, credentials, or confidential client data.

If a real secret is present in any commit, everything stops immediately. See [Secret checks and exemptions](/team/secrets-and-scan-allow) for how test fixtures that merely resemble tokens are handled.

## What the agent presents and how to reply

In the merge check-in, the agent summarizes what changed, reports the check results it actually observed, and asks whether to open a pull request or merge into the base branch:

```text
Agent:
HMAC signature verification is verified and committed on work/webhook-signature.

- Changes: added HMAC-SHA256 verification middleware on POST /webhooks/payment returning 401 on missing or invalid signatures, plus unit and integration tests.
- Verification: ran npm run typecheck and npm test (74 passed, including 6 new tests). Commit check found no secrets.

Shall I push the branch to origin and open a pull request, or merge into main?
```

Your reply controls what happens next:

| Goal | Example reply | What the agent does |
| --- | --- | --- |
| Review via pull request | `Push to origin and open a pull request against main` | Pushes the work branch and reuses the change record as the pull request description |
| Merge locally into base | `Merge into main` | Merges into local `main` (and pushes `main` only if you also ask it to push) |
| Request another adjustment | `Include the request ID in the 401 log line too` | Treats this as "not yet", edits and re-verifies in the same worktree, and checks in again when ready |

## When merging itself deploys

In repositories where pushing or merging into `main` triggers an automated deployment pipeline, asking to merge first and asking to deploy afterward would be too late.

Whenever merging itself deploys, the agent says so inside the merge check-in, includes the deployment target, trigger, confirmation check, and rollback plan right there, and asks once for the combined action.

## Automatic cleanup after merge

Right after merging into the base branch, the agent deletes the `.worktrees/<slug>` directory and removes the `work/<slug>` branch it created for that change, keeping your repository free of stale worktrees.

Continue to [Release and deploy check-ins](/usage/deploy-check-in) for post-merge releases, deferring decisions, and follow-ups, or see [Change records and pull requests](/repository/change-records) for how pull request bodies are structured.
