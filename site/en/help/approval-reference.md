# What always needs your yes

This one-page reference summarizes where the agent acts on its own and where it is strictly required to stop and ask for your approval.

## What the agent does autonomously

Inside your local repository, the agent carries out non-destructive development steps without interrupting you:

| Operation | Scope and boundary |
| --- | --- |
| Reading files and Git state | Inspecting repository code, config, `git worktree list`, and `.workaholic/` files |
| Querying qmu engineering policies | Sending search keywords and article paths to `https://handbook.qmu.co.jp/mcp` |
| Creating an isolated worktree | Running `git worktree add` under `.worktrees/<slug>` on `work/<slug>` with `.worktrees/` ignored |
| Editing and running checks | Modifying files inside the worktree and executing tests, type checks, linters, or builds |
| Committing and recording on the work branch | Creating commits on `work/<slug>` and maintaining `.workaholic/changes/` files |
| Pull requests and merging | Pushing `work/<slug>`, opening a pull request, having a fresh agent review it, and merging once required checks pass; never bypassing branch protection |

## Five actions that always require your yes

The agent never performs any of the following five actions unless you answer yes to a question naming both the action and its target, or provide a standing instruction that explicitly covers both:

| Protected action | Example target named in the question | Follow-through once approved |
| --- | --- | --- |
| Pushing to the base outside a pull request | Remote and base branch (for example, pushing `main` to `origin`) | Pushes the named base branch directly |
| Tagging or publishing a release | Release version or Git tag and publication target | Creates the tag or publishes the release |
| Deploying | Version or SHA, target environment, trigger, confirmation check, and rollback | Runs the deployment, executes the confirmation check, and reports what it observed |
| Destructive operations | Specific file deletion, hard reset, force operation, or data removal target | Executes only the approved operation on the named target |
| Adding to `.workaholic/scan-allow` | Exact path to exempt from secret inspection and why it is safe | Appends the path to `.workaholic/scan-allow` and commits the update |

When merging into the base branch triggers a release or deployment automatically, the agent asks the release or deploy question before merging.

## Standing instructions

Instead of answering at each check-in, you can pre-authorize an action in your prompt or project instructions — provided your instruction explicitly names both the action and the target:

| Standing instruction | How the agent treats it |
| --- | --- |
| `Once the pull request is merged, deploy main to staging` | Names both the action and the target (`staging`), so the agent deploys after each merge without asking |
| `Go ahead and take care of everything end to end` | Names neither specific actions nor targets, so the agent still stops and asks before deploying or releasing |

For the exact details presented at each gate, see [Pull requests and merging](/usage/merge-check-in) and [Release and deploy check-ins](/usage/deploy-check-in).
