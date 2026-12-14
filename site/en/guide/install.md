# Installation

To use workaholic, you need Git and one of the five supported coding agents: Claude Code, OpenAI Codex, Antigravity, OpenCode, or Pi. Network access to `https://handbook.qmu.co.jp/mcp` lets the agent read qmu's engineering policies live; if that server cannot be reached, the agent tells you and continues working.

## What installation registers

Installing workaholic adds the following to your coding agent:

- The `workaholic` skill, which is the work manual itself.
- The `relay` skill, for handing work to other models and agents (see [Handing work to other models](/usage/relay)).
- qmu Handbook MCP (ID `qmu`) at `https://handbook.qmu.co.jp/mcp` (public, no authentication).
- The documentation MCP servers of qmu's products (below).

Antigravity, OpenCode 1.x, and Claude Code also load a three-line always-on note instructing the agent to read the manual before changing or shipping code. OpenAI Codex, OpenCode 2.x, and Pi rely on the skill description to load the manual when needed. On Pi, a bundled TypeScript bridge exposes each server as `<server>_search_content` and `<server>_get_article`, such as `qmu_search_content` or `plgg_flow_get_article`.

### Product documentation MCP servers

Each qmu product documentation site also serves a public, read-only MCP server at `/mcp`. workaholic registers all of them alongside qmu Handbook MCP, so the agent can read a product's documentation whenever a task involves it.

| Display name | ID | URL |
| --- | --- | --- |
| plgg Docs MCP | `plgg` | `https://plgg.qmu.co.jp/mcp` |
| plggpress Docs MCP | `plggpress` | `https://plggpress.qmu.co.jp/mcp` |
| plggstrap Docs MCP | `plggstrap` | `https://plggstrap.qmu.co.jp/mcp` |
| plgg-flow Docs MCP | `plgg-flow` | `https://plgg-flow.qmu.co.jp/mcp` |
| hrns Docs MCP | `hrns` | `https://hrns.qmu.co.jp/mcp` |

The display name is what each server calls itself, and each site shows it under "Connect to the MCP server". Use it as the name when you add the server as a custom connector in claude.ai or Claude Desktop. The ID is the stable name used in tool names and `claude mcp add`.

## Install in your agent

Follow the section for your coding agent. You install workaholic once per agent, not once per repository.

### Claude Code

In Claude Code, register the plugin marketplace and enable the plugin:

```text
/plugin marketplace add qmu/workaholic
```

Then enable `workaholic` from the added marketplace.

### OpenAI Codex

Run the following command in your terminal:

```sh
codex plugin marketplace add qmu/workaholic --ref main && codex plugin add workaholic@workaholic
```

### Antigravity

Clone the repository and install the plugin directory with `agy`:

```sh
git clone https://github.com/qmu/workaholic.git && agy plugin install ./workaholic/plugins/workaholic
```

### OpenCode

Add the plugin entry to `opencode.json`:

```json
{
  "plugin": ["github:qmu/workaholic"]
}
```

Alternatively, copy `opencode.json` from the root of the [workaholic repository](https://github.com/qmu/workaholic).

### Pi

Run the following command in your terminal:

```sh
pi install git:github.com/qmu/workaholic
```

## Confirm that it works

Open your coding agent inside any Git repository and run a quick read-only check.

1. Ask the agent to confirm that it can read the `workaholic` skill and search qmu's policies.
2. Verify that it summarizes the manual and returns results from `search_content` (or `qmu_search_content` on Pi).
3. When you make your first code change request, confirm that the agent creates a worktree under `.worktrees/` rather than editing your current checkout directly.

:::info[NOTE]
If an agent on Codex, OpenCode 2.x, or Pi ever begins editing code without reading the manual first, tell it once: `read the workaholic skill and work by it`.
:::

## Updating and removing

workaholic does not ship custom update or uninstall wrappers. To list, update, disable, or remove installed plugins, follow the plugin management documentation for your specific coding agent.

Next, walk through a complete example in [Your first request](/guide/first-request), or visit [Troubleshooting](/help/troubleshooting) if anything behaves unexpectedly.
