---
name: qmu-policies
description: >-
  Consult and apply qmu's live engineering policies (planning, design,
  implementation, operation) and design patterns from the unauthenticated qmu
  MCP server (https://mcp.qmu.co.jp/mcp). Use whenever scaffolding a project,
  designing UI/API/database/security architecture, writing or refactoring code,
  writing tests, or planning deployment and operations.
---

# qmu Engineering Policies & Design Patterns

Canonical qmu standards are published on [qmu.co.jp](https://qmu.co.jp) and served live over MCP at `https://mcp.qmu.co.jp/mcp` without authentication. Read policies on demand from the MCP tools rather than assuming rules from memory.

## Available Tools

Depending on the harness, tools are exposed under the `qmu` MCP server namespace (Claude Code, Codex, Antigravity, OpenCode) or as `qmu_*` tools via the bundled Pi extension:

| Purpose | MCP Tool (`qmu` server) | Pi Extension Tool | Key Arguments |
| :--- | :--- | :--- | :--- |
| Search articles by keyword | `search_content` | `qmu_search_content` | `query` (string, EN or JA), `limit` (1–50, optional) |
| Read full article or pillar index | `get_article` | `qmu_get_article` | `collection`: `"docs"`, `path`: e.g. `"/en/design"` or `"/implementation/test"` |
| Inspect collection schema | `list_collections` | `qmu_list_collections` | `{}` |

## Entry Points (`collection: "docs"`)

Articles are published in both English (`/en/<pillar>/<slug>`) and Japanese (`/<pillar>/<slug>`). Reading a pillar root path returns the full overview and section headings for that series:

| Series | English Path | Japanese Path | When to Consult |
| :--- | :--- | :--- | :--- |
| **Site Index** | `/en` | `/` | Discovering all policy pillars, design patterns, and research notes |
| **Planning (企画)** | `/en/planning` | `/planning` | Domain glossary/terminology, requirement modeling, accessibility, AI-accessible interfaces |
| **Design (設計)** | `/en/design` | `/design` | UI/UX (modeless, self-explanatory, no dark patterns), modular monolith vs. distributed systems, auth/access control, multi-tenancy, history structures, REST APIs, external dependencies |
| **Implementation (実装)** | `/en/implementation` | `/implementation` | Standard directory structure, language coding standards, anti-corruption layers, schema-first persistence, unit/E2E testing, observability |
| **Operation (運用)** | `/en/operation` | `/operation` | CI/CD, safe delivery, production investigation, operational readiness |
| **Design Patterns** | `/en/design-patterns` | `/design-patterns` | Knowledge meta-modeling, horizontal layout system, and reference patterns |

*(Articles under `/en/development` (`/development`) and `/en/safety` (`/safety`) cover human working agreements and ISMS controls and can be read when requested.)*

## Retrieval Workflow

1. **Identify touched pillars**: Before scaffolding directories, selecting dependencies, designing screens/APIs/schemas, or implementing code and tests, identify which series apply.
   - Always check standard directory layout (`/en/implementation/directory-structure`) when creating new modules/projects, and search for the target language's coding standards and unit-testing policy (`/en/implementation/test`).
2. **Search first**: Call `search_content` (e.g. `{"query": "coding standards", "limit": 10}`) to locate relevant article `path`s and preview their `headings`.
3. **Read targeted articles**: Call `get_article` with `{"collection": "docs", "path": "<path>"}` for the articles that touch your task, and ground your plan and code in their stated **Goal**, **Responsibility**, and **Concrete Practices**.
