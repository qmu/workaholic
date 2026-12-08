# workaholic plugin

Single static plugin connecting coding agents (**Claude Code**, **OpenAI Codex**, **Antigravity**, **OpenCode**, **Pi**) to qmu's live engineering standards at `https://mcp.qmu.co.jp/mcp` without authentication, paired with lightweight `.workaholic/` change-history skills.

## Contents

- `.claude-plugin/plugin.json` — Claude Code manifest with inline Streamable HTTP `qmu` MCP server.
- `.codex-plugin/plugin.json` & `.codex-plugin/mcp.json` — OpenAI Codex manifest and Streamable HTTP `qmu` MCP server.
- `plugin.json`, `mcp_config.json`, `assets/logo.svg` — Antigravity manifest, remote `qmu` MCP server, and plugin icon.
- `opencode/index.mjs` — OpenCode `config` hook registering remote `qmu` MCP (`oauth: false`) and `./skills`.
- `pi/qmu-mcp.ts` — Pi TypeScript extension exposing `qmu_search_content`, `qmu_get_article`, and `qmu_list_collections` over HTTPS JSON-RPC.
- `rules/AGENTS.md` — Thin always-on router to live policies and the record contract (also injected by the OpenCode hook).
- `references/` — `schema.md` (the `.workaholic/` record contract) and `safety-gates.md` (worktree, secret scan, shell, commits).
- `skills/` — Portable Markdown skills: `qmu-policies`, `feedback`, `ticket`, `drive`, `story`, and `ship`.

All manifests here are generated from the repository's `plugin.spec.json` by `scripts/sync-manifests.mjs`; edit the spec, not the manifests.
