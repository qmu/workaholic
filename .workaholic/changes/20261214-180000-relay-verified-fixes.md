---
title: Correct the relay skill from a live trial and verified review findings
status: done
---
## Why
A live relay (codex gpt-6.3-astra and agy gemini-4-carbon-high reviewing the relay skill read-only, in parallel) worked for codex, but agy ended twice with an empty answer and exit 0. The two reviewers raised 13 findings; each was checked on this machine before anything changed.

## Decisions
Applied (verified):
- A bare `wait` returns 0 when a background job fails (bash and zsh): wait on each PID and check each status.
- An empty answer is a failure even with exit 0. agy in plan mode cannot run commands outside its sandbox (`agy --help` included) and ends with nothing (stream-json showed the denied `run_command`), so the lead puts what it needs in `.relay/`.
- Claude: a broad `Bash(... *)` allow ran a `--dangerously-*` argument; `--disallowedTools "Bash(*--dangerously*)"` blocked it. `--allowedTools` swallowed a trailing prompt.
- agy allow rules match by prefix, and a glob deny (`command(*--dangerously*)`) did not block, so the skill says to check each command line.
- `codex debug models` includes hidden models; filter `visibility == "list"` with jq.
- Codex `--add-dir` needs each callee's home, not only `~/.codex`. Claude's sandbox exemption is `sandbox.excludedCommands`, left to the human.
- Per-task answer files instead of `-o ans.md`; review `git diff <base>` plus untracked files.

Not applied: agy "`--mode plan` prints nothing on stdout" (it printed the answer), agy "auto soft-denies unlisted commands" (in-workspace commands ran without a rule), and replacing `-c` (codex marks it deprecated, but effort, Fast tier and network have no dedicated flag).

Text was cut elsewhere to keep SKILL.md under 4 KB (4092 bytes). Version 3.3.1.

## Verification
- Each check above ran here: wait semantics in bash and zsh, `claude -p --model haiku` with allow and deny rules, `agy --mode auto` with allow and deny rules, `codex debug models | jq`, and the codex and claude help text.
- With the new text, codex, agy and claude answered PONG in parallel, each waited on by PID, each answer non-empty.
- `node scripts/validate.mjs`, `agy plugin validate --strict` and `claude plugin validate` pass.

## Follow-ups
