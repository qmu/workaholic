# worktree とブランチ

エージェントがあなたの開いているチェックアウト上で直接ファイルを書き換えてしまうと、作業中に別ブランチを参照したり開発サーバーを動かしたりできなくなります。workaholic ではすべての変更を独立した git worktree で行うため、手元の作業ツリーは常にそのまま保たれます。

## 作成から削除までの流れ

一つの変更に対する worktree とブランチは次の順序で作られ、マージ後に片付けられます。

```plgg-flow
layout layered down
node Base label "手元の作業ツリー\nそのまま触られない"
node Create label "worktree と\n作業ブランチを作成"
node Edit label "実装・検証・コミット\n変更記録を更新"
node Merge label "承認後にベースへ\nマージ"
node Remove label "worktree と\n作業ブランチを削除"
Base -> Create
Create -> Edit
Edit -> Merge
Merge -> Remove
```

## ディレクトリ配置とブランチ名

リポジトリに別の規約が書かれていない限り、エージェントは次の形式で worktree を作成します。

```sh
git worktree add -b work/<slug> .worktrees/<slug> <base>
```

`<slug>` には変更内容を短く表す英語の識別子が入り、`<base>` にはベースブランチ名が入ります。

作成前に `.worktrees/` が Git の除外設定に含まれていることを確かめるため、作業ディレクトリ自体が誤って `main` などにコミットされることはありません。

リポジトリのドキュメントで worktree の置き場所やブランチ命名規則を別に定めている場合は、エージェントはその規約に従います。

## `git stash` を使わない理由

Git の stash スタックは一つのリポジトリに属するすべての worktree で共有されます。ある worktree で退避した変更が別の worktree と干渉する事故を防ぐため、エージェントは `git stash` を使いません。

途中の状態を保存する必要があるときは、作業ブランチ `work/<slug>` 上に作業途中であることを示す WIP コミットを作って状態を保護します。

## コミットの粒度と書き方

作業ブランチ上のコミットは、後から人がレビューしやすい単位に分けられます。各コミットメッセージには次の要素が含まれます。

- 命令形で書かれた 1 行の件名
- なぜその変更が必要か
- 何をどう変えたか
- どのチェックを実行して動作を確かめたか

## 作業の再開とマージ後の削除

エージェントは新しい依頼に着手する前、`git worktree list` を実行して既存の worktree が残っていないかを調べます。同じ課題の worktree がすでにあれば、新しく作り直すのではなくその worktree で作業を続けます。

マージの確認で承認を得てベースブランチへのマージが終わると、エージェントは役目を終えた `.worktrees/<slug>` と `work/<slug>` ブランチを削除します。中断して残った worktree を手動で整理したい場合は [トラブルシューティング](/help/troubleshooting) を参照してください。あわせてブランチ上に残る記録の仕組みは [変更記録とプルリクエスト](/repository/change-records) で説明します。
