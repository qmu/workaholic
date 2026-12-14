# 導入

workaholic を使うには、Git と、対応するコーディングエージェントのいずれか一つが必要です。qmu のエンジニアリング・ポリシーを参照するため `https://handbook.qmu.co.jp/mcp` へ HTTPS で接続できる環境を推奨しますが、接続できない環境でもエージェントはその旨を伝えたうえで作業を続行します。

## 導入で登録されるもの

どのエージェントでも、導入によって次のものが登録されます。

- `workaholic` スキル（エージェントが読む勤務マニュアル本体）
- `relay` スキル（ほかのモデルやエージェントに作業を任せる手順。[他のモデルに作業を任せる](/usage/relay) を参照）
- qmu Handbook MCP（ID `qmu`、`https://handbook.qmu.co.jp/mcp`、認証不要）
- qmu の各製品のドキュメント MCP サーバー（下表）

Antigravity、OpenCode 1.x、Claude Code では、コードを変更・出荷する依頼の前にマニュアルを読むよう伝える 3 行の常時ルールもあわせて読み込まれます。OpenAI Codex、OpenCode 2.x、Pi はスキルの説明文を手がかりにマニュアルを読み込みます。Pi では MCP サーバーへの接続を同梱のブリッジ拡張が受け持ち、サーバーごとに `<サーバー名>_search_content` と `<サーバー名>_get_article`（例：`qmu_search_content`、`plgg_flow_get_article`）を登録します。

### 製品ドキュメントの MCP サーバー

qmu の各製品のドキュメントサイトも、認証不要・読み取り専用の MCP サーバーを `/mcp` で公開しています。workaholic はこれらを qmu Handbook MCP とあわせて標準で登録するため、作業が該当製品に関わるとき、エージェントはいつでもその資料を参照できます。

| 表示名 | ID | URL |
| --- | --- | --- |
| plgg Docs MCP | `plgg` | `https://plgg.qmu.co.jp/mcp` |
| plggpress Docs MCP | `plggpress` | `https://plggpress.qmu.co.jp/mcp` |
| plggstrap Docs MCP | `plggstrap` | `https://plggstrap.qmu.co.jp/mcp` |
| plgg-flow Docs MCP | `plgg-flow` | `https://plgg-flow.qmu.co.jp/mcp` |
| hrns Docs MCP | `hrns` | `https://hrns.qmu.co.jp/mcp` |

表示名は各サーバーが名乗る名前で、各サイトの「MCP サーバーに接続」にも出ます。claude.ai や Claude Desktop でカスタムコネクタとして追加するときは、この表示名を名前に使ってください。ID はツール名や `claude mcp add` で使う名前で、変わりません。

## エージェント別の導入手順

お使いのエージェントの節だけを実行してください。リポジトリごとに導入し直す必要はありません。

### Claude Code

Claude Code の対話画面でマーケットプレイスを追加し、続けてプラグインを有効にします。

```text
/plugin marketplace add qmu/workaholic
```

追加されたマーケットプレイスから `workaholic` を有効にしてください。

### OpenAI Codex

ターミナルで次のコマンドを実行します。

```sh
codex plugin marketplace add qmu/workaholic --ref main && codex plugin add workaholic@workaholic
```

### Antigravity

リポジトリを取得し、`agy` コマンドでプラグインディレクトリを指定して導入します。

```sh
git clone https://github.com/qmu/workaholic.git && agy plugin install ./workaholic/plugins/workaholic
```

### OpenCode

`opencode.json` に次の設定を追加します。

```json
{
  "plugin": ["github:qmu/workaholic"]
}
```

または [workaholic リポジトリ](https://github.com/qmu/workaholic) ルートの `opencode.json` をコピーして使うこともできます。

### Pi

ターミナルで次のコマンドを実行します。

```sh
pi install git:github.com/qmu/workaholic
```

## 導入できたか確かめる

任意の Git リポジトリでエージェントを起動し、読み取り専用の確認を一つ依頼します。

1. エージェントを起動し、「`workaholic` スキルが読めることと、`qmu` のポリシーを検索できることを確認してください」と伝えます。
2. エージェントがマニュアルの内容を認識し、`search_content`（Pi では `qmu_search_content`）でポリシー・サーバーから記事一覧を引ければ導入は完了しています。
3. 実際に小さな変更を依頼した場合は、手元のブランチを直接書き換えず `.worktrees/` の下に作業用の worktree を作ることが動作の目印になります。

:::info[NOTE]
OpenAI Codex、OpenCode 2.x、Pi などでエージェントがマニュアルを読まずに作業を始めた場合は、最初に一度だけ「`workaholic` スキルを読んで、それに従って作業してください」と伝えてください。
:::

## 更新と削除

workaholic 独自の更新コマンドや削除コマンドはありません。プラグインの一覧表示、更新、無効化や削除の手順は、お使いの各コーディングエージェント自身のプラグインドキュメントに従ってください。

導入が確認できたら、[最初の依頼](/guide/first-request) で依頼からデプロイまでの一連の動きを体験してください。うまく動かない場合は [トラブルシューティング](/help/troubleshooting) を参照してください。
