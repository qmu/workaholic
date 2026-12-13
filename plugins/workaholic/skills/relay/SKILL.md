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

Every harness runs headless, so any can call any other, or itself. You stay the lead: write each brief, read each answer, verify the result.

## Names

Map loose names to a harness and model id; when unsure, list them: `agy models`, `codex debug models | jq -r '.models[]|select(.visibility=="list").slug'`.

- Gemini (carbon, neon, hydrogen) → `agy`; effort is in the id: "carbon high" is `gemini-4-carbon-high`.
- GPT (astra, sol, terra, luna) → `codex`: "astra 6.3" is `gpt-6.3-astra`; no version means the newest.
- opus, sonnet, fable, haiku → `claude --model <name>`.
- low … max is effort; "fast" is Codex's Fast tier: `-c service_tier=fast`.

If a name is ambiguous or unavailable, pick the closest and say which.

## Commands

Run each call from the work directory. Put a long brief in a file for the agent to read. Capture each answer to its own file in `.relay/` there: headless agents are denied files outside their workspace.

| Harness | Read-only (design, review) | Writes (implement) | Effort | Answer |
| :-- | :-- | :-- | :-- | :-- |
| claude | `claude -p "$T" --model opus --permission-mode plan` | `--permission-mode acceptEdits --allowedTools "Bash(npm test)"` | `--effort high` | stdout |
| codex | `codex exec -m gpt-6.3-astra -s read-only -o .relay/t1.md "$T"` | `-s workspace-write` | `-c model_reasoning_effort=high` | `-o FILE` |
| agy | `agy -p "$T" --model gemini-4-carbon-high --mode plan` | `--mode accept-edits`, or `auto` to run commands | in the id, else `--effort` | stdout |

- Give every call `</dev/null`, or `codex exec` and a backgrounded `agy -p` wait for stdin.
- Put the prompt before `--allowedTools` or after `--`: the flag takes all values after it.
- An empty answer is a failure, even with exit 0. agy in plan mode cannot run commands outside its sandbox (`agy --help` too) and ends with nothing: put what it needs in `.relay/` and tell it not to run commands.
- Grant the narrowest mode that does the job. Never pass `--dangerously-*` or `bypassPermissions`.

## Inside a sandbox

A call needs the network and the callee's home (`~/.claude`, `~/.codex`, `~/.gemini`), so run it outside your sandbox:

- Codex: ask to run it outside the sandbox, or start Codex with `-c sandbox_workspace_write.network_access=true` and `--add-dir` for each callee's home.
- agy: set `BypassSandbox` on the command. Headless, that needs `--mode auto` and prefix allow rules: `--settings '{"permissions":{"allow":["command(codex exec)"]}}'`. They cannot deny a flag; check each command yourself.
- Claude Code: headless, `--allowedTools "Bash(codex exec *)" --disallowedTools "Bash(*--dangerously*)"`. If its sandbox still blocks a call, ask the human to exclude it (`sandbox.excludedCommands`).

## Orchestrate

1. Work in a worktree inside the repository (`.worktrees/<slug>`), not the base checkout. Keep briefs and answers in `.relay/` there, ignored by its own `.gitignore` holding `*`.
2. Design: send the request and relevant paths to each designer, read-only, in parallel; merge the answers yourself.
3. Review: give the reviewer the design or `git diff <base>` plus untracked files, read-only, and ask for findings only.
4. Plan: split the work into tasks with disjoint files, each with its own check.
5. Implement: start one writer per task in the background (`… > .relay/t1.log 2>&1 & p1=$!`) and `wait $p1`, `wait $p2` … in the same shell command, checking each status (a bare `wait` returns 0 when one fails); a headless run that ends its turn to await them stops there. Writers that share files get their own worktrees.
6. Verify: read every diff and run the checks. Send a failure back with its output, or fix it.
