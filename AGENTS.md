# Agent Instructions

This repository develops **`workaholic`**, [qmu](https://qmu.co.jp)'s multi-harness plugin for **Claude Code**, **OpenAI Codex**, **Antigravity**, **OpenCode**, and **Pi**.

## Design Rules

1. **Single source of truth via MCP**: Never commit mirrored policy copies or generated `outputs/` bundles. Engineering policies and design patterns are queried live from `https://mcp.qmu.co.jp/mcp` (`qmu` MCP server, no authentication required).
2. **Zero install-time build**: Edit [`plugins/workaholic/`](./plugins/workaholic/) directly. Keep skills agent-neutral (no harness-specific path variables or shell-script wrappers), each `SKILL.md` under 4 KB, with shared detail in `plugins/workaholic/references/`.
3. **Single-source metadata**: [`plugin.spec.json`](./plugin.spec.json) holds the name, version, description, MCP server, and skill list. `node scripts/sync-manifests.mjs` writes the committed projections for all 5 harnesses (Claude Code and Codex marketplaces and manifests, Antigravity `plugin.json` / `mcp_config.json`, `opencode.json`, shared `package.json` fields) and stamps the MCP constants into `plugins/workaholic/opencode/index.mjs` and `plugins/workaholic/pi/qmu-mcp.ts`. Never hand-edit a projection.
   - **Layers**: L1 policy access (`qmu` MCP, `qmu-policies`) and L2 record contract (`references/`) depend on nothing; L3 workflow skills link to L1 and L2; L4 harness projections are generated.
   - **Scope**: unattended loops, Slack delivery, and scheduling stay out of this plugin.
4. **Worktree & `.workaholic/` discipline**:
   - Develop changes inside an isolated `git worktree` under `.worktrees/<slug>` on a `work/<slug>` branch and commit in logical, reviewable units.
   - Keep repository documentation and `.workaholic/` artifacts in **English**. Never generate `index.md` files under `.workaholic/` and never delete historical records.
5. **Validation**: Run `node scripts/validate.mjs` (and `agy plugin validate plugins/workaholic --strict` when `agy` is installed) before committing, and update `README.md` in the same change whenever behavior or structure changes.
