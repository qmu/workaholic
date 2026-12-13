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

## Six actions that always require your yes

The agent never performs any of the following six actions unless you answer yes to a question naming both the action and its target, or provide a standing instruction that explicitly covers both:

| Protected action | Example target named in the question | Follow-through once approved |
| --- | --- | --- |
| Pushing to a remote | Remote and branch (for example, pushing `work/add-filter` to `origin`) | Pushes to the named remote and opens a pull request if requested |
| Merging into the base branch | Target base branch (for example, merging into `main`) | Merges the work branch, then removes `.worktrees/<slug>` and `work/<slug>` |
| Tagging or publishing a release | Release version or Git tag and publication target | Creates the tag or publishes the release |
| Deploying | Version or SHA, target environment, trigger, confirmation check, and rollback | Runs the deployment, executes the confirmation check, and reports what it observed |
| Destructive operations | Specific file deletion, hard reset, force operation, or data removal target | Executes only the approved operation on the named target |
| Adding to `.workaholic/scan-allow` | Exact path to exempt from secret inspection and why it is safe | Appends the path to `.workaholic/scan-allow` and commits the update |

When merging into the base branch triggers deployment automatically, the agent combines the merge and deploy approvals into a single question before merging.

## Standing instructions

Instead of answering at each check-in, you can pre-authorize an action in your prompt or project instructions — provided your instruction explicitly names both the action and the target:

| Standing instruction | How the agent treats it |
| --- | --- |
| `Once checks pass, push work/* branches to origin and open a pull request against main` | Names both actions and targets (`origin` and `main`), so the agent executes them when checks pass |
| `Go ahead and take care of everything end to end` | Names neither specific actions nor targets, so the agent still stops and asks before pushing, merging, or deploying |

For the exact details presented at each gate, see [The merge check-in](/usage/merge-check-in) and [Release and deploy check-ins](/usage/deploy-check-in).
