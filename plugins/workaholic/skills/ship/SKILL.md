---
name: ship
description: >-
  Prepare release delivery by drafting .workaholic/release-notes/<version-or-branch>.md
  with a deployment and verification plan, checking release gates, and merging
  or tagging when authorized, without running uninstructed production
  deployments.
---

# Release (`ship`)

1. Read the **Release Note** and **Deployment Target** templates in [schema.md](../../references/schema.md) and [safety-gates.md](../../references/safety-gates.md).
2. **Scope**: commits, `stories/`, and `tickets/archive/` since the previous tag; affected targets from `.workaholic/deployments/` (or repository docs and CI workflows when no catalog exists).
3. **Gates**: local validation and remote CI green on the head SHA, secret scan clean, versioned manifests bumped consistently.
4. **Write** `release-notes/<version-or-branch>.md` with a plan entry per affected target.
5. **Hand off**: commit the note; merge (merge commit) or tag only when authorized. Present the deployment plan and run deployments only on explicit instruction, then record the observed confirmation.
