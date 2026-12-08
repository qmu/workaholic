# `.workaholic/` Knowledge Directory

`.workaholic/` stores structured development history in plain Markdown alongside the code so every `git clone` carries intent, decisions, verification evidence, and release context.

## Contract

The record formats, writers, and read scopes are defined once in [`plugins/workaholic/references/schema.md`](../plugins/workaholic/references/schema.md). This file only classifies the directories of this repository.

## Directory Classification (v2.1+)

| Directory | State | Notes |
| :--- | :--- | :--- |
| `tickets/` | Active | `todo/` queue; `archive/<branch-slug>/` history (older entries may use v1 frontmatter). |
| `missions/` | Active | `active/<slug>.md`; `archive/` holds both v2 `<slug>.md` and v1 `<slug>/mission.md` layouts. |
| `feedbacks/todo/`, `feedbacks/archive/` | Active | Parked findings written by the `feedback` skill. |
| `feedbacks/*.md` (loose files) | Frozen v1 | 778 v1 feedback records; read by targeted search only. |
| `stories/` | Active | Branch narratives. |
| `release-notes/` | Active | Release summaries. |
| `deployments/` | Active | Delivery target catalog read by `ship`. |
| `terms/` | Active | Domain glossary. |
| `scan-allow` | Active | Secret-scan allowlist (see `references/safety-gates.md`). |
| `strategies/`, `trips/` | Frozen v1 | Never written by v2. |

## Design Rules

- **No generated `index.md` files**: Files are discovered directly via directory listing and search so concurrent branches never collide on shared index files.
- **Knowledge is never deleted**: frozen v1 records stay in place, unmodified, as searchable history; moving them would break their cross-links and `git blame`.
- **English artifacts**: Write `.workaholic/` documents in clear, composable English Markdown.
