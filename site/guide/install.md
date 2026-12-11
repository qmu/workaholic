# 導入

普段使っているエージェントのハーネスに workaholic を一度導入します。導入後にリポジトリごとの初期設定や専用コマンドの呼び出しは必要ありません。

## ハーネス別の導入手順

### Claude Code

Claude Code 上でマーケットプレイスを追加し、続けて `workaholic` を有効にします。

```text
/plugin marketplace add qmu/workaholic
```

### OpenAI Codex

```sh
codex plugin marketplace add qmu/workaholic --ref main && codex plugin add workaholic@workaholic
```

### Antigravity

```sh
git clone https://github.com/qmu/workaholic.git && agy plugin install ./workaholic/plugins/workaholic
```

### OpenCode

`opencode.json` に `"plugin": ["github:qmu/workaholic"]` を追加します（リポジトリの [`opencode.json`](https://github.com/qmu/workaholic/blob/main/opencode.json) をそのままコピーしても構いません）。

```json
{
  "plugin": ["github:qmu/workaholic"]
}
```

### Pi

```sh
pi install git:github.com/qmu/workaholic
```

## 導入で登録されるもの

どのハーネスでも、次の二つが登録されます。

- **`qmu` MCP サーバー**（`https://qmu.co.jp/mcp`）: qmu の技術方針を認証なしでその都度取得するための接続先です。方針のコピーをローカルにキャッシュしたりコミットしたりしません。Pi では同梱の `pi/qmu-mcp.ts` が `qmu_search_content` と `qmu_get_article` の 2 ツールとしてこのサーバーに接続します。
- **`workaholic` スキル**: 勤務マニュアル全文を収めた単一の Markdown ファイル（`SKILL.md`）です。

スキルは必要になった時点で読み込まれる仕組みのため、workaholic にはマニュアルへの常時ポインタである 3 行のルール `rules/AGENTS.md` も含まれています。コードを変更・出荷する依頼を受ける前に `workaholic` スキルを読むよう指示するもので、**Antigravity**、**OpenCode 1.x**、**Claude Code** はこのルールを自動で読み込みます。**OpenAI Codex**、**OpenCode 2.x**、**Pi** は、機能追加・不具合修正・リファクタリング・テスト作成・コミット・PR・リリース・デプロイを列挙した `workaholic` スキルの説明文（`description`）を手がかりにマニュアルを読み込みます。

## 動作の確認

任意の Git リポジトリでハーネスを開き、`workaholic` という名前を出さずに普段の言葉で小さな変更を依頼します。エージェントが `.worktrees/<slug>`（ブランチ `work/<slug>`）に作業環境を切り、元のチェックアウトを汚さずに検証とコミットを済ませ、PR を開くかマージするかを尋ねてくれば導入は完了です。各工程の詳細は[エージェントの働き方](/guide/how-it-works)を参照してください。
