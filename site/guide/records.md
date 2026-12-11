# 記録

workaholic は、変更の経緯や出荷手順を `.workaholic/` 配下のプレーンなファイルとしてコードと一緒にリポジトリへ残します。エージェントが書く変更記録が 1 種類と、チームが任意で整備するファイルが 2 つあります。

## 変更記録

コミットメッセージだけでは背景を説明しきれない変更では、1 件につき 1 ファイル `.workaholic/changes/<YYYYMMDD-HHMMSS>-<slug>.md` を作成します。作業開始時に書き起こし、進行に合わせてリポジトリのドキュメント言語で更新しながら作業ブランチにコミットし、PR を開く際はそのまま PR 本文として再利用します。

テンプレートは次のとおりです。

```markdown
---
title: Imperative summary
status: active   # active | done | dropped
---
## Why
## Decisions
## Verification
## Follow-ups
```

- **Why**: 依頼の背景にある課題や目的。
- **Decisions**: 設計上の判断、トレードオフ、適用した `qmu` 技術方針のパス。
- **Verification**: 実際に実行したチェックと観察した結果。
- **Follow-ups**: 作業中に見つけた依頼外の課題（完了時に一度だけ提示します）。

### 記録を作らない場合

質問や読み取りだけの依頼ではファイルを作りません。誤字修正のように、なぜ・何をどう変え・どう検証したかがコミットメッセージだけで十分に伝わる変更でも、変更記録は省略します。

### ステータス

- `active`: 作業中。新しい依頼に着手する際、エージェントは `.workaholic/changes/` に `active` な記録がないかを確認し、中断された作業があれば重複させずに引き継ぎます。
- `done`: 検証を終え、[マージの確認](/guide/check-ins)に進める状態。
- `dropped`: 作業を取りやめた状態。

完了や中止のときもファイルは削除せず、`status` を `done` または `dropped` に書き換えて閉じます。

## チームが任意で置くファイル

### `.workaholic/deployments.md`

そのリポジトリのリリースやデプロイの手順（反映先、起動条件、確認チェック、ロールバック方法）を記述するファイルです。マージ後、エージェントはまず `.workaholic/deployments.md` を読み（なければ CI ワークフローやドキュメントを参照し）、デプロイ確認で提示する情報を組み立てます。ベースブランチへのプッシュやマージ自体がデプロイを兼ねる構成かどうかもここから判断します。

たとえば workaholic 自身のリポジトリでは、次のように書かれています。

```markdown
# Deployments

- **GitHub release and plugin marketplaces**: pushing `main` with a new `version` in `plugin.spec.json` runs `.github/workflows/release.yml`, which validates and publishes release `v<version>`. Harnesses install from `main`, so the push itself is the deployment.
- **Confirm**: `gh release view v<version>` shows the release, and the `Validate Plugins` run on the pushed SHA is green.
- **Roll back**: revert the commit on `main` and push a higher patch version.
```

### `.workaholic/scan-allow`

マージ前の秘密情報チェックに対する除外指定ファイルです。エージェントはマージを尋ねる前に、変更内の全コミットに秘密情報（トークン、鍵、認証情報、顧客の機密データ）が含まれていないかを検査し、本物の秘密情報があればその場ですべてを止めます。テスト用のダミー値やドキュメントの記述など、本物の認証情報ではない誤検知を除外したい場合に `.workaholic/scan-allow` を使います。`.workaholic/scan-allow` への追加には、操作と対象を明示した質問に対する人の承認（「はい」）が常に必要です。
