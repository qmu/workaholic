# 最初の依頼

ここでは一つの具体的な機能追加を例に、最初の依頼を出してからデプロイが終わるまでに、画面のやり取りとリポジトリの中身がどう変化するかを順番に追います。

例として、Node.js で書かれた注文管理 API のリポジトリで作業するとします。ベースブランチは `main` で、ステージング環境へのデプロイ手順を書いた `.workaholic/deployments.md` がすでにコミットされています。

## 1. 普段の言葉で依頼する

リポジトリのルートでエージェントを開き、やりたいことを伝えます。スキル名やコマンドを添える必要はありません。

```text
あなた:
注文一覧の GET /orders に、発送日で絞り込む shipped_date クエリパラメータを追加してください。
```

エージェントはすぐにコードを書き始めるのではなく、まずリポジトリを読みます。既存のルーティング、日付やタイムゾーンの扱い、テストの構成を調べ、あわせて `git worktree list` と `.workaholic/changes/` に進行中の作業がないかを確かめます。

そのうえで、コードからは決まらない仕様だけを一度にまとめて質問します。

```text
エージェント:
実装を始める前に 2 点確認させてください。

1. 既存の created_from / created_to は日本時間の日付文字列 YYYY-MM-DD を受け取っています。shipped_date も同じく日本時間の YYYY-MM-DD 1日分（00:00:00〜23:59:59）で絞り込む仕様でよいでしょうか。
2. shipped_at が空の未発送の注文は、shipped_date 指定時には常に結果から除外する扱いでよいでしょうか。
```

```text
あなた:
どちらもその通りでお願いします。
```

## 2. ポリシーの参照と worktree での実装

回答を受け取ると、エージェントは次の手順を自動で進めます。

1. qmu のポリシー・サーバーで設計・実装・テストに関するポリシーを検索して読み込みます。
2. `.worktrees/` が Git の除外対象に入っていることを確かめ、`.worktrees/orders-shipped-date` に作業用の worktree とブランチを作ります。
3. worktree 側に `.workaholic/changes/20261211-101500-orders-shipped-date.md` を `status: active` で作成します。
4. 実装とテストを書き、実際に `npm test` を実行して結果を確認します。
5. 変更記録に判断内容、適用したポリシーのパス、検証結果を書き込んで `status: done` に更新し、レビューしやすい単位でコミットします。

この間、あなたが最初に開いていた手元のチェックアウトは一度も書き換えられません。別のターミナルで状態を見ると、手元の `main` はきれいなまま worktree だけが並んでいます。

```sh
git worktree list
```

```text
/path/to/orders                                    4a19c2e [main]
/path/to/orders/.worktrees/orders-shipped-date     9d08b71 [work/orders-shipped-date]
```

ブランチ上にコミットされた変更記録は次の形になります。本文はリポジトリのドキュメント言語に合わせて書かれます。

```markdown
---
title: GET /orders に発送日フィルタ shipped_date を追加する
status: done
---
## Why

管理画面と運用スクリプトから、特定の日に発送された注文だけを一覧取得できるようにするため。

## Decisions

- 既存の `created_from` / `created_to` と揃え、日本時間の `YYYY-MM-DD` を受け取り不正な形式には 400 を返す仕様とした（`/design` と `/implementation/test` を適用）。
- `shipped_date` が指定された場合は `shipped_at` が空の注文を結果から除外する。

## Verification

- `npm test`: 全 48 件成功（日付境界、未発送データ、不正な日付文字列のテストを追加）。

## Follow-ups

- `GET /exports/orders.csv` は独自の絞り込みクエリを組み立てており、`shipped_date` にまだ対応していない。
```

## 3. マージの確認に答える

テストが通り、コミットに秘密情報が含まれていないことを確かめると、エージェントはマージの確認を出します。

```text
エージェント:
work/orders-shipped-date で実装と検証が完了しました。

- 変更内容: GET /orders に日本時間の YYYY-MM-DD を受け取る shipped_date フィルタとバリデーションを追加し、境界値と異常系のテストを追加しました。変更記録は .workaholic/changes/20261211-101500-orders-shipped-date.md にまとめています。
- 検証結果: npm test を実行し、全 48 件が成功しました。コミット内に秘密情報は含まれていません。

オリジンへプッシュしてプルリクエストを作成しますか。それとも手元の main ブランチへマージしますか。
```

チームでコードレビューを行う場合は「プッシュしてプルリクエストを作成してください」と答えます。その場合、先ほどの変更記録がそのままプルリクエストの本文に使われます。ここでは `main` へのマージを選んだとします。

```text
あなた:
main にマージしてオリジンへプッシュしてください。
```

エージェントは `main` へマージしてプッシュしたあと、使い終えた `.worktrees/orders-shipped-date` と作業ブランチを削除します。

あわせて、依頼の範囲外で見つけた `GET /exports/orders.csv` の未対応箇所を、引き継ぎ事項として一度だけ報告します。

## 4. デプロイの確認に答える

マージによって `main` に未リリースのコミットが生まれ、かつ `.workaholic/deployments.md` にデプロイ経路が書かれているため、エージェントは続けてデプロイの確認を行います。

```text
エージェント:
main（SHA: 9d08b71）に未デプロイの変更があります。.workaholic/deployments.md に従いステージング環境へデプロイしてよいでしょうか。

- バージョン / SHA: 9d08b71
- デプロイ先: ステージング環境 https://staging-orders.example.jp
- 実行手順: npm run deploy:staging
- 確認方法: curl -sf https://staging-orders.example.jp/health の応答とバージョン一致を確認
- 切り戻し手順: npm run rollback:staging で直前のリリースへ戻す
```

```text
あなた:
はい、ステージングへデプロイしてください。
```

エージェントはデプロイコマンドを実行し、続けて確認コマンドを走らせ、実際に観測した応答を報告して作業を終えます。

次は日常のさまざまな依頼でエージェントがどう振る舞うかを [依頼の出し方と作業の粒度](/usage/requests) で見ていきます。リポジトリ内のデプロイ定義の書き方は [デプロイ手順を書く](/team/deployments) を参照してください。
