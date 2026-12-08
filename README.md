# Workaholic

**Workaholic** is [qmu](https://qmu.co.jp)'s multi-harness coding-agent plugin. It connects **Claude Code**, **OpenAI Codex**, **Antigravity**, **OpenCode**, and **Pi** directly to qmu's live engineering standards at [`https://mcp.qmu.co.jp/mcp`](https://mcp.qmu.co.jp/mcp) without authentication, and provides a lightweight, git-worktree-based workflow for recording structured change history under [`.workaholic/`](./.workaholic/README.md).

There are no mirrored policy hard copies, no sync repositories, and no install-time build — a single static directory tree under [`plugins/workaholic/`](./plugins/workaholic/) serves every supported harness, and every harness manifest is a committed projection of [`plugin.spec.json`](./plugin.spec.json).

---

## Installation

### 1. Claude Code

```bash
claude
/plugin marketplace add qmu/workaholic
```

Enabling `workaholic` registers the Streamable HTTP `qmu` MCP server (`https://mcp.qmu.co.jp/mcp`) and the six workflow skills.

### 2. OpenAI Codex

```bash
codex plugin marketplace add qmu/workaholic --ref main
codex plugin add workaholic@workaholic
```

Codex reads [`.agents/plugins/marketplace.json`](./.agents/plugins/marketplace.json) and [`plugins/workaholic/.codex-plugin/plugin.json`](./plugins/workaholic/.codex-plugin/plugin.json), loading `skills/` and the `qmu` MCP server.

### 3. Antigravity (`agy` / Antigravity IDE / Antigravity 2.0)

```bash
git clone https://github.com/qmu/workaholic.git
agy plugin install ./workaholic/plugins/workaholic
```

Antigravity loads [`plugin.json`](./plugins/workaholic/plugin.json), [`mcp_config.json`](./plugins/workaholic/mcp_config.json), [`rules/AGENTS.md`](./plugins/workaholic/rules/AGENTS.md), and `skills/*`.

### 4. OpenCode

Add the plugin to your project or global `opencode.json` (`~/.config/opencode/opencode.json`). On OpenCode 2.x its `setup` registers the unauthenticated remote `qmu` MCP server (`oauth: false`) and the six skills; on OpenCode 1.x its `config` hook does the same and also adds `rules/AGENTS.md` as an always-on instruction:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "plugin": [
    "github:qmu/workaholic"
  ]
}
```

Alternatively, copy the plugin-free OpenCode 2.x configuration in [`opencode.json`](./opencode.json) (`mcp.servers.qmu`, `skills`, and `instructions` for the always-on rules), adjusting the paths to your checkout.

### 5. Pi (`pi.dev`)

```bash
pi install git:github.com/qmu/workaholic
```

Pi reads the `pi` field in [`package.json`](./package.json), loading all skills and [`plugins/workaholic/pi/qmu-mcp.ts`](./plugins/workaholic/pi/qmu-mcp.ts), which registers `qmu_search_content`, `qmu_get_article`, and `qmu_list_collections` over direct HTTPS JSON-RPC with zero external MCP bridge or runtime npm dependencies.

### Upgrading from v1

v1 (`1.0.x`) shipped about 40 skills, shell hooks, and unattended Slack loops (`watch`, `implement`, `specificate`, `moderate`, `propose`). v2 keeps only the interactive workflow; the loops are not part of this plugin. If your harness still shows v1 skills, it is serving a cached or separately distributed copy:

| Harness | Refresh |
| :--- | :--- |
| Claude Code | `/plugin marketplace update workaholic`, then `/plugin update workaholic@workaholic`; remove any organization-synced v1 copy |
| Codex | re-run the install commands above to refresh the marketplace and plugin |
| Antigravity | `git -C workaholic pull && agy plugin install ./workaholic/plugins/workaholic` |
| OpenCode | refresh the cached `github:qmu/workaholic` plugin |
| Pi | re-run `pi install git:github.com/qmu/workaholic` |

To pin a release, install from a tag (for example `--ref v2.1.0`) instead of `main`.

---

## Live Engineering Standards (`qmu` MCP)

Canonical articles published on [qmu.co.jp](https://qmu.co.jp) are queried live on demand from `https://mcp.qmu.co.jp/mcp` (`collection: "docs"`) rather than duplicated in this repository:

| Tool (`qmu` MCP / Pi Extension) | Description | Arguments |
| :--- | :--- | :--- |
| `search_content` / `qmu_search_content` | Search published articles by keyword | `query` (string), `limit` (1–50, optional) |
| `get_article` / `qmu_get_article` | Read a full article or root/series index by path | `collection`: `"docs"`, `path`: e.g. `"/en"` or `"/"` |
| `list_collections` / `qmu_list_collections` | List content collections and schemas | `{}` |

---

