# Deployments

- **GitHub release and plugin marketplaces**: pushing `main` with a new `version` in `plugin.spec.json` runs `.github/workflows/release.yml`, which validates and publishes release `v<version>`. Harnesses install from `main`, so the push itself is the deployment.
- **Confirm**: `gh release view v<version>` shows the release, and the `Validate Plugins` run on the pushed SHA is green.
- **Roll back**: revert the commit on `main` and push a higher patch version.

- **Documentation site**: `cd site && npm ci && npm run deploy` builds the plggpress site and deploys the `workaholic-site` Cloudflare Worker to `https://workaholic.qmu.co.jp` (wrangler login required; nothing deploys from CI).
- **Confirm**: `curl -s https://workaholic.qmu.co.jp/ | grep '<title>Workaholic'` and the same for `/en/`.
- **Roll back**: `npx wrangler rollback` in `site/`.
