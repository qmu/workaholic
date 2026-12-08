# Workaholic

Two always-on rules from the workaholic plugin.

1. **Live policies**: before architectural, design, implementation, testing, or operational decisions, look up qmu's engineering policies through the `qmu` MCP server (`search_content`, `get_article` with `collection: "docs"`; Pi: `qmu_search_content`, `qmu_get_article`). Nothing is cached in this plugin. See the `qmu-policies` skill.
2. **Repository records**: keep intent, decisions, and verification evidence under `.workaholic/` as defined in [references/schema.md](../references/schema.md), and work inside isolated worktrees as defined in [references/safety-gates.md](../references/safety-gates.md).

Workflow skills: `ticket` (plan) -> `drive` (implement) -> `story` (pull request) -> `ship` (release). Use `feedback` to park out-of-scope findings at any step.
