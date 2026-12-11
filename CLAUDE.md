# CLAUDE.md

See [`AGENTS.md`](./AGENTS.md) for repository architecture rules and [`README.md`](./README.md) for installation and usage across Claude Code, OpenAI Codex, Antigravity, OpenCode, and Pi.

- Edit `plugins/workaholic/` and `plugin.spec.json` directly; the root manifests are projections of `plugin.spec.json` (see `AGENTS.md`), and there is no `outputs/` generation step.
- Write all repository documentation and `.workaholic/` artifacts in English.
- Work in an isolated `git worktree` (`.worktrees/<slug>`) and commit in reviewable units.
- Run `node scripts/validate.mjs` before committing changes.
