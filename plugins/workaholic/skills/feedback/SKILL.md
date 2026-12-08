---
name: feedback
description: >-
  Park an out-of-scope finding (bug, insight, or technical debt) as
  .workaholic/feedbacks/todo/<ts>-<slug>.md without derailing the current task,
  or list open findings. Use when you notice something worth fixing that the
  current ticket does not cover.
---

# Park a Finding (`feedback`)

Record the observation now, keep the current worktree on its ticket, and let `ticket` triage it later.

1. Read the **Feedback** template and the active areas in [schema.md](../../references/schema.md).
2. Check `.workaholic/feedbacks/todo/` with a targeted search so the same finding is not filed twice.
3. Write `.workaholic/feedbacks/todo/<YYYYMMDD-HHMMSS>-<slug>.md` with `status: open`, the `kind`, the branch it was `found_in`, and concrete evidence (paths, commands, output).
4. Commit it with the current work or as its own small commit; do not start fixing it in this branch.

To list open findings, list `.workaholic/feedbacks/todo/` and summarize each file's title and `kind`.
