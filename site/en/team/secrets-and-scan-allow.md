# Secret checks and exemptions

Before raising a merge check-in, the agent inspects the commits on its work branch to ensure no secrets are about to be pushed or merged into your base branch.

## What stops a merge

The agent checks every commit in the change for four kinds of sensitive content:

- API tokens and access tokens.
- Private keys and signing secrets.
- Passwords, connection strings, and service credentials.
- Confidential client or partner data.

A real secret stops everything immediately. The agent will not ask to push, open a pull request, or merge until the secret has been removed from the branch's commit history; if a real credential was ever exposed, rotate or revoke it as well.

## When to use `.workaholic/scan-allow`

Occasionally a repository has files that legitimately hold strings shaped like tokens or keys without containing real credentials — for example, hermetic test fixtures with dummy webhook signatures, or documentation explaining credential format validation.

For those non-secret false positives, a team can list exempt file paths in `.workaholic/scan-allow`.

:::info[NOTE]
Never use `.workaholic/scan-allow` to permit a real key, token, password, or piece of confidential client data. Exemptions are strictly for harmless dummy fixtures and pattern examples.
:::

## Writing `.workaholic/scan-allow`

Create `.workaholic/scan-allow` in the repository root with one Git pathspec or glob per line. Lines starting with `#` are comments explaining why each exempted path is safe, and the file is committed to Git so reviewers audit every exemption in code review:

```text
# Hermetic test fixtures containing fake HMAC signature headers
tests/fixtures/fake-webhook-signatures.json

# Unit tests for token-format parser using synthetic placeholder strings
src/auth/__tests__/token-format.test.ts
```

Keep exemptions narrow. Exempt the exact fixture file rather than a broad directory glob such as `tests/**`, where an accidentally pasted real credential could later hide unnoticed.

## Adding an exemption always needs your yes

The agent is never allowed to edit `.workaholic/scan-allow` quietly on its own just to clear a pre-merge check. Adding an entry to `.workaholic/scan-allow` is one of the six protected actions that always require an explicit yes naming both the action and the target path.

If the agent encounters what looks like a synthetic test fixture, it shows you the file and matching content and asks whether you want to exempt that path in `.workaholic/scan-allow`.

Review all protected operations in [What always needs your yes](/help/approval-reference), or read [qmu engineering policies](/team/policies) next to see how design and implementation standards are applied.
