---
name: story
description: >-
  Synthesize .workaholic/stories/<branch-slug>.md from archived tickets and git
  history, run pre-PR safety checks, and open or update the pull request. Use
  when preparing a branch for review or merge.
---

# Branch Story (`story`)

1. Read the **Story** template in [schema.md](../../references/schema.md) and the Secret Scan in [safety-gates.md](../../references/safety-gates.md).
2. **Gather**: current and base branch, `git log <base>..HEAD`, `git diff --stat <base>...HEAD`, `tickets/archive/<branch-slug>/`, any referenced mission, and open feedback found on this branch.
3. **Gate**: run the secret scan; confirm verification passed and the tree has no stray files. A real finding halts.
4. **Write** `stories/<branch-slug>.md`; list open feedback from this branch under `## Follow-up & Concerns`.
5. **Publish** when asked: commit the story, push, and create or update the PR (`gh pr create` / `gh pr edit`) with the story as the body.
