# `.workaholic/` Knowledge Directory

`.workaholic/` stores structured development history in plain Markdown alongside the code so every `git clone` carries intent, decisions, verification evidence, and release context.

## Active Areas (v2.0+)

| Directory | Written By | Purpose |
| :--- | :--- | :--- |
| `tickets/todo/<YYYYMMDD-HHMMSS>-<slug>.md` | `ticket` | Queued, bounded execution units with upfront decisions, applicable `qmu` MCP policy paths, and verification criteria. |
| `tickets/archive/<branch-slug>/<file>.md` | `drive` | Completed (`status: done`) or dropped (`status: abandoned`) tickets moved on the executing branch with a recorded `## Result`. |
| `missions/active/<slug>.md` | `ticket`, `drive` | Optional epic-level plan grouping **2 or more** tickets under shared completion criteria and pre-answered human decisions. |
| `missions/archive/<slug>.md` | `drive` | Completed or closed missions preserved with their changelog. |
| `stories/<branch-slug>.md` | `story` | Branch-level narrative synthesized from archived tickets and `git log`, used as the Pull Request description. |
| `release-notes/<version-or-branch>.md` | `ship` | User/operator-facing release summary and deployment verification plan. |
| `terms/*.md` | developers / agents | Project domain glossary entries. |

## Design Rules

- **No generated `index.md` files**: Files are discovered directly via directory listing and search so concurrent branches never collide on shared index files.
- **Knowledge is never deleted**: Legacy directories from v1 (`feedbacks/`, `strategies/`, `deployments/`, `trips/`, and older archived tickets/missions/stories) remain intact as searchable institutional history.
- **English artifacts**: Write `.workaholic/` documents in clear, composable English Markdown.
