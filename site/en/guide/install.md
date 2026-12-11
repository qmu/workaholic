# Installation

Install Workaholic once in the agent harness you use. After installation, you do not need per-repository setup or special commands to start using it.

## Install by harness

### Claude Code

Run the marketplace command inside Claude Code, then enable `workaholic`:

```text
/plugin marketplace add qmu/workaholic
```

### OpenAI Codex

```sh
codex plugin marketplace add qmu/workaholic --ref main && codex plugin add workaholic@workaholic
```

### Antigravity

```sh
git clone https://github.com/qmu/workaholic.git && agy plugin install ./workaholic/plugins/workaholic
```

### OpenCode

Add `"plugin": ["github:qmu/workaholic"]` to `opencode.json`, or copy [`opencode.json`](https://github.com/qmu/workaholic/blob/main/opencode.json) from the repository:

```json
{
  "plugin": ["github:qmu/workaholic"]
}
```

### Pi

```sh
pi install git:github.com/qmu/workaholic
```

## What installation registers

Every installation registers two components in your harness:

- **The `qmu` MCP server** (`https://qmu.co.jp/mcp`): gives the agent live, unauthenticated read access to qmu's engineering policies so no policy copies are cached or committed. On Pi, the bundled `pi/qmu-mcp.ts` extension exposes the same server through the `qmu_search_content` and `qmu_get_article` tools.
- **The `workaholic` skill**: a single self-contained Markdown file (`SKILL.md`) that holds the entire work manual.

Because harnesses load skills on demand, Workaholic also includes `rules/AGENTS.md`, a three-line always-on rule telling the agent to read the `workaholic` skill before acting on any request that changes or ships code. **Antigravity**, **OpenCode 1.x**, and **Claude Code** load this pointer automatically. **OpenAI Codex**, **OpenCode 2.x**, and **Pi** rely on the `workaholic` skill's description, which matches requests to build features, fix bugs, refactor, write tests, commit, handle pull requests, release, or deploy.

## Confirm it works

Open a git repository in your harness and ask for a small change in plain language—without mentioning `workaholic`. You should see the agent create an isolated worktree under `.worktrees/<slug>` on a `work/<slug>` branch, run the project's checks, commit on that branch while leaving your base checkout clean, and ask whether to open a pull request or merge. See [How the agent works](/guide/how-it-works) for the full sequence.
