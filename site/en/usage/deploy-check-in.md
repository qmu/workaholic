# Release and deploy check-ins

After a change is merged, if unreleased commits exist and the repository has a delivery path, the agent raises a release or deploy check-in with everything you need to make the call.

## The check-in sequence from verified branch to deploy

How merge and deploy questions are sequenced depends on whether merging deploys automatically and whether a delivery path exists:

```plgg-flow
layout layered down
node Ready label "Verified, committed\nand secret-free"
node Auto label "Does merging\ndeploy automatically"
node BothQ label "Ask once for both\nmerge and deploy"
node MergeQ label "Ask to merge or\nopen pull request"
node Clean label "Remove worktree\nand work branch"
node Path label "Delivery path\ndefined"
node DepQ label "Ask to deploy with\ntarget and rollback"
node Obs label "Run confirmation\nand report result"
node End label "Done"
Ready -> Auto
Auto -> BothQ "yes"
Auto -> MergeQ "no"
BothQ -> Obs "yes"
MergeQ -> Clean "yes"
Clean -> Path
Path -> DepQ "yes"
Path -> End "no"
DepQ -> Obs "yes"
Obs -> End
```

To identify the delivery path, the agent checks `.workaholic/deployments.md` first, falling back to CI workflow files and repository docs if that file is absent. If the repository is an internal library or prototype with no release or deploy path, the workflow ends cleanly after worktree cleanup.

## Five items in every release or deploy question

Whenever the agent asks to release or deploy, it presents five facts in one question:

1. The version number or commit SHA to ship.
2. The target environment, URL, or package registry.
3. The trigger (the command, Git tag, branch push, or workflow that performs delivery).
4. The confirmation check that proves the release or deploy succeeded.
5. The rollback procedure if anything goes wrong.

Once you answer yes, the agent runs the release or deploy trigger, executes the confirmation check, and reports the actual output it observed.

## Saying "not yet", "later", or "no"

You remain in control of timing at every check-in:

- Asking for another edit tells the agent "not yet". It withdraws the question, makes the edit, runs checks again, and raises the check-in once the updated commits are verified.
- Answering "no" or "later" stands until the repository state changes materially. The agent will not repeat the same deploy prompt on subsequent turns.
- Abandoning a change closes its change record with `status: dropped` instead of deleting the file, preserving the context of why it was set aside.

## Findings outside your request

While working on your task, the agent may spot an unrelated bug, missing validation, or stale configuration nearby. Instead of expanding scope silently on the same branch, it records those observations under `## Follow-ups` in the change record and lists them once at handoff.

If you decide to tackle one of those items, simply ask for it; the agent treats it as a fresh, independent change with its own worktree and verification.

See [Documenting deployments](/team/deployments) to write `.workaholic/deployments.md` for your repository, and [What always needs your yes](/help/approval-reference) for the complete approval boundary table.
