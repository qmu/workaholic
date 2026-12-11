# Workaholic

Workaholic is [qmu](https://qmu.co.jp)'s work manual for coding agents on Claude Code, OpenAI Codex, Antigravity, OpenCode, and Pi. You install it once, and from then on you only describe what you want in plain language; there are no commands or skills to invoke. The agent reads the manual and runs the development process itself—checking live engineering policies, isolating edits in a git worktree, running verification checks, recording decisions, and asking you before merging or deploying.

## What changes when you install it

Without a manual, either you drive every step—branches, test runs, pull request descriptions, release checks—or the agent improvises a different workflow each session. With Workaholic installed, you state the outcome and the agent scales the process to match the request:

- **"How does webhook signature verification work in this service?"** — Questions and read-only tasks need no workflow. The agent reads the repository and answers directly without creating a branch or record.
- **"Fix the typo in the login error message."** — A small, self-explanatory edit gets a worktree, a check run, and a clean commit with no extra record, followed by a single prompt asking whether to merge or open a pull request.
- **"Retry failed webhook deliveries with exponential backoff."** — The agent reads the codebase first and asks any open scope or contract questions together before starting. It consults live policies from `https://qmu.co.jp/mcp`, works in `.worktrees/<slug>`, keeps a change record under `.workaholic/changes/`, runs the project's checks, verifies that no commit holds a secret, and asks once before merging and again before deploying.

The agent never pushes, merges, tags a release, or deploys without your explicit yes.

## Find what you need

| What you want to know | Page |
| --- | --- |
| How to install Workaholic in your agent harness | [Installation](/guide/install) |
| What the agent does step by step in your repository | [How the agent works](/guide/how-it-works) |
| When the agent asks you and what requires your approval | [Merge and deploy check-ins](/guide/check-ins) |
| How change records, deployment notes, and scan exemptions work | [Records](/guide/records) |

This site is published with [plggpress](https://plggpress.qmu.co.jp/).
