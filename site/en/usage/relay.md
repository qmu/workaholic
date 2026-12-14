# Handing work to other models

When a request names a model or a coding agent, the agent you are using calls that agent and hands it part of the work. The `relay` skill bundled with workaholic does this. Claude Code (`claude`), OpenAI Codex (`codex`), and Antigravity (`agy`) all run headless as commands, so from any of the three you can call the other two, or another model of the same agent.

## Example requests

No special syntax is needed. Name the models you want and what each should do.

```text
Design with carbon high and astra, then implement with sol fast.
```

```text
Have codex review this diff.
```

```text
Ask opus whether the design holds up before you go on.
```

## How names are read

Loose names map to an agent and a model as follows. If a name is ambiguous or unavailable, the agent picks the closest one and tells you which.

| Name in the request | Agent called | Example |
| --- | --- | --- |
| carbon, neon, hydrogen (Gemini) | `agy` | "carbon high" → `gemini-4-carbon-high` |
| astra, sol, terra, luna (GPT) | `codex` | "astra 6.3" → `gpt-6.3-astra` (newest when no version is given) |
| opus, sonnet, fable, haiku | `claude` | "opus" → `claude --model opus` |
| low … max | reasoning effort | "high" → each agent's effort setting |
| fast | Codex's Fast tier | `-c service_tier=fast` |

## What the agent does

The agent you are using stays the lead: it writes each brief, reads each answer, and verifies the result itself.

```plgg-flow
layout layered down
node Ask label "Receive the request"
node Design label "Design\nnamed models, read-only, in parallel"
node Review label "Review\nthe design or the diff, read-only"
node Plan label "Plan\nsplit into tasks with disjoint files"
node Impl label "Implement\none writing model per task, in parallel"
node Verify label "Verify\nthe lead reads diffs and runs checks"
Ask -> Design
Design -> Review
Review -> Plan
Plan -> Impl
Impl -> Verify
Verify -> Impl "on failure,\nsend back with output"
```

- Work happens in a worktree inside the repository (`.worktrees/<slug>`). Briefs and answers go in `.relay/` there and stay out of Git.
- Design and review run read-only; only implementation may write. Every call gets the narrowest permission that does the job, never `--dangerously-*` or `bypassPermissions`.
- When Claude Code makes the call, a deny rule stops any `--dangerously-*` argument even on an allowed command. Antigravity's allow rules match the start of a command and cannot deny a flag, so the lead checks each command line before it runs.
- An empty answer is a failure, even when the exit code says success. Antigravity in read-only mode cannot run commands outside its sandbox and may end without answering, so the lead puts what it needs (help text, logs) in `.relay/` first and tells it not to run commands.
- Parallel calls are each waited on, so a single failure is noticed.
- Writers that would share files each get their own worktree.
- Whichever agents are called, releasing and deploying still wait for your yes, and merging still goes through a reviewed pull request.

## Before you start

- Install the commands for the agents you want to call (`claude`, `codex`, `agy`) on the same machine and sign in to each.
- A call needs the network and the callee's settings directory (`~/.claude`, `~/.codex`, `~/.gemini`). An agent running in a sandbox asks for permission to run the call outside it. Whether to exempt calls from Claude Code's sandbox (`sandbox.excludedCommands`) is your decision.
- The agents that can be called are Claude Code, OpenAI Codex, and Antigravity. OpenCode and Pi can make the request but cannot be called.
