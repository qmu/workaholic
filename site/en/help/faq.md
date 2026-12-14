# Frequently asked questions

Answers to common questions from developers and team leads adopting workaholic across partner projects.

## Does everyone on the team have to use the same coding agent?

No. Claude Code, OpenAI Codex, Antigravity, OpenCode, and Pi all load the same work manual and produce identical `.worktrees/` layouts and `.workaholic/changes/` records. Teammates can each use their preferred coding agent on the same repository.

## Does the whole team have to install workaholic before one person tries it?

No. Temporary worktrees under `.worktrees/` stay out of Git, and the only repository artifacts are clean commits and plain Markdown files under `.workaholic/changes/` that double as pull request descriptions. Teammates without workaholic simply review normal pull requests.

## Do we need an account or API key for `https://handbook.qmu.co.jp/mcp`?

No. qmu Handbook MCP, the policy server, is public and requires no authentication, token, or registration.

## Is any of our source code sent to `https://handbook.qmu.co.jp/mcp`?

No. The agent sends only search keywords to `search_content` and public article paths to `get_article`. Source files, diffs, and secrets never go to the policy server. What your coding agent sends to its own model provider continues to follow your agent and model provider settings.

## Do we need to create `.workaholic/` before starting?

No. The agent creates `.workaholic/changes/` automatically whenever a change needs a record.

Optional team files — `.workaholic/deployments.md` for release and deploy procedures and `.workaholic/scan-allow` for dummy fixture exemptions — can be added later whenever your team wants them.

## Why are finished change records kept instead of deleted?

Closing a record with `status: done` or `status: dropped` rather than deleting it preserves the reasoning, applied policy citations, observed test runs, and deferred follow-ups inside Git history. Future developers and agents working on the same module can read why past trade-offs were made without digging through external chat logs or issue trackers.

## Does workaholic run unattended loops, scheduled jobs, or Slack bots?

No. workaholic is strictly a work manual for interactive development where a human states what they want in plain words and makes release and deploy decisions with clear evidence. Unattended automation loops, schedulers, and chat delivery integrations are deliberately outside its scope.

## What license does workaholic use, and where do we report issues?

workaholic is published under the MIT license. Browse the source code or open an issue on the [GitHub repository](https://github.com/qmu/workaholic).

Return to [What is workaholic?](/guide/overview) for a high-level summary, or head to [Installation](/guide/install) to set up your coding agent.
