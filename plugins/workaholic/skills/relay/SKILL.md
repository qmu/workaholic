---
name: relay
description: >-
  Hands work to other coding-agent harnesses and models from inside this one:
  Claude Code (claude), Codex (codex), Antigravity (agy). Read it when a request
  names a model, harness, or effort to design, review, or implement with, such
  as "design with carbon high and astra, then implement with sol fast", "have
  codex review this", "ask opus", or "run sol in parallel".
---

# Relay

Every harness runs headless from a shell, so any of them can call any other, or itself. You stay the lead: write each brief, read each answer, verify the result.

## Names

Map loose names to a harness and model id. When unsure, read the live list: `agy models`, `codex debug models | grep -oE '"slug": ?"[^"]+"'` (the raw catalog is about 1 MB), `claude --help`.

- Gemini families (carbon, neon, hydrogen) → `agy`. The effort is part of the id: "carbon high" is `gemini-4-carbon-high`.
- GPT families (astra, sol, terra, luna) → `codex`: "astra 6.3" is `gpt-6.3-astra`. No version means the newest.
- opus, sonnet, fable, haiku → `claude --model <name>`.
- low … max is the reasoning effort. "fast" is Codex's Fast tier: `-c service_tier=fast`.

If a name is ambiguous or unavailable, choose the closest one and say which.

## Commands

Run each call from the work directory. Pass a short prompt as one argument; put a long brief in a file and ask the agent to read it. Capture each answer to a file in `.relay/` there: headless agents are denied files outside their workspace.

| Harness | Read-only (design, review) | Writes (implement) | Effort | Answer |
| :-- | :-- | :-- | :-- | :-- |
| claude | `claude -p "$T" --model opus --permission-mode plan` | `--permission-mode acceptEdits --allowedTools "Bash(npm test)"` | `--effort high` | stdout |
| codex | `codex exec -m gpt-6.3-astra -s read-only -o ans.md "$T"` | `-s workspace-write` | `-c model_reasoning_effort=high` | `-o FILE` |
| agy | `agy -p "$T" --model gemini-4-carbon-high --mode plan` | `--mode accept-edits`, or `auto` to run commands | in the id, else `--effort` | stdout |

- Give every call `</dev/null`: `codex exec` and a backgrounded `agy -p` otherwise wait for stdin.
- Grant the narrowest mode that does the job. Never pass `--dangerously-*` or `bypassPermissions`.

## Inside a sandbox

A relay call needs the network and the callee's home directory (`~/.claude`, `~/.codex`, `~/.gemini`), so run it outside your own sandbox:

- Codex: ask to run it outside the sandbox, or start Codex with `-c sandbox_workspace_write.network_access=true --add-dir ~/.codex`.
- agy: set `BypassSandbox` on the command. Headless, that needs `--mode auto` and allow rules: `--settings '{"permissions":{"allow":["command(codex)","command(claude)","command(agy)"]}}'`.
- Claude Code: allow the calls, as in `--allowedTools "Bash(codex *)" "Bash(agy *)"` when headless.

## Orchestrate

1. Work in a git worktree inside the repository (`.worktrees/<slug>`), never the base checkout. Keep briefs and answers in `.relay/` there, ignored by its own `.gitignore` holding `*` (headless agy may not read `.git/`).
2. Design: send the request and the relevant paths to each designer, read-only, in parallel. Merge the answers yourself.
3. Review: give the reviewer the design or `git diff`, read-only, and ask for findings only.
4. Plan: split the work into independent tasks with disjoint files, each with its own check.
5. Implement: start one writer per task in the background (`… > .relay/task1.log 2>&1 &`) and `wait` in the same shell command; a headless run that ends its turn to await them stops there. Give writers that share files their own worktrees.
6. Verify: read every diff and run the checks yourself. Relay a failure back with its output, or fix it yourself.
