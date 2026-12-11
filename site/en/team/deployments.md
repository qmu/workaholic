# Documenting deployments

`.workaholic/deployments.md` is an optional file your team commits to describe how the repository ships releases or deployments, how to verify success, and how to roll back.

Without it, the agent inspects CI workflows and existing docs to discover a delivery path. Writing `.workaholic/deployments.md` removes guesswork so every developer on the team gets consistent, accurate release and deploy check-ins.

## What to include for each target

For every delivery target in the repository, state four things concisely:

1. The target and its trigger — which branch push, Git tag, workflow, or CLI command ships it, including whether merging into the base branch deploys automatically.
2. The confirmation check that verifies the deployment is live and healthy.
3. The rollback step to restore the previous version.
4. Separate blocks if the repository ships more than one artifact (for example, an API service and a documentation site).

Here is the real `.workaholic/deployments.md` from workaholic's own repository, covering two distinct delivery paths:

```markdown
# Deployments

- **GitHub release and plugin marketplaces**: pushing `main` with a new `version` in `plugin.spec.json` runs `.github/workflows/release.yml`, which validates and publishes release `v<version>`. Harnesses install from `main`, so the push itself is the deployment.
- **Confirm**: `gh release view v<version>` shows the release, and the `Validate Plugins` run on the pushed SHA is green.
- **Roll back**: revert the commit on `main` and push a higher patch version.

- **Documentation site**: `cd site && npm ci && npm run deploy` builds the plggpress site and deploys the `workaholic-site` Cloudflare Worker to `https://workaholic.qmu.co.jp` (wrangler login required; nothing deploys from CI).
- **Confirm**: `curl -s https://workaholic.qmu.co.jp/ | grep '<title>Workaholic'` and the same for `/en/`.
- **Roll back**: `npx wrangler rollback` in `site/`.
```

## Three templates to adapt

Copy the shape that matches your project into `.workaholic/deployments.md` and replace the URLs and commands.

### Shape 1: Deploy automatically on merge

Stating explicitly that pushing or merging `main` triggers deployment tells the agent to combine merge and deploy into a single up-front check-in before merging:

```markdown
# Deployments

- **Production API (https://api.example.com)**: merging or pushing to `main` runs `.github/workflows/deploy.yml` and deploys directly to production. Merging itself deploys.
- **Confirm**: the `deploy` GitHub Actions run on the merged SHA succeeds, and `curl -sf https://api.example.com/health` reports that SHA.
- **Roll back**: revert the merge commit on `main`, push, and verify the `deploy` workflow completes.
```

### Shape 2: Deploy by running a command

Use this shape when merging updates `main` without deploying, and an operator or authenticated workstation triggers deployment explicitly:

```markdown
# Deployments

- **Staging service (https://staging.example.com)**: after merging to `main`, run `npm ci && npm run deploy:staging` (requires active cloud CLI login; nothing deploys automatically from CI).
- **Confirm**: `curl -sf https://staging.example.com/health` returns HTTP 200 with the expected build SHA.
- **Roll back**: run `npm run rollback:staging` and re-run the health check.
```

### Shape 3: Release by pushing a Git tag

Use this shape when several commits accumulate on `main` and a tagged release publishes a package or container image:

```markdown
# Deployments

- **Production release**: pushing an annotated tag `v<major>.<minor>.<patch>` on `main` triggers `.github/workflows/release.yml` to build and deploy the release image.
- **Confirm**: `gh release view v<version>` lists the published assets and `curl -sf https://app.example.com/version` returns `v<version>`.
- **Roll back**: run `gh workflow run rollback.yml -f tag=v<previous>` with the prior stable tag.
```

See [Release and deploy check-ins](/usage/deploy-check-in) for how the agent turns this file into a deploy prompt, or continue to [Secret checks and exemptions](/team/secrets-and-scan-allow).
