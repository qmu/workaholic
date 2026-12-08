---
branch: work/v2-restructure
base: main
title: Layer the plugin around one metadata source (v2.1.0)
created_at: 2026-12-08T12:35:00Z
tickets: [20260917174439-prove-the-declared-slack-transport-before-retiring-delivery-incidents]
---

# Layer the plugin around one metadata source (v2.1.0)

## Overview

Carries out a four-phase restructuring proposed in an external architecture review (Gemini 4 Carbon via Antigravity headless) and agreed with the developer.

## Motivation & Context

v2.0 was small but not structured: metadata and the MCP URL were copied by hand into nine files and had drifted; the record schema was restated in `rules/AGENTS.md` and every skill, while only Antigravity loads that rules file; `ship` read `.workaholic/deployments/`, which no document defined; the open queues still held v1 loop work.

## Key Decisions & Trade-offs

- Committed projections from `plugin.spec.json`, not a build directory: Git-direct installs must work without a build step.
- Constants are stamped into the OpenCode and Pi bridges instead of imported from a shared module, so Pi's direct TypeScript loading needs no cross-file resolution.
- v1 records stay where they are (frozen, classified in `.workaholic/README.md`); moving them would break cross-links and `git blame`.
- Unattended loops and Slack stay out of the plugin; only `feedback`, `deployments/`, and `scan-allow` return, as a thin skill and reference rules.

## Changes

- Phase 1: `plugin.spec.json`, `scripts/sync-manifests.mjs`, drift check in `validate.mjs`, release version read from the spec.
- Phase 2: `references/schema.md`, `references/safety-gates.md`, router `rules/AGENTS.md`, slim skills with link checks and a 4 KB cap, OpenCode rule injection.
- Phase 3: `feedback` skill, `.workaholic/README.md` classification, stale v1 queue drained.
- Phase 4 (repository side): upgrade section, docs, release note `v2.1.0`.

## Verification

- `node scripts/validate.mjs` passes; injected manifest drift and a broken skill link both make it fail.
- `agy plugin validate plugins/workaholic --strict` passes (6 skills, 1 rule, 1 MCP server).

## Follow-up & Concerns

- The organization-synced v1 copy (`workaholic` `1.0.396`) is distributed outside this repository and must be replaced or removed by its administrator.
- If the v1 routines still run anywhere, they need their own repository; the abandoned Slack-transport ticket records where to reopen it.
- Pushing `main` triggers the Release workflow and creates tag `v2.1.0`.
