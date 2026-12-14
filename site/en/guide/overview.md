# What is workaholic?

workaholic is a work manual for coding agents, written for developers and team leads at [qmu](https://qmu.co.jp)'s partner companies so joint teams can build and ship software the same way qmu does. It runs on Claude Code, OpenAI Codex, Antigravity, OpenCode, and Pi.

## What changes in daily work

Many agent workflows ask the developer to drive the process step by step by calling ticket, planning, verification, and release commands in order. workaholic turns that around. You state the outcome you want in ordinary language, and the agent manages the engineering process.

Once installed, the agent follows five habits on code changes:

- It reads the repository before asking anything, then asks only what the code cannot answer, all in one message before starting.
- It looks up qmu's engineering policies live from qmu Handbook MCP (`https://handbook.qmu.co.jp/mcp`) before making design, implementation, testing, or operational decisions.
- It leaves your working checkout untouched and works in a separate git worktree, running checks to verify its own commits.
- It writes a concise Markdown record under `.workaholic/changes/` for changes a commit message alone does not explain, and reuses that file as the pull request body.
- It opens a pull request, has a fresh agent review the diff, and merges once required checks pass; it pauses to ask whether to deploy, presenting the target, confirmation steps, and rollback steps up front.

The agent never pushes to the base branch outside a pull request, tags or publishes a release, deploys, adds a secret-scan exemption, or runs destructive operations without an explicit yes.

## A request from start to deploy

For a feature or substantive bug fix, a single request moves through this sequence:

```plgg-flow
layout layered down
node Req label "Request in\nplain words"
node Read label "Read repo and\nask open questions"
node Pol label "Read live\nqmu policies"
node Work label "Implement, verify\nand record in worktree"
node PR label "Open pull request\nand get it reviewed"
node Merge label "Merge when\nchecks pass"
node DepQ label "Ask to deploy"
node Done label "Deploy and confirm"
Req -> Read
Read -> Pol
Pol -> Work
Work -> PR
PR -> Merge
Merge -> DepQ "unreleased commits"
DepQ -> Done "yes"
```

The agent scales this process to the task. Read-only questions get a direct answer without creating branches or records. A typo fix gets an isolated worktree, checks, and a commit without a change record. See [Phrasing requests](/usage/requests) for how each kind of task is handled.

## Adopting it on a shared repository

One developer can try workaholic without disrupting teammates who have not installed it yet. Temporary worktrees live under `.worktrees/`, which is excluded from Git, while `.workaholic/changes/` files are plain Markdown documents that serve as pull request descriptions.

The qmu policy server is public and requires no account or token. Only search keywords and article paths are sent when looking up policies. workaholic is released under the MIT license.

Continue to [Installation](/guide/install) to set up your agent, or read [Your first request](/guide/first-request) to trace an example change end to end.
