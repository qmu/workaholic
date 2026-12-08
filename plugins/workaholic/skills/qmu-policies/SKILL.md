---
name: qmu-policies
description: >-
  Discover and apply qmu's live engineering policies and design patterns from
  the unauthenticated qmu MCP server (https://mcp.qmu.co.jp/mcp). Use whenever
  scaffolding a project, designing architecture/UI/APIs/schemas, writing or
  refactoring code, writing tests, or planning deployment and operations.
---

# Live Policy Lookup (`qmu-policies`)

No qmu articles are stored in this plugin; always read the current canonical text.

| Purpose | `qmu` MCP tool | Pi tool | Arguments |
| :--- | :--- | :--- | :--- |
| Search | `search_content` | `qmu_search_content` | `query` (EN or JA), `limit` 1-50 |
| Read | `get_article` | `qmu_get_article` | `collection: "docs"`, `path` |
| Schema | `list_collections` | `qmu_list_collections` | `{}` |

1. **Discover**: `search_content` with task keywords (directory structure, unit tests, API design, CI/CD), or read the index with `get_article` path `/en`.
2. **Read**: `get_article` for each relevant path.
3. **Apply and cite**: follow the articles in plan and code, and list the consulted paths under `## Applicable Policies` when writing a ticket.
