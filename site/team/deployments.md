# デプロイ手順を書く

`.workaholic/deployments.md` は、そのリポジトリの変更をどうやってリリース・デプロイし、どう確認し、問題時にどう切り戻すかをチームが記述しておく任意のファイルです。

このファイルがなくてもエージェントは CI のワークフローや既存のドキュメントからデプロイ経路を探しますが、`.workaholic/deployments.md` をコミットしておくと、誰がどのエージェントから作業しても毎回同じ正確な手順でデプロイの確認が行われます。

## 書いておくべき 4 つの要素

デプロイ先ごとに次の 4 点を簡潔に記述します。

1. デプロイ先と引き金（どのブランチへのプッシュ、タグ、またはコマンドで何がデプロイされるか。マージ自体がデプロイを起動するかどうかも明記します）
2. 正常終了の確認コマンドまたは確認手順
3. 問題発生時の切り戻し手順
4. 複数の公開先がある場合は、それぞれの対象ごとの項目

実際の例として、workaholic 自体の `.workaholic/deployments.md` はプラグイン本体のリリースとドキュメントサイトの 2 系統を次のように定義しています。

```markdown
# Deployments

- **GitHub release and plugin marketplaces**: pushing `main` with a new `version` in `plugin.spec.json` runs `.github/workflows/release.yml`, which validates and publishes release `v<version>`. Harnesses install from `main`, so the push itself is the deployment.
- **Confirm**: `gh release view v<version>` shows the release, and the `Validate Plugins` run on the pushed SHA is green.
- **Roll back**: revert the commit on `main` and push a higher patch version.

- **Documentation site**: `cd site && npm ci && npm run deploy` builds the plggpress site and deploys the `workaholic-site` Cloudflare Worker to `https://workaholic.qmu.co.jp` (wrangler login required; nothing deploys from CI).
- **Confirm**: `curl -s https://workaholic.qmu.co.jp/ | grep '<title>Workaholic'` and the same for `/en/`.
- **Roll back**: `npx wrangler rollback` in `site/`.
```

## プロジェクト別の記述パターン

チームの運用形態に近いものをコピーして、リポジトリの `.workaholic/deployments.md` に合わせて書き換えてください。

### パターン 1: `main` へのマージで自動デプロイされる構成

マージやプッシュ自体がデプロイを起動することを明記しておくと、エージェントはマージ後ではなくマージの前にデプロイの確認を一度だけ出し、承認を得てからマージします。

```markdown
# Deployments

- **本番 API（https://api.example.jp）**: `main` へマージまたはプッシュすると `.github/workflows/deploy.yml` が自動実行され、本番環境へそのままデプロイされます。マージ自体がデプロイになります。
- **確認**: GitHub Actions の `deploy` ワークフローが成功し、`curl -sf https://api.example.jp/health` がデプロイした SHA を返すこと。
- **切り戻し**: `main` で該当マージコミットを `git revert` してプッシュし、`deploy` ワークフローの再完了を確認する。
```

### パターン 2: マージ後にコマンドでデプロイする構成

手元や踏み台環境からデプロイコマンドを実行する構成では、必要な事前ログイン条件も含めて書いておきます。

```markdown
# Deployments

- **ステージング環境（https://staging.example.jp）**: `main` へのマージ後、`npm ci && npm run deploy:staging` を実行します（CI からは自動デプロイされません）。
- **確認**: `curl -sf https://staging.example.jp/health` が HTTP 200 と最新のビルド番号を返すこと。
- **切り戻し**: `npm run rollback:staging` を実行し、再度ヘルスチェックの応答を確認する。
```

### パターン 3: Git タグでリリースする構成

複数のマージを溜めてからタグ打ちでパッケージや本番環境へ出荷する構成です。

```markdown
# Deployments

- **本番リリース**: `main` 上で `v<major>.<minor>.<patch>` タグを作成してオリジンへプッシュすると、`.github/workflows/release.yml` がコンテナイメージをビルドして本番環境を更新します。
- **確認**: `gh release view v<version>` でリリースが公開され、`curl -sf https://app.example.jp/version` が `v<version>` と一致すること。
- **切り戻し**: 直前の安定版タグ `v<prev>` を指定して `gh workflow run rollback.yml -f tag=v<prev>` を実行する。
```

デプロイの確認が実際にどう提示されるかは [リリースとデプロイの確認](/usage/deploy-check-in) を参照してください。続いてもう一つのチーム設定ファイルである除外設定は [秘密情報の検査と除外設定](/team/secrets-and-scan-allow) で説明します。
