# Troubleshooting

Use this page to diagnose and resolve common issues without waiting on outside support.

## The agent started editing my base checkout without following the manual

### Cause

OpenAI Codex, OpenCode 2.x, and Pi load skills lazily from the skill description rather than reading an always-on startup note, so a terse prompt can occasionally begin editing before the agent opens the manual. The same symptom appears if the plugin was installed in a marketplace list without being enabled.

### Fix

1. Interrupt the agent and send this single instruction:

```text
read the workaholic skill and work by it
```

2. If uncommitted edits were already made on your base checkout, ask the agent to move those changes into a proper `.worktrees/<slug>` worktree and restore your base checkout (it will ask before running any destructive reset).
3. If the agent reports that no `workaholic` skill exists, revisit [Installation](/guide/install) and confirm that the plugin is installed and enabled in your coding agent.

## The agent reported that the qmu policy server is unreachable

### Cause

Offline mode, a corporate firewall or proxy, or a transient network failure prevented HTTPS requests to `https://handbook.qmu.co.jp/mcp`.

### Fix

1. You do not need to restart your task. By design, the agent informs you that the policy server could not be reached and continues with implementation, verification, and change recording.
2. If the warning happens on every session, check that your workstation can reach `https://handbook.qmu.co.jp/mcp` over HTTPS and that required proxy environment variables are passed through to your coding agent process.

## An old worktree or `work/<slug>` branch is still sitting around

### Cause

A conversation ended before merging, branch protection is still blocking the merge, or you decided mid-task not to ship a change.

### Fix

1. List the active worktrees attached to your repository:

```sh
git worktree list
```

2. To continue that unfinished task, simply ask the agent to resume the work in progress; it inspects `git worktree list` and active records in `.workaholic/changes/` automatically.
3. To retire an abandoned task cleanly, mark its change record (if one was committed) as `status: dropped` so the history remains intact, then ask the agent to remove the unused worktree and branch or remove the worktree yourself with `git worktree remove .worktrees/<slug>`.

## The agent asks too many questions — or guesses things I wanted to decide

### Cause

Sparse repository docs leave more domain conventions unspecified, while broad prompts without boundary notes leave scope choices open to interpretation from nearby code.

### Fix

1. Document recurring team defaults — timezones, API compatibility rules, supported environments, directory layout — in `README.md` or repository architecture docs. Because the agent reads the repository before asking, documented conventions eliminate repeat questions.
2. When a task has a sensitive design boundary you want to choose yourself, add one sentence to your request such as: `Before implementing, show me the options for handling existing records`.

## A dummy test token blocked the pull request

### Cause

A synthetic token or key-like fixture in tests matched the secret inspection that runs before a pull request is opened.

### Fix

1. Inspect the flagged lines carefully to verify that they contain synthetic test strings and not a real key, password, or client record. If a real credential slipped in, remove it from the commits and rotate the credential immediately.
2. Once you are certain the file holds harmless test fixtures only, approve adding that specific file path to `.workaholic/scan-allow`. See [Secret checks and exemptions](/team/secrets-and-scan-allow) for path formatting guidelines.

For broader questions about rollout and team collaboration, continue to [Frequently asked questions](/help/faq).
