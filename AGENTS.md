# Agent Instructions

This repository develops **`workaholic`**, [qmu](https://qmu.co.jp)'s multi-harness plugin for **Claude Code**, **OpenAI Codex**, **Antigravity**, **OpenCode**, and **Pi**.

## Design Rules

1. **Single source of truth via MCP**: Never commit mirrored policy copies or generated `outputs/` bundles. Engineering policies and design patterns are queried live from `https://mcp.qmu.co.jp/mcp` (`qmu` MCP server, no authentication required).
2. **Zero build step**: Edit [`plugins/workaholic/`](./plugins/workaholic/) and the root manifests directly. Keep all skills agent-neutral (no harness-specific path variables or shell-script wrappers).
3. **Lockstep metadata across all 5 harnesses**:
   - **Claude Code**: `.claude-plugin/marketplace.json`, `plugins/workaholic/.claude-plugin/plugin.json`
   - **OpenAI Codex**: `.agents/plugins/marketplace.json`, `plugins/workaholic/.codex-plugin/plugin.json`, `plugins/workaholic/.codex-plugin/mcp.json`
   - **Antigravity**: `plugins/workaholic/plugin.json`, `plugins/workaholic/mcp_config.json`, `plugins/workaholic/rules/AGENTS.md`, `plugins/workaholic/assets/logo.svg`
   - **OpenCode**: `package.json` (`main` / `exports` -> `plugins/workaholic/opencode/index.mjs`), `opencode.json`
   - **Pi**: `package.json` (`pi.skills`, `pi.extensions` -> `plugins/workaholic/pi/qmu-mcp.ts`, `peerDependencies.@sinclair/typebox = "*"`)
   - **Shared Skills**: `plugins/workaholic/skills/{qmu-policies,ticket,drive,story,ship}/SKILL.md`
4. **Worktree & `.workaholic/` discipline**:
   - Develop changes inside an isolated `git worktree` under `.worktrees/<slug>` on a `work/<slug>` branch and commit in logical, reviewable units.
   - Keep repository documentation and `.workaholic/` artifacts in **English**. Never generate `index.md` files under `.workaholic/` and never delete historical records.
5. **Validation**: Run `node scripts/validate.mjs` (and `agy plugin validate plugins/workaholic --strict` when `agy` is installed) before committing, and update `README.md` in the same change whenever behavior or structure changes.
