# 他のモデルやエージェントに作業を任せる

依頼の中でモデルやエージェントの名前を挙げると、いま使っているエージェントがほかのエージェントを呼び出して、作業の一部を任せます。この働きは workaholic に同梱の `relay` スキルが受け持ちます。Claude Code（`claude`）、OpenAI Codex（`codex`）、Antigravity（`agy`）は、どれも画面を開かずにコマンドとして動かせます。そのため、この3つのどれから依頼しても、残りの2つや同じエージェントの別のモデルを呼び出せます。

## 依頼の例

特別な書き方は要りません。使いたいモデルの名前と、何をさせたいかを書きます。

```text
carbon high と astra で設計して、sol fast で実装して。
```

```text
この差分を codex にレビューさせて。
```

```text
opus に設計の妥当性を聞いてから進めて。
```

## 名前の読み取り方

おおまかな名前から、エージェントとモデルを次のように決めます。はっきりしない名前や使えない名前のときは、いちばん近いものを選び、どれを選んだかを伝えます。

| 依頼での呼び方 | 呼び出すエージェント | 例 |
| --- | --- | --- |
| carbon、neon、hydrogen（Gemini） | `agy` | 「carbon high」→ `gemini-4-carbon-high` |
| astra、sol、terra、luna（GPT） | `codex` | 「astra 6.3」→ `gpt-6.3-astra`（版の指定がなければ最新） |
| opus、sonnet、fable、haiku | `claude` | 「opus」→ `claude --model opus` |
| low 〜 max | 推論の深さ | 「high」→ 各エージェントの effort 指定 |
| fast | Codex の高速枠 | `-c service_tier=fast` |

## エージェントの動き

呼び出したエージェントに任せきりにはしません。いま使っているエージェントが指揮役として、依頼文を書き、返ってきた答えを読み、結果を自分で検証します。

```plgg-flow
layout layered down
node Ask label "依頼を受ける"
node Design label "設計\n指名されたモデルが読み取り専用で並行"
node Review label "レビュー\n設計か差分を読み取り専用で"
node Plan label "計画\nファイルが重ならない作業に分ける"
node Impl label "実装\n作業ごとに書き込み可能なモデルを並行"
node Verify label "検証\n指揮役が差分を読みチェックを実行"
Ask -> Design
Design -> Review
Review -> Plan
Plan -> Impl
Impl -> Verify
Verify -> Impl "失敗したら\n出力を添えて差し戻す"
```

- 作業はリポジトリ内の worktree（`.worktrees/<作業名>`）で行います。依頼文と答えはその中の `.relay/` に置き、Git には含めません。
- 設計とレビューを任せるときは読み取り専用で、実装を任せるときだけ書き込みを許します。どの呼び出しでも必要最小限の権限を選び、確認をすべて飛ばす `--dangerously-*` や `bypassPermissions` は使いません。
- Claude Code から呼び出すときは、許可したコマンドでも `--dangerously-*` を含むものは拒否ルールで止めます。Antigravity の許可ルールはコマンドの先頭で照合するためフラグだけを拒否できず、指揮役が実行前にコマンドを一つずつ確かめます。
- 答えが空のときは、終了コードが成功でも失敗として扱います。Antigravity は読み取り専用のモードではサンドボックスの外のコマンドを実行できず、何も答えずに終わることがあります。そのため確認に要るもの（ヘルプやログなど）は指揮役が先に `.relay/` に用意し、コマンドを実行しないよう伝えます。
- 並行して動かした呼び出しは一つずつ終わりを待ち、どれか一つでも失敗すれば気づけるようにします。
- 並行して書き込むモデルどうしがファイルを共有するときは、それぞれに別の worktree を用意します。
- 呼び出し先がどれでも、マージ・リリース・デプロイの前にあなたの確認を求める点は変わりません。

## 使う前の準備

- 呼び出したいエージェントのコマンド（`claude`、`codex`、`agy`）を同じマシンに入れ、それぞれログインを済ませておきます。
- 呼び出しにはネットワークと、呼び出し先の設定ディレクトリ（`~/.claude`、`~/.codex`、`~/.gemini`）が必要です。サンドボックスの中で動いているエージェントは、呼び出しをサンドボックスの外で実行する許可を求めます。Claude Code のサンドボックスの除外設定（`sandbox.excludedCommands`）を変えるかどうかは、あなたが決めます。
- 呼び出し先は Claude Code、OpenAI Codex、Antigravity の3つです。OpenCode と Pi からも依頼はできますが、この2つを呼び出し先にすることはできません。
