# Records

workaholic keeps repository state inside `.workaholic/` as plain files committed alongside your code. There is one change-record format and two optional files a team can maintain.

## Change records

For each change that needs context beyond a commit message, the agent writes one file at `.workaholic/changes/<YYYYMMDD-HHMMSS>-<slug>.md`. It creates the file when work begins, updates it in the repository's documentation language as work progresses, commits it on the working branch, and reuses it directly as the pull request body.

The file follows this template:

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

- **Why**: The problem or goal behind the request.
- **Decisions**: Key design choices, trade-offs, and the `qmu` engineering policy paths applied.
- **Verification**: Checks the agent actually ran and what it observed.
- **Follow-ups**: Out-of-scope issues noticed during work, surfaced once at handoff.

### When no record is needed

Questions and read-only requests produce no files. A small change whose commit message fully explains why, what changed, and how it was verified—such as a typo fix—also needs no change record.

### Statuses

- `active`: Work is in flight. Before starting new work, the agent checks `.workaholic/changes/` for `active` records so interrupted tasks are continued rather than duplicated.
- `done`: The change is verified and ready for the [merge check-in](/guide/check-ins).
- `dropped`: The change was abandoned.

The agent closes a record by updating `status` to `done` or `dropped`, never by deleting the file.

## Optional team files

### `.workaholic/deployments.md`

Describes how the repository ships releases or deployments—target, trigger, confirmation check, and rollback. After a merge, the agent reads `.workaholic/deployments.md` first (falling back to CI workflows and docs) to prepare the deploy check-in and to tell whether pushing or merging into the base branch deploys automatically.

For example, workaholic's own `.workaholic/deployments.md` looks like this:

```markdown
# Deployments

- **GitHub release and plugin marketplaces**: pushing `main` with a new `version` in `plugin.spec.json` runs `.github/workflows/release.yml`, which validates and publishes release `v<version>`. Harnesses install from `main`, so the push itself is the deployment.
- **Confirm**: `gh release view v<version>` shows the release, and the `Validate Plugins` run on the pushed SHA is green.
- **Roll back**: revert the commit on `main` and push a higher patch version.
```

### `.workaholic/scan-allow`

Lists exemptions to the pre-merge secret check. Before asking to merge, the agent checks every commit in the change for secrets (tokens, keys, credentials, or confidential client data); a real secret stops everything. Test fixtures or documentation that trigger a false match without holding real secrets can be exempted in `.workaholic/scan-allow`. Adding to `.workaholic/scan-allow` always requires your explicit yes naming the action and target.
