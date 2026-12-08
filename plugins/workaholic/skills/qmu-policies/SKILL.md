---
name: qmu-policies
description: >-
  Discover and apply qmu's live engineering policies and design patterns from
  the unauthenticated qmu MCP server (https://mcp.qmu.co.jp/mcp). Use whenever
  scaffolding a project, designing architecture/UI/APIs/schemas, writing or
  refactoring code, writing tests, or planning deployment and operations.
---

# Live Policy Lookup via `qmu` MCP

No `qmu.co.jp` articles or policy catalogs are stored in this plugin. Always query `https://mcp.qmu.co.jp/mcp` on demand so you apply the current canonical standards rather than stale assumptions.

## Available Tools

Tools appear under the `qmu` MCP server namespace (Claude Code, Codex, Antigravity, OpenCode) or as `qmu_*` tools via the bundled Pi extension:

| Purpose | MCP Tool (`qmu` server) | Pi Extension Tool | Key Arguments |
| :--- | :--- | :--- | :--- |
| Search articles by keyword | `search_content` | `qmu_search_content` | `query` (string, EN or JA), `limit` (1–50, optional) |
| Read an article or index page | `get_article` | `qmu_get_article` | `collection`: `"docs"`, `path`: article path from `search_content` (or `"/en"` / `"/"`) |
| Inspect collection schema | `list_collections` | `qmu_list_collections` | `{}` |

## Retrieval Workflow

1. **Discover available standards**:
   - Read the root index (`get_article` with `{"collection": "docs", "path": "/en"}` or `"/"`) when you need an overview of published series, or call `search_content` with keywords matching the task (e.g., directory structure, coding standards, unit tests, API design, UI design, CI/CD).
2. **Read targeted articles**:
   - Call `get_article` with `{"collection": "docs", "path": "<path>"}` for each relevant path returned by `search_content`.
3. **Apply & cite**:
   - Follow the retrieved articles' goals and practices in your plan and implementation, and record the consulted `path`s in `.workaholic/` tickets when using the `ticket` workflow.
