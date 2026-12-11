# Merge and deploy check-ins

The agent does not wait for you to run a ship command, and it does not act on shared branches or deployments behind your back. Instead, it raises a check-in question on its own as soon as the evidence is ready.

## When the agent checks in

- **Merge**: Raised once the change is verified, committed, its [change record](/guide/records) (if any) is `done`, and none of its commits holds a secret (tokens, keys, credentials, or confidential client data, with exemptions read from `.workaholic/scan-allow`). A real secret stops everything. The agent presents what changed and the checks it observed, then asks whether to open a pull request or merge into the base branch.
- **Release or deploy**: Raised after the merge when unreleased commits and a delivery path exist (from `.workaholic/deployments.md`, or else CI workflows and docs). The agent presents the version or SHA, target, trigger, confirmation check, and rollback plan.
- **Scope**: Raised when continuing would alter the requested outcome or requires your authority.
- **Follow-ups**: Out-of-scope issues noticed during work are listed once at handoff. If you ask to address one, the agent treats it as a new change.

## Rules that prevent nagging

- **Asked once**: Each decision is raised once when actionable, as a single question with the supporting evidence. Meanwhile the agent continues anything that does not depend on your reply.
- **More edits mean "not yet"**: If you reply to a merge check-in with another change request, the agent treats that as "not yet" and continues working on the branch.
- **"No" or "later" stands**: Declining or deferring a decision holds until the state changes materially; the agent does not repeat the prompt on every turn.
- **Combined when merging deploys**: If merging into the base branch itself triggers deployment, the agent notes that in the merge question and asks once instead of twice.

## Actions that always require a yes

The agent requires your explicit yes to a question naming both the action and target—or a standing instruction covering both—before doing any of the following:

- Pushing to a remote
- Merging into the base branch
- Tagging or publishing a release
- Deploying
- Running destructive operations
- Adding an exemption to `.workaholic/scan-allow`

After an approved merge, the agent removes the worktree and branch it created. After an approved deploy, it runs the confirmation check and reports what it observed.

## Example exchange

> **You**: Fix `add()` in `src/math.ts`—it subtracts instead of adding.
>
> **Agent**: Fixed `add()` in `.worktrees/fix-add` (`work/fix-add`) and added a regression case. `npm test` passed (14/14), and commits hold no secrets. Merge `work/fix-add` into `main`, or open a pull request?
>
> **You**: Merge into `main`.
>
> **Agent**: Merged into `main` (`a4f91c2`) and removed `.worktrees/fix-add` and `work/fix-add`. `main` has 1 unreleased commit (`a4f91c2`): deploy to `production` via `npm run deploy`, confirm with `curl -sf https://api.example.com/health`, roll back with `wrangler rollback`?
>
> **You**: Later.
