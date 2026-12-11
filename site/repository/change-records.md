# 変更記録とプルリクエスト

コミットメッセージだけでは背景や設計判断を伝えきれない変更では、エージェントが `.workaholic/changes/` の下に 1 変更につき 1 つの Markdown ファイルを作成します。このファイルは作業中の記録であると同時に、そのままプルリクエストの本文として使われます。

`.workaholic/` ディレクトリを人があらかじめ作っておく必要はありません。

## 変更記録の一生

変更記録は作業の開始時に作られ、完了または中止のステータスを付けてリポジトリの履歴に残されます。

```plgg-flow
layout layered down
node New label "作業開始時に作成\nstatus: active"
node Update label "判断・検証・別件を\n追記してコミット"
node Done label "検証完了時に更新\nstatus: done"
node Drop label "見送り時に更新\nstatus: dropped"
node PR label "プルリクエスト本文に\n再利用する"
node Keep label "削除せず履歴として\nリポジトリに残す"
New -> Update
Update -> Done "完了"
Update -> Drop "中止"
Done -> PR
PR -> Keep
Drop -> Keep
```

誤字修正や定数の微調整のように、コミットメッセージだけで理由と変更内容が十分に説明できる小さな変更では、変更記録は作成されません。また、終わった変更記録をファイル削除で閉じることはせず、`status` を更新して履歴として残します。

## ファイル名と各フィールドの意味

ファイル名は `.workaholic/changes/<YYYYMMDD-HHMMSS>-<slug>.md` の形式です。記述言語には、そのリポジトリのドキュメントで使われている言語が選ばれます。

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

フロントマターと 4 つの見出しにはそれぞれ次の内容が入ります。

| 項目 | 書かれる内容 |
| --- | --- |
| `title` | 変更内容を命令形で要約した 1 行のタイトル |
| `status` | 作業中は `active`、検証を終えてマージ可能になったら `done`、途中で採用を見送った場合は `dropped` |
| `## Why` | この変更が必要になった背景や解決したい課題 |
| `## Decisions` | 採用した設計・実装上の判断と、適用した qmu エンジニアリング・ポリシーの記事パス |
| `## Verification` | 実際に実行したテストや検証コマンドと、観測した結果 |
| `## Follow-ups` | 作業中に見つけた依頼範囲外の課題や、次に検討すべき事項 |

## 実際の変更記録の例

次は workaholic 自体のリポジトリに記録されている実際の変更記録（`.workaholic/changes/20261211-000000-agent-work-manual.md`）です。このリポジトリの内部ドキュメントは英語で運用されているため、英語で書かれています。

```markdown
---
title: Turn workaholic into an agent's work manual
status: done
---
## Why

Workaholic was a tool a person operated: they invoked `ticket`, `drive`, `story`, `ship`, `feedback`, and `qmu-policies` in order. The owner wants the opposite: the agent has the plugin loaded, the person only states what they want, and the agent runs the process, including asking for merge and deploy decisions at the right moment. Backward compatibility was explicitly not required, and smaller was better.

## Decisions

- **One skill, `workaholic`, is the whole manual** (under 4 KB, self-contained). The six skills and `references/` are gone. Gemini 4 Carbon (via `agy`) and GPT-6.2 Astra (via `codex`) both recommended one self-contained document over a manual plus references.
- **Activation is the main risk** (both reviewers): a skill is loaded lazily, so an agent may never read it for "fix this bug". `rules/AGENTS.md` is now a three-line always-on pointer; Antigravity and OpenCode 1.x load it natively, and the generated Claude Code manifest prints it from a `SessionStart` hook. Codex, Pi, and OpenCode 2.x rely on the skill description.
- **One record type**, `.workaholic/changes/<ts>-<slug>.md`, reused as the PR body, optional for changes a commit message explains. Tickets, missions, stories, feedback, and release-note files are frozen history. Follow-ups live in the change record; one the human takes up is a new change.
- **Check-ins are edge-triggered**: merge when verified and secret-free, deploy after merge when a delivery path exists, asked once and combined when merging deploys. Pushing, merging, releasing, deploying, destructive operations, and `scan-allow` additions need a yes.
- Dropped the Pi `qmu_list_collections` tool (the collection is always `docs`) and the release workflow's `release-notes/` lookup.

## Verification

- `node scripts/validate.mjs`: "All multi-harness checks passed." (11 projections, OpenCode hook, Pi extension, 1 skill).
- `agy plugin validate plugins/workaholic --strict`: "Validation passed" (skills 1, rules 1, mcpServers 1).
- Fresh Claude Code session with only this plugin, in a throwaway repository, given "add が引き算になっているので直してください": it created `.worktrees/fix-add` on `work/fix-add`, fixed and ran the test, committed, reported that the policy server was unreachable, and asked whether to merge into `main`.
- Repository text (docs, spec, manual, scripts, Pi bridge): about 43 KB before (excluding the Pi bridge), about 30 KB after (including it).

## Follow-ups

- `https://mcp.qmu.co.jp/mcp` did not resolve (DNS) from this machine during the test; the policy lookup itself is unverified.
- Activation on Codex, Antigravity, OpenCode, and Pi was not tested in a live session.
- `.workaholic/scan-allow` and `.workaholic/deployments/` still hold v1 entries for paths that no longer exist.
```

## プルリクエスト本文としての再利用

[マージの確認](/usage/merge-check-in) でプルリクエストの作成を選ぶと、エージェントは別に説明文を書き起こすのではなく、この変更記録の内容をそのままプルリクエストの本文に使います。

レビュアーはプルリクエスト画面だけで「なぜ変えたか」「どの選択肢を採ったか」「どのテストを通したか」「今回あえて触らなかった別件は何か」を確認でき、マージ後も同じ内容がリポジトリ内に残ります。

次はチームでリポジトリを整えるために任意で用意できる [デプロイ手順を書く](/team/deployments) を参照してください。