## Skills & `.workaholic/` Workflow

Workaholic keeps change intent, architectural decisions, and verification evidence in structured Markdown inside `.workaholic/` so every `git clone` contains both the code and the reasoning behind it. The record formats are defined once in [`references/schema.md`](./plugins/workaholic/references/schema.md); the worktree, secret-scan, and commit gates in [`references/safety-gates.md`](./plugins/workaholic/references/safety-gates.md).

| Skill | Purpose | Primary `.workaholic/` Artifacts |
| :--- | :--- | :--- |
| **`qmu-policies`** | Search and apply live qmu engineering policies and design patterns via MCP | — (read-only MCP lookup) |
| **`feedback`** | Park an out-of-scope finding without derailing the current ticket | `feedbacks/todo/<ts>-<slug>.md` |
| **`ticket`** | Clarify human judgment points upfront, plan a bounded ticket (or a ≥2-ticket mission), and triage parked feedback | `tickets/todo/<ts>-<slug>.md`, `missions/active/<slug>.md` |
| **`drive`** | Execute queued tickets inside an isolated `git worktree`, verify checks, archive completed tickets, and commit in reviewable units | `tickets/archive/<branch-slug>/<ts>-<slug>.md`, `missions/archive/<slug>.md` |
| **`story`** | Synthesize a branch narrative from archived tickets and `git log`, run pre-PR safety checks, and open/update a Pull Request | `stories/<branch-slug>.md` |
| **`ship`** | Draft a release note and deployment verification plan, check release gates, and merge/tag when authorized | `release-notes/<version-or-branch>.md` |

### Core Design Principles

1. **Judgment before execution**: Ambiguities and scope boundaries are settled while writing a ticket or mission and recorded in `## Decisions`, allowing execution runs to proceed without stalling on preventable questions.
2. **Worktree isolation**: Implementation runs inside dedicated `git worktree` checkouts (e.g., `.worktrees/<slug>` on branch `work/<slug>`), keeping the primary checkout clean and enabling parallel work across independent units.
3. **Conflict-free repository records**: `.workaholic/` uses plain Markdown files discovered via directory listing and search — no auto-generated `index.md` files that cause merge conflicts across branches. Historical artifacts are never deleted.
4. **Structured commits without history cosmetics**: Commits are written at reviewable granularity with AI-generated structured messages (motivation, changes, verification) rather than squashing away useful engineering context.

---

## Architecture

| Layer | Contents | Depends on |
| :--- | :--- | :--- |
| L1 Policy access | `qmu` MCP server, `qmu-policies` skill | — |
| L2 Record contract | `references/schema.md`, `references/safety-gates.md` | — |
| L3 Workflow skills | `feedback`, `ticket`, `drive`, `story`, `ship` | L1, L2 (by relative link) |
| L4 Harness projections | manifests, `opencode/index.mjs`, `pi/qmu-mcp.ts`, `rules/AGENTS.md` | generated from `plugin.spec.json` |

## Repository Layout

```text
.
├── plugin.spec.json                          # Single source: metadata, MCP server, skill list
├── .agents/plugins/marketplace.json          # [generated] OpenAI Codex marketplace catalog
├── .claude-plugin/marketplace.json           # [generated] Claude Code marketplace catalog
├── .workaholic/                              # Repository change-history & knowledge records
├── opencode.json                             # [generated] OpenCode reference configuration
├── package.json                              # [shared fields generated] OpenCode entry + Pi manifest
├── plugins/
│   └── workaholic/
│       ├── .claude-plugin/plugin.json        # [generated] Claude Code manifest (inline qmu MCP)
│       ├── .codex-plugin/{plugin,mcp}.json   # [generated] OpenAI Codex manifest and MCP config
│       ├── plugin.json, mcp_config.json      # [generated] Antigravity manifest and MCP config
│       ├── assets/logo.svg                   # Plugin icon
│       ├── opencode/index.mjs                # OpenCode config hook (MCP URL stamped)
│       ├── pi/qmu-mcp.ts                     # Pi tool extension (MCP constants stamped)
│       ├── rules/AGENTS.md                   # Thin always-on router to L1 and L2
│       ├── references/                       # L2: schema.md, safety-gates.md
│       └── skills/                           # L1/L3: qmu-policies, feedback, ticket, drive, story, ship
└── scripts/
    ├── sync-manifests.mjs                    # Projects plugin.spec.json (--check reports drift)
    ├── release-preflight.mjs                 # Release version monotonicity check
    └── validate.mjs                          # Hermetic multi-harness validation suite
```

## Changing Metadata

Edit `plugin.spec.json` (version, description, MCP URL, skills), run `node scripts/sync-manifests.mjs`, and commit the projections with it. Never hand-edit a generated file; `validate.mjs` fails on drift.

## Validation

```bash
node scripts/validate.mjs
```
