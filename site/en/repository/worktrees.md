# Worktrees and branches

When an agent edits files directly in your primary checkout, you cannot inspect another branch, run your local dev server steadily, or keep half-finished experiments open without collisions. workaholic isolates every code change in its own git worktree so your base checkout stays untouched.

## Worktree lifecycle

Each change gets a dedicated worktree and branch from start to merge cleanup:

```plgg-flow
layout layered down
node Base label "Your base checkout\nstays untouched"
node Create label "Create worktree\nand work branch"
node Edit label "Edit, run checks\nand commit"
node Merge label "Merge into base\nafter your yes"
node Remove label "Remove worktree\nand work branch"
Base -> Create
Create -> Edit
Edit -> Merge
Merge -> Remove
```

## Directory layout and branch naming

Unless a repository documents its own worktree convention, the agent creates worktrees with:

```sh
git worktree add -b work/<slug> .worktrees/<slug> <base>
```

Here `<slug>` is a short descriptive identifier for the task and `<base>` is your base branch name.

Before creating the directory, the agent verifies that `.worktrees/` is ignored by Git so nested checkouts are never staged or committed onto `main`.

If your repository specifies a different directory or branch naming scheme in its documentation, the agent follows your convention instead.

## Why `git stash` is never used

Git shares a single stash stack across every worktree attached to the same repository. Stashing or popping in one worktree can accidentally alter or conflict with stashed work from your primary checkout.

To avoid cross-worktree collisions, the agent never runs `git stash`. Whenever intermediate work needs to be saved temporarily, it records a WIP commit on `work/<slug>` instead.

## Commit structure

Commits on the work branch are organized into reviewable units rather than noisy save points. Each commit message includes four pieces:

- An imperative one-line subject.
- Why the change is being made.
- What changed.
- How the change was verified.

## Resuming and cleaning up

Before starting a new change, the agent runs `git worktree list` to check whether a worktree for the task already exists. If one is present, it resumes work there rather than opening a second branch.

Once you approve a merge into the base branch and the merge succeeds, the agent deletes `.worktrees/<slug>` and removes the `work/<slug>` branch automatically. If an interrupted session leaves an unused worktree behind, see [Troubleshooting](/help/troubleshooting) for cleanup options, or read [Change records and pull requests](/repository/change-records) next.
