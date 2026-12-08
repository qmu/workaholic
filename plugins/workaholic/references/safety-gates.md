# Safety Gates

Checks every workflow skill applies. Skills link here instead of restating them.

## Worktree Isolation

- Implement in a dedicated worktree, never on the base checkout: `git worktree add -b work/<slug> .worktrees/<slug> <base>`.
- Ensure `.worktrees/` is ignored (`.gitignore` or `.git/info/exclude`).
- Before claiming work, check `git worktree list` and unmerged `work/*` branches so the same unit is not driven twice.
- Never use bare `git stash`; the stash stack is shared across worktrees. Use a temporary WIP commit instead.

## Secret Scan

- Before a story or release, scan `git diff <base>...HEAD` for tokens, private keys, credentials, and client-confidential identifiers.
- `.workaholic/scan-allow` lists paths exempt from the scan (fixtures, pattern documentation): one git pathspec glob per line, with a `#` comment saying why. Keep it surgical; adding a line needs a reason in the same commit.
- A real finding halts the workflow; never bypass it.

## Shell Hygiene

- Use non-interactive flags; no `-i` modes.
- Shells may set `noclobber`: overwrite with `>|`, or write to fresh, run-unique file names.
- Never run production deployments without an explicit instruction from the developer.

## Commits

- Commit in reviewable units with structured English messages: an imperative subject, then **Motivation**, **Changes**, **Verification** (reference the ticket id).
- Do not squash or rewrite history only to tidy it.
