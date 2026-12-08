---
branch: work/v2-mcp-redesign
base: main
title: Revive Workaholic v2.0 around live qmu MCP and 5 coding-agent harnesses
created_at: 2026-12-08T09:45:00Z
tickets:
  - 20261208-183039-v2-mcp-multi-harness-redesign
---

# Revive Workaholic v2.0 around live qmu MCP and 5 coding-agent harnesses

## Overview
Rebuilds `workaholic` as a zero-build, multi-harness v2.0.0 plugin supporting **Claude Code**, **OpenAI Codex**, **Antigravity**, **OpenCode**, and **Pi**, reading live engineering policies and design patterns directly from `https://mcp.qmu.co.jp/mcp` without authentication and redesigning the `.workaholic/` knowledge workflow around clean Markdown skills and `git worktree` isolation.

## Motivation & Context
Previously, `workaholic` relied on an external sync controller to mirror `qmu.co.jp` policy articles into local Markdown copies, ran a build step (`scripts/build-plugins`) to rewrite Claude-specific `${CLAUDE_PLUGIN_ROOT}` script paths into committed `outputs/` bundles, and carried hundreds of shell scripts for autonomous Slack/routine loops and OKF `index.md` generation. Serving policies directly from `https://mcp.qmu.co.jp/mcp` eliminates sync lag and lets every coding harness share a single static source directory.

## Key Decisions & Trade-offs
- **Live MCP over mirrored files**: All harnesses connect to `https://mcp.qmu.co.jp/mcp` (`qmu`). For Pi (which favors TypeScript extensions over built-in MCP client config), `plugins/workaholic/pi/qmu-mcp.ts` calls the stateless JSON-RPC endpoint directly via `fetch()` with `MCP-Protocol-Version: 2025-11-25` and zero npm runtime dependencies.
- **Separate per-harness MCP manifests where schemas differ**: Antigravity's strict validator requires `mcp_config.json` without unknown `"type"` keys and warns on stray `.mcp.json` files at the plugin root. Placing Claude Code's config inline in `.claude-plugin/plugin.json` and Codex's in `.codex-plugin/mcp.json` lets all harnesses coexist in `plugins/workaholic/` with zero strict-validation warnings.
- **Conflict-free `.workaholic/` redesign**: Retained `tickets/`, `missions/`, `stories/`, `release-notes/`, and `terms/` (plus read-only historical records) while removing auto-generated `index.md` files and shell wrappers so concurrent git worktrees never hit synthetic index merge conflicts.

## Changes
1. **Legacy cleanup**: Removed `outputs/`, `scripts/build-plugins/`, legacy loop commands/hooks/scripts, mirrored policy directories, retired VitePress loop docs, and generated OKF `index.md` files.
2. **Multi-harness manifests & adapters**: Added lockstep v2.0.0 manifests and MCP integrations for Claude Code, OpenAI Codex, Antigravity, OpenCode (`opencode/index.mjs` + `opencode.json`), and Pi (`package.json` + `pi/qmu-mcp.ts`).
3. **Skills & rules**: Added `plugins/workaholic/rules/AGENTS.md` and five self-contained English skills (`qmu-policies`, `ticket`, `drive`, `story`, `ship`).
4. **Validation & CI**: Added `scripts/validate.mjs` (including runtime tests for OpenCode's `config` hook and Pi's MCP extension) and updated `.github/workflows/validate-plugins.yml` and `release.yml`.
5. **English documentation**: Rewrote `README.md`, `AGENTS.md`, `CLAUDE.md`, `plugins/workaholic/README.md`, and `.workaholic/README.md`.

## Verification
- `node scripts/validate.mjs` — passed all manifest, version, MCP URL, OpenCode hook, Pi TypeScript extension, rule size, and skill checks.
- `agy plugin validate plugins/workaholic --strict` — passed with 0 errors and 0 warnings (`skills 5 · rules 1 · mcpServers 1`).

## Follow-up & Concerns
- Merging to `main` will trigger `.github/workflows/release.yml` to tag and publish `v2.0.0`.
- Retired GitHub Actions secrets/routines from v1 (`CLOUDFLARE_*` for the retired loop docs site, scheduled external routines) are no longer referenced and can be cleaned up in repository/account settings at the operator's convenience.
