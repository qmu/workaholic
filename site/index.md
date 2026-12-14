# workaholic

workaholic は、[qmu](https://qmu.co.jp) が公開しているコーディングエージェント向けの勤務マニュアルです。Claude Code、OpenAI Codex、Antigravity、OpenCode、Pi に一度導入すれば、あとは普段の言葉でやりたいことを伝えるだけで開発が進みます。

人がコマンドやスキル名を呼び出す必要はありません。エージェント自身がマニュアルを読み、リポジトリの調査、qmu のエンジニアリング・ポリシーの参照、独立した worktree での実装と検証、変更記録の作成、プルリクエストのレビューとマージ、デプロイの確認までを受け持ちます。

## 使い始める

まず [workaholic とは](/guide/overview) で全体の流れを確認し、お使いのエージェントに合わせて [導入](/guide/install) の手順を一度だけ実行します。導入後の実際のやり取りとリポジトリの変化は [最初の依頼](/guide/first-request) で最初からデプロイまで追えます。

リポジトリに `.workaholic/` ディレクトリを手で作る必要はありません。記録が必要な変更ではエージェントが自動でファイルを作成します。ソースコードと課題管理は [GitHub リポジトリ](https://github.com/qmu/workaholic) で MIT ライセンスのもと公開しています。

## やりたいことから探す

| 目的 | 読むページ |
| --- | --- |
| 導入効果と全体の動きを把握する | [workaholic とは](/guide/overview) |
| 手元のエージェントに導入する | [導入](/guide/install) と [最初の依頼](/guide/first-request) |
| 質問・小さな修正・機能開発の頼み方を知る | [依頼の出し方と作業の粒度](/usage/requests) と [作業前の質問と範囲の確認](/usage/clarifications) |
| マージまでの進み方とデプロイの確認への答え方を知る | [プルリクエストとマージ](/usage/merge-check-in) と [リリースとデプロイの確認](/usage/deploy-check-in) |
| `.worktrees/` や変更記録の仕組みを理解する | [worktree とブランチ](/repository/worktrees) と [変更記録とプルリクエスト](/repository/change-records) |
| チームのリポジトリを整備する | [デプロイ手順を書く](/team/deployments)・[秘密情報の検査と除外設定](/team/secrets-and-scan-allow)・[qmu のエンジニアリング・ポリシー](/team/policies) |
| 勝手に行われない操作や対処法を調べる | [必ず確認を求める操作](/help/approval-reference)・[トラブルシューティング](/help/troubleshooting)・[よくある質問](/help/faq) |

このサイトは [plggpress](https://plggpress.qmu.co.jp/) で公開しています。
