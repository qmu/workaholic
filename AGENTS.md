# Agent Instructions

This repository develops **`workaholic`**, [qmu](https://qmu.co.jp)'s work manual for coding agents on **Claude Code**, **OpenAI Codex**, **Antigravity**, **OpenCode**, and **Pi**. Work here by the manual itself: [`plugins/workaholic/skills/workaholic/SKILL.md`](./plugins/workaholic/skills/workaholic/SKILL.md).

## Design Rules

1. **One manual**: the product is the `workaholic` `SKILL.md`, under 4 KB, written to the agent, plus `relay`, its companion for handing work to other harnesses. Each skill stays under 4 KB and is read by the agent; do not add commands or steps a person must name. [`plugins/workaholic/rules/AGENTS.md`](./plugins/workaholic/rules/AGENTS.md) is only the always-on pointer to it.
2. **Policies stay live**: engineering policies are read from the `qmu` MCP server (`https://handbook.qmu.co.jp/mcp`, no authentication). Never commit copies of them.
3. **Single-source metadata**: [`plugin.spec.json`](./plugin.spec.json) holds the name, version, description, and MCP server. `node scripts/sync-manifests.mjs` writes every harness manifest and stamps the MCP constants into `plugins/workaholic/opencode/index.mjs` and `plugins/workaholic/pi/qmu-mcp.ts`. Never hand-edit a projection.
4. **Smaller is better**: unattended loops, Slack delivery, scheduling, and harness-specific wrappers stay out. A change that adds text should remove more.
5. **Validation**: run `node scripts/validate.mjs` (and `agy plugin validate plugins/workaholic --strict` when `agy` is installed) before committing. Write repository documentation and `.workaholic/` records in English, and update `README.md` when behavior or structure changes.
