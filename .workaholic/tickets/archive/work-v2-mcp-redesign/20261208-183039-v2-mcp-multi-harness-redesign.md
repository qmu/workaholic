---
id: 20261208-183039-v2-mcp-multi-harness-redesign
title: Redesign Workaholic v2 around unauthenticated qmu MCP and 5 harnesses
status: done
created_at: 2026-12-08T09:30:39Z
depends_on: []
---

# Redesign Workaholic v2 around unauthenticated qmu MCP and 5 harnesses

## Motivation & Context
Workaholic v1 had accumulated mirrored policy hard copies (requiring an external sync controller), an `outputs/` code-generation step for `${CLAUDE_PLUGIN_ROOT}` shell scripts, OKF `index.md` files requiring union-merge drivers, and extensive Slack/routine autonomous-loop plumbing. Now that qmu publishes canonical policies and design patterns directly over an unauthenticated Streamable HTTP MCP endpoint (`https://mcp.qmu.co.jp/mcp`), the plugin can be radically simplified while expanding first-class support across Claude Code, OpenAI Codex, Antigravity, OpenCode, and Pi and preserving `.workaholic/` repository knowledge workflows.

## Applicable Policies
- `/en/development/policy-as-plugin` — scope plugin policy guidance to planning, design, implementation, and operation without treating plugin silence as proof of compliance.
- `/en/development/multiple-ai-use` — maintain portable support across multiple coding agents so daily work does not depend on a single vendor harness.
- `/en/development/explanations-on-demand` — keep tickets, missions, stories, and release notes as structured Markdown under `.workaholic/` without micromanagement ceremony or history-destroying squashes.
- `/en/development/parallel-long-running-agents` — move human judgment before execution and isolate concurrent implementation units in dedicated `git worktree` checkouts.

## Decisions
- Keep plugin identifier `workaholic` and name the bundled MCP server `qmu` (`https://mcp.qmu.co.jp/mcp`, no auth).
- Drop backward compatibility with v1 shell hooks/commands/loop controllers and abolish `outputs/` generation in favor of a single static layout.
- Redesign `.workaholic/` around conflict-free Markdown records (no generated `index.md`) and five self-contained skills (`qmu-policies`, `ticket`, `drive`, `story`, `ship`), while preserving all historical `.workaholic/` records in this repository.
- Write all documentation and artifacts in English.

## Implementation Plan
1. Retire legacy shell-script loops, mirrored policy files, OKF generators, and `outputs/`.
2. Add lockstep v2.0.0 manifests and MCP adapters for Claude Code, Codex, Antigravity, OpenCode, and Pi.
3. Author `rules/AGENTS.md` and the five redesigned skills (`qmu-policies`, `ticket`, `drive`, `story`, `ship`).
4. Add a zero-dependency multi-harness validation script (`scripts/validate.mjs`) and update GitHub Actions workflows.
5. Rewrite repository and `.workaholic/` documentation in English and record the branch story.

## Verification
- [x] `node scripts/validate.mjs` passes all manifest, version, MCP URL, OpenCode hook, Pi TypeScript extension, and skill checks.
- [x] `agy plugin validate plugins/workaholic --strict` passes with zero errors and zero warnings.
- [x] Primary `main` checkout remains clean while all commits are isolated on branch `work/v2-mcp-redesign` in `.worktrees/v2-mcp-redesign`.

## Result
- Removed 444k+ lines of legacy shell loop scripts, mirrored hard-copy policies, and generated `outputs/` artifacts while keeping all historical `.workaholic/` documents intact.
- Shipped unified static v2.0.0 support for Claude Code, OpenAI Codex, Antigravity, OpenCode, and Pi backed by `https://mcp.qmu.co.jp/mcp` and five redesigned skills (`qmu-policies`, `ticket`, `drive`, `story`, `ship`).
- Verified cleanly with `node scripts/validate.mjs` and `agy plugin validate plugins/workaholic --strict`.
