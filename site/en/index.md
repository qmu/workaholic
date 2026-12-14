# workaholic

workaholic is [qmu](https://qmu.co.jp)'s work manual for coding agents. Install it once in Claude Code, OpenAI Codex, Antigravity, OpenCode, or Pi, then state what you want in plain words.

There are no commands or skill names to invoke. The agent reads the manual and runs the development process itself: reading the repository before asking questions, consulting qmu's engineering policies live, working in an isolated git worktree, verifying changes by running checks, recording decisions, opening and merging a reviewed pull request, and asking before deploying.

## Get started

Read [What is workaholic?](/guide/overview) to see how it fits into your workflow, then follow [Installation](/guide/install) once for your coding agent. [Your first request](/guide/first-request) walks through one complete change from initial prompt to deployment, showing both the conversation and what appears in your repository.

You do not need to create `.workaholic/` by hand. The agent creates change records automatically whenever a task needs one. Source code and issue tracking are available on [GitHub](https://github.com/qmu/workaholic) under the MIT license.

## Find a guide

| Task | Where to start |
| --- | --- |
| Decide whether to adopt workaholic | [What is workaholic?](/guide/overview) |
| Install and run a first task | [Installation](/guide/install) and [Your first request](/guide/first-request) |
| Ask questions, fix bugs, or ship features | [Phrasing requests](/usage/requests) and [Questions and scope](/usage/clarifications) |
| Follow pull requests and respond to deploy prompts | [Pull requests and merging](/usage/merge-check-in) and [Release and deploy check-ins](/usage/deploy-check-in) |
| Understand `.worktrees/` and change records | [Worktrees and branches](/repository/worktrees) and [Change records and pull requests](/repository/change-records) |
| Set up a repository for your team | [Documenting deployments](/team/deployments), [Secret checks and exemptions](/team/secrets-and-scan-allow), and [qmu engineering policies](/team/policies) |
| Check approval boundaries or fix an issue | [What always needs your yes](/help/approval-reference), [Troubleshooting](/help/troubleshooting), and [Frequently asked questions](/help/faq) |

This site is published with [plggpress](https://plggpress.qmu.co.jp/).
