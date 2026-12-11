# How the agent works

When you ask for a change, you do not invoke workflow stages or manage branches yourself. The agent reads the `workaholic` manual, scales the process to the task, and brings decisions to you when they are ready. Questions and read-only work skip the process completely—the agent reads the codebase and answers. A typo fix gets a commit, not a change record or extra ceremony.

For other changes, the manual runs in five parts.

## 1. Listen

Before editing code, the agent reads the repository, runs `git worktree list`, and checks `.workaholic/changes/` for records with `status: active`. It asks only what the repository cannot answer and it should not guess—scope, contracts, or lasting trade-offs—together in one message before starting. Active work is resumed rather than duplicated, and a request containing several independently shippable changes is split and handled in turn.

Reading first avoids unnecessary back-and-forth, resuming in-flight work prevents duplicate branches, and splitting independent items keeps each review small.

## 2. Standards

Before design, implementation, testing, or operational decisions, the agent reads qmu's engineering policies live from the `qmu` MCP server (`search_content` and `get_article` on `collection: "docs"`, `/en` as index; `qmu_search_content` and `qmu_get_article` on Pi) and cites applied paths in the record or commit. If the server is unreachable, it tells you and continues.

Live lookups apply current standards without committing policy copies into repositories, while network outages do not block work.

## 3. Work

Your base checkout is never edited directly. Unless the repository names another location, the agent creates a worktree with `git worktree add -b work/<slug> .worktrees/<slug> <base>` and ignores `.worktrees/`. It uses WIP commits instead of `git stash`, because git shares the stash stack across worktrees. Commits are written in reviewable units (imperative subject, why, what changed, and how it was verified), checks are actually run and their observed output reported, and unrelated problems are left for `Follow-ups`.

This leaves your main working tree free while keeping diffs strictly scoped and verified.

## 4. Record

For any change a commit message cannot fully explain, the agent creates `.workaholic/changes/<YYYYMMDD-HHMMSS>-<slug>.md` when work starts, keeps it updated in the repository's documentation language, commits it on the branch, and reuses it as the pull request body. Finished or abandoned records are closed via `status`, never deleted. See [Records](/guide/records).

Recording decisions as they happen preserves context and removes the chore of writing a separate PR description.

## 5. Check in

When a decision becomes actionable—merging verified, secret-free commits, releasing or deploying after a merge, adjusting scope, or handing off follow-ups—the agent asks once with the evidence while continuing independent work. After an approved merge it removes its worktree and branch; after a deploy it reports the confirmation check it observed. See [Merge and deploy check-ins](/guide/check-ins).

You keep final authority over shared branches and deployments without supervising every step along the way.
