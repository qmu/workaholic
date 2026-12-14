# Workaholic

**Workaholic** is [qmu](https://qmu.co.jp)'s work manual for coding agents. Install it once in **Claude Code**, **OpenAI Codex**, **Antigravity**, **OpenCode**, or **Pi**, then just ask for what you want in plain language. There is nothing to invoke: the agent reads [the manual](./plugins/workaholic/skills/workaholic/SKILL.md) and handles the process itself. Documentation: <https://workaholic.qmu.co.jp> (日本語 / English).

What the agent does by the manual:

- **Listens**: reads the repository first and asks only what it cannot find out.
- **Applies standards**: reads qmu's engineering policies live from [`https://handbook.qmu.co.jp/mcp`](https://handbook.qmu.co.jp/mcp) (no authentication, nothing cached).
- **Works safely**: an isolated `git worktree`, reviewable commits, checks it actually ran.
- **Keeps a record**: a Markdown file under `.workaholic/changes/` for each change a commit message cannot explain, reused as the pull request body.
- **Relays**: when you name other models or harnesses ("design with carbon high and astra, then implement with sol fast"), the [`relay`](./plugins/workaholic/skills/relay/SKILL.md) skill drives `claude`, `codex`, and `agy` headless from whichever one you are in.
- **Merges through pull requests**: opens a pull request for each verified change, has it reviewed, and merges it without asking; it asks you "deploy now?" when the evidence is ready, and never releases or deploys without your yes.

## Installation

| Harness | Install |
| :--- | :--- |
| Claude Code | `/plugin marketplace add qmu/workaholic`, then enable `workaholic` |
| OpenAI Codex | `codex plugin marketplace add qmu/workaholic --ref main && codex plugin add workaholic@workaholic` |
| Antigravity | `git clone https://github.com/qmu/workaholic.git && agy plugin install ./workaholic/plugins/workaholic` |
| OpenCode | add `"plugin": ["github:qmu/workaholic"]` to `opencode.json` (or copy [`opencode.json`](./opencode.json)) |
| Pi | `pi install git:github.com/qmu/workaholic` |

Each install registers the `workaholic` and `relay` skills and six read-only MCP servers, all public with no authentication: qmu Handbook MCP (ID `qmu`) for the engineering policies, and plgg Docs MCP, plggpress Docs MCP, plggstrap Docs MCP, plgg-flow Docs MCP and hrns Docs MCP (IDs `plgg`, `plggpress`, `plggstrap`, `plgg-flow`, `hrns`) for qmu's products. Antigravity, OpenCode 1.x, and Claude Code also load [`rules/AGENTS.md`](./plugins/workaholic/rules/AGENTS.md), a three-line always-on pointer to the manual; the others rely on the skill's description. Pi reaches them through `<server>_search_content` and `<server>_get_article` (for example `qmu_search_content`, `plgg_flow_get_article`) in [`pi/qmu-mcp.ts`](./plugins/workaholic/pi/qmu-mcp.ts).

## Repository Layout

```text
plugin.spec.json                 # single source: metadata and MCP servers
.claude-plugin/, .agents/plugins/, opencode.json   # [generated] marketplaces and OpenCode config
plugins/workaholic/
  skills/workaholic/SKILL.md     # the manual
  skills/relay/SKILL.md          # cross-harness relay (claude, codex, agy headless)
  rules/AGENTS.md                # always-on pointer to the manual
  opencode/index.mjs             # OpenCode bridge (MCP servers stamped from the spec)
  pi/qmu-mcp.ts                  # Pi bridge to the MCP servers (stamped from the spec)
  assets/logo.svg                # plugin logo
  plugin.json, mcp_config.json, .claude-plugin/, .codex-plugin/   # [generated] harness manifests
site/                            # documentation site (plggpress) served at workaholic.qmu.co.jp
scripts/
  sync-manifests.mjs             # projects plugin.spec.json (--check reports drift)
  validate.mjs                   # hermetic validation of every harness
  release-preflight.mjs          # release version check
```

The documentation site uses plggpress with [plggstrap](https://plggstrap.qmu.co.jp/), the plgg design system.

Edit `plugin.spec.json`, run `node scripts/sync-manifests.mjs`, and commit the projections with it. Run `node scripts/validate.mjs` before committing. Pushing a new version to `main` publishes a GitHub release. Each script prints its usage, arguments, and exit codes with `--help`.
