# Change records and pull requests

For any change whose commit message alone cannot tell the full story, the agent maintains one Markdown file under `.workaholic/changes/`. That file tracks reasoning and verification while work is underway, serves verbatim as the pull request body, and remains in the repository afterward as searchable engineering history.

You never need to create `.workaholic/` manually; the agent creates `.workaholic/changes/` on demand.

## Life of a change record

A change record moves from `active` to either `done` or `dropped`, and is closed by updating its status rather than deleting the file:

```plgg-flow
layout layered down
node New label "Created at start\nstatus: active"
node Update label "Updated and committed\non work branch"
node Done label "Checks pass\nstatus: done"
node Drop label "Change set aside\nstatus: dropped"
node PR label "Reused directly\nas PR body"
node Keep label "Kept in repository\nas permanent history"
New -> Update
Update -> Done "verified"
Update -> Drop "abandoned"
Done -> PR
PR -> Keep
Drop -> Keep
```

Trivial changes whose commit message already explains everything — such as fixing a typo or adjusting an obvious label — skip the change record completely.

## Filename and fields

Each record is saved at `.workaholic/changes/<YYYYMMDD-HHMMSS>-<slug>.md` and written in the language used by the repository's existing documentation:

```markdown
---
title: Imperative summary
status: active   # active | done | dropped
---
## Why
## Decisions
## Verification
## Follow-ups
```

Each frontmatter key and section serves a specific role for reviewers:

| Field or heading | Purpose |
| --- | --- |
| `title` | One-line imperative summary of the change |
| `status` | `active` while work is in progress, `done` once verified and review findings are fixed, just before merging, or `dropped` if the change is abandoned |
| `## Why` | Problem statement or motivation that triggered the request |
| `## Decisions` | Key design or implementation choices made, citing applied qmu policy paths |
| `## Verification` | Exact checks executed and the results actually observed |
| `## Follow-ups` | Out-of-scope issues noticed during the work that were deliberately left untouched |

## A real change record

Below is an actual change record from workaholic's own repository (`.workaholic/changes/20261211-000000-agent-work-manual.md`):

```markdown
---
title: Turn workaholic into an agent's work manual
status: done
---
## Why

Workaholic was a tool a person operated: they invoked `ticket`, `drive`, `story`, `ship`, `feedback`, and `qmu-policies` in order. The owner wants the opposite: the agent has the plugin loaded, the person only states what they want, and the agent runs the process, including asking for merge and deploy decisions at the right moment. Backward compatibility was explicitly not required, and smaller was better.

## Decisions

- **One skill, `workaholic`, is the whole manual** (under 4 KB, self-contained). The six skills and `references/` are gone. Gemini 4 Carbon (via `agy`) and GPT-6.2 Astra (via `codex`) both recommended one self-contained document over a manual plus references.
- **Activation is the main risk** (both reviewers): a skill is loaded lazily, so an agent may never read it for "fix this bug". `rules/AGENTS.md` is now a three-line always-on pointer; Antigravity and OpenCode 1.x load it natively, and the generated Claude Code manifest prints it from a `SessionStart` hook. Codex, Pi, and OpenCode 2.x rely on the skill description.
- **One record type**, `.workaholic/changes/<ts>-<slug>.md`, reused as the PR body, optional for changes a commit message explains. Tickets, missions, stories, feedback, and release-note files are frozen history. Follow-ups live in the change record; one the human takes up is a new change.
- **Check-ins are edge-triggered**: merge when verified and secret-free, deploy after merge when a delivery path exists, asked once and combined when merging deploys. Pushing, merging, releasing, deploying, destructive operations, and `scan-allow` additions need a yes.
- Dropped the Pi `qmu_list_collections` tool (the collection is always `docs`) and the release workflow's `release-notes/` lookup.

## Verification

- `node scripts/validate.mjs`: "All multi-harness checks passed." (11 projections, OpenCode hook, Pi extension, 1 skill).
- `agy plugin validate plugins/workaholic --strict`: "Validation passed" (skills 1, rules 1, mcpServers 1).
- Fresh Claude Code session with only this plugin, in a throwaway repository, given "add が引き算になっているので直してください": it created `.worktrees/fix-add` on `work/fix-add`, fixed and ran the test, committed, reported that the policy server was unreachable, and asked whether to merge into `main`.
- Repository text (docs, spec, manual, scripts, Pi bridge): about 43 KB before (excluding the Pi bridge), about 30 KB after (including it).

## Follow-ups

- `https://mcp.qmu.co.jp/mcp` did not resolve (DNS) from this machine during the test; the policy lookup itself is unverified.
- Activation on Codex, Antigravity, OpenCode, and Pi was not tested in a live session.
- `.workaholic/scan-allow` and `.workaholic/deployments/` still hold v1 entries for paths that no longer exist.
```

## Reusing the record as a pull request body

When the agent opens a pull request (see [Pull requests and merging](/usage/merge-check-in)), it uses the change record directly as the pull request body instead of drafting a separate summary that can drift from the branch.

Reviewers get the motivation, trade-offs, policy citations, observed test runs, and deferred follow-ups in one place, and that exact document stays versioned alongside the code after merge.

Next, learn how to give the agent exact release instructions for your team in [Documenting deployments](/team/deployments).
