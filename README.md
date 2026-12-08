# Workaholic

**Workaholic** is [qmu](https://qmu.co.jp)'s multi-harness coding-agent plugin. It connects **Claude Code**, **OpenAI Codex**, **Antigravity**, **OpenCode**, and **Pi** directly to qmu's live engineering standards at [`https://mcp.qmu.co.jp/mcp`](https://mcp.qmu.co.jp/mcp) without authentication, and provides a lightweight, git-worktree-based workflow for recording structured change history under [`.workaholic/`](./.workaholic/README.md).

There are no mirrored policy hard copies, no sync repositories, and no `outputs/` build step — a single static directory tree under [`plugins/workaholic/`](./plugins/workaholic/) serves every supported harness.

---

## Installation

### 1. Claude Code

```bash
claude
/plugin marketplace add qmu/workaholic
```

Enabling `workaholic` registers the Streamable HTTP `qmu` MCP server (`https://mcp.qmu.co.jp/mcp`) and the five workflow skills.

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

Add the plugin to your project or global `opencode.json` (`~/.config/opencode/opencode.json`). Its `config` hook automatically registers the unauthenticated remote `qmu` MCP server (`oauth: false`) and the plugin's `skills/` directory:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "plugin": [
    "github:qmu/workaholic"
  ]
}
```

Alternatively, configure `mcp.qmu` directly as shown in [`opencode.json`](./opencode.json) and install the skills via `npx skills add qmu/workaholic`.

### 5. Pi (`pi.dev`)

```bash
pi install git:github.com/qmu/workaholic
```

Pi reads the `pi` field in [`package.json`](./package.json), loading all skills and [`plugins/workaholic/pi/qmu-mcp.ts`](./plugins/workaholic/pi/qmu-mcp.ts), which registers `qmu_search_content`, `qmu_get_article`, and `qmu_list_collections` over direct HTTPS JSON-RPC with zero external MCP bridge or runtime npm dependencies.

---

## Live Engineering Standards (`qmu` MCP)

Canonical articles published on [qmu.co.jp](https://qmu.co.jp) are queried on demand from `https://mcp.qmu.co.jp/mcp` (`collection: "docs"`) in both English (`/en/<series>/<slug>`) and Japanese (`/<series>/<slug>`):

| Tool (`qmu` MCP / Pi Extension) | Description | Arguments |
| :--- | :--- | :--- |
| `search_content` / `qmu_search_content` | Search published policies and design patterns | `query` (string), `limit` (1–50, optional) |
| `get_article` / `qmu_get_article` | Read a full article or series overview by path | `collection`: `"docs"`, `path`: e.g. `"/en/design"` or `"/en/implementation/test"` |
| `list_collections` / `qmu_list_collections` | List content collections and schemas | `{}` |

Agents apply the four engineering pillars — **Planning** (`/en/planning`), **Design** (`/en/design`), **Implementation** (`/en/implementation`), and **Operation** (`/en/operation`) — alongside **Design Patterns** (`/en/design-patterns`).

---

## Skills & `.workaholic/` Workflow

Workaholic keeps change intent, architectural decisions, and verification evidence in structured Markdown inside `.workaholic/` so every `git clone` contains both the code and the reasoning behind it.

| Skill | Purpose | Primary `.workaholic/` Artifacts |
| :--- | :--- | :--- |
| **`qmu-policies`** | Search and apply live qmu engineering policies and design patterns via MCP | — (read-only MCP lookup) |
| **`ticket`** | Clarify human judgment points upfront and plan a bounded ticket (or a ≥2-ticket mission) | `tickets/todo/<ts>-<slug>.md`, `missions/active/<slug>.md` |
| **`drive`** | Execute queued tickets inside an isolated `git worktree`, verify checks, archive completed tickets, and commit in reviewable units | `tickets/archive/<branch-slug>/<ts>-<slug>.md`, `missions/archive/<slug>.md` |
| **`story`** | Synthesize a branch narrative from archived tickets and `git log`, run pre-PR safety checks, and open/update a Pull Request | `stories/<branch-slug>.md` |
| **`ship`** | Draft a release note and deployment verification plan, check release gates, and merge/tag when authorized | `release-notes/<version-or-branch>.md` |

### Core Design Principles

1. **Judgment before execution**: Ambiguities and scope boundaries are settled while writing a ticket or mission and recorded in `## Decisions`, allowing execution runs to proceed without stalling on preventable questions.
2. **Worktree isolation**: Implementation runs inside dedicated `git worktree` checkouts (e.g., `.worktrees/<slug>` on branch `work/<slug>`), keeping the primary checkout clean and enabling parallel work across independent units.
3. **Conflict-free repository records**: `.workaholic/` uses plain Markdown files discovered via directory listing and search — no auto-generated `index.md` files that cause merge conflicts across branches. Historical artifacts are never deleted.
4. **Structured commits without history cosmetics**: Commits are written at reviewable granularity with AI-generated structured messages (motivation, changes, verification) rather than squashing away useful engineering context.

---

## Repository Layout

```text
.
├── .agents/plugins/marketplace.json          # OpenAI Codex marketplace catalog
├── .claude-plugin/marketplace.json           # Claude Code & Agent Skills catalog
├── .workaholic/                              # Repository change-history & knowledge records
├── opencode.json                             # OpenCode reference configuration
├── package.json                              # OpenCode plugin entrypoint + Pi package manifest
├── plugins/
│   └── workaholic/
│       ├── .claude-plugin/plugin.json        # Claude Code manifest (inline qmu MCP)
│       ├── .codex-plugin/plugin.json         # OpenAI Codex manifest
│       ├── .codex-plugin/mcp.json            # OpenAI Codex MCP configuration
│       ├── plugin.json                       # Antigravity manifest
│       ├── mcp_config.json                   # Antigravity MCP configuration
│       ├── assets/logo.svg                   # Plugin icon
│       ├── opencode/index.mjs                # OpenCode config-hook plugin
│       ├── pi/qmu-mcp.ts                     # Pi TypeScript tool extension
│       ├── rules/AGENTS.md                   # Always-on policy & .workaholic/ rule
│       └── skills/
│           ├── qmu-policies/SKILL.md
│           ├── ticket/SKILL.md
│           ├── drive/SKILL.md
│           ├── story/SKILL.md
│           └── ship/SKILL.md
└── scripts/
    ├── release-preflight.mjs                 # Release version monotonicity check
    └── validate.mjs                          # Hermetic multi-harness validation suite
```

## Validation

```bash
node scripts/validate.mjs
```
