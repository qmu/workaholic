# Workaholic: qmu Standards & Repository-Native Workflows

This plugin connects your coding agent to live [qmu](https://qmu.co.jp) engineering standards via `https://mcp.qmu.co.jp/mcp` (MCP server `qmu`, no authentication required) and establishes lightweight, repository-native development records under `.workaholic/`.

## 1. Live Engineering Policies via MCP

No local policy hard copies exist. Always read canonical articles on demand via the `qmu` MCP server (`search_content`, `get_article` on `collection: "docs"`; in Pi: `qmu_search_content`, `qmu_get_article`) rather than assuming rules from memory:

- **Planning (`/planning`, `/en/planning`)** — domain terminology, modeling-driven requirements, accessibility, and AI-accessible interfaces.
- **Design (`/design`, `/en/design`)** — modeless and self-explanatory UI, modular-monolith-first and sacrificial architecture, auth procurement, defense in depth, data sovereignty, vendor neutrality, per-tenant databases, history structures, and REST-oriented APIs.
- **Implementation (`/implementation`, `/en/implementation`)** — standard directory layout, language coding standards, anti-corruption structures, schema-first persistence, real-thing unit/E2E testing, and observability.
- **Operation (`/operation`, `/en/operation`)** — CI/CD, safe delivery, incident investigation, and operational readiness.
- **Design Patterns (`/design-patterns`, `/en/design-patterns`)** — reusable modeling and layout patterns.

*(Articles under `/development` and `/safety` govern human working agreements and organizational ISMS controls; never treat plugin silence as proof of design or organizational compliance.)*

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
