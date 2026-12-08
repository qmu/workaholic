# Workaholic: qmu MCP & Repository-Native Workflows

This plugin connects your coding agent to [qmu](https://qmu.co.jp)'s live knowledge base via `https://mcp.qmu.co.jp/mcp` (MCP server `qmu`, no authentication required) and establishes lightweight, repository-native development records under `.workaholic/`.

## 1. Live Engineering Standards via MCP

This repository intentionally stores no copies or summaries of `qmu.co.jp` articles. Always discover and read relevant engineering policies and design patterns live through the `qmu` MCP server (`search_content`, `get_article` on `collection: "docs"`; in Pi: `qmu_search_content`, `qmu_get_article`) before making architectural, design, implementation, testing, or operational decisions.

## 2. Repository Knowledge & Worktree Discipline (`.workaholic/`)

Keep change intent, decisions, and verification evidence in structured Markdown inside `.workaholic/` so `git clone` carries both code and rationale:

- `tickets/todo/` & `tickets/archive/<branch-slug>/` — bounded execution units before and after implementation.
- `missions/active/` & `missions/archive/` — optional multi-ticket plans (2+ tickets) with upfront human decisions and completion criteria.
- `stories/<branch-slug>.md` — branch narrative derived from archived tickets and `git log` for pull requests.
- `release-notes/<version-or-branch>.md` — release summaries and deployment verification plans.
- `terms/` — optional project domain glossary.

**Core operating rules:**
- Do **not** generate `index.md` files under `.workaholic/` (discover files via directory listing/search to avoid merge conflicts), and never delete historical `.workaholic/` artifacts.
- Isolate implementation work in dedicated `git worktree` checkouts (e.g., `.worktrees/<slug>` on branch `work/<slug>`) rather than mutating `main`.
- Commit in normalized, reviewable units with AI-generated structured messages (motivation, changes, verification); do not squash or rewrite history merely for appearance.
