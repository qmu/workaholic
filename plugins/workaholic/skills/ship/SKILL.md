---
name: ship
description: >-
  Prepare release delivery by drafting
  .workaholic/release-notes/<version-or-branch>.md with a deployment and
  verification plan, validating release readiness, and merging or tagging when
  authorized without running uninstructed production deployments.
---

# Release Note & Ship (`ship`)

Turn verified branch or `main` changes into an auditable release record under `.workaholic/release-notes/`, keeping merge/tag preparation separate from production deployment execution.

## Workflow

1. **Inspect release scope**:
   - Identify the target branch or release version and inspect commits, `.workaholic/stories/`, and `.workaholic/tickets/archive/` since the previous release tag (or base branch).
   - Check `.workaholic/deployments/` or repository deployment documentation (`README.md` / `AGENTS.md` / `.github/workflows/`) to identify affected delivery targets and how each target is verified.
2. **Verify release gates**:
   - Confirm local validation/tests and remote CI checks on the target head SHA are passing.
   - Verify no secrets, credentials, or confidential identifiers appear in the diff. Never bypass a secret finding or failing check.
   - If pushing a version release, confirm all versioned manifests are bumped consistently and pass repository validation.
3. **Write `.workaholic/release-notes/<version-or-branch>.md`** in English:

```markdown
---
release: v2.0.0
created_at: 2026-12-08T19:00:00Z
---

# Release v2.0.0

## Summary
Concise overview of user- and developer-visible changes.

## Notable Changes
- Categorized highlights derived from stories and archived tickets.

## Breaking & Operational Notes
- Any migration requirements, compatibility notes, or configuration changes.

## Deployment & Verification Plan
- **Target**: How it deploys (e.g., on merge / tag / manual command) and the exact check required to confirm healthy delivery.
```

4. **Commit, merge/tag, and hand off deployment**:
   - Commit the release note file.
   - Merge the Pull Request (using a merge commit so branch history remains traceable) or create the release/tag only when authorized by the developer.
   - **Do not trigger manual production deployments unprompted**: present the `## Deployment & Verification Plan` and run deployment commands only on explicit developer instruction, recording observed verification outcomes afterward.
