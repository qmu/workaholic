# Phrasing requests

workaholic does not expect special syntax, ticket templates, or slash commands. Describe what you want in the same plain words you would write to a teammate. The agent reads your request and chooses how much ceremony it actually requires.

## How the process scales to the request

Not every message deserves a branch, policy lookup, and change record. The agent decides how much process to run based on what you asked:

```plgg-flow
layout layered down
node Ask label "Receive request"
node Multi label "Multiple independent\nchanges"
node Split label "Split and handle\none in turn"
node Kind label "Kind of task"
node ReadOnly label "Read repository\nand answer"
node Small label "Fix in worktree,\nverify and commit"
node Full label "Policies, record,\nworktree and checks"
node CheckIn label "Pull request,\nreview and merge"
Ask -> Multi
Multi -> Split "yes"
Multi -> Kind "one"
Split -> Kind
Kind -> ReadOnly "question"
Kind -> Small "self-explanatory fix"
Kind -> Full "feature or design"
Small -> CheckIn
Full -> CheckIn
```

## Four common requests and what the agent does

### Questions and read-only investigations

```text
Trace when the billing job retries a failed charge and where alert notifications go.
```

Read-only work uses none of the change ceremony. The agent reads the code, answers your question directly, and creates no worktree, branch, change record, or pull request. If your question asks about architectural conventions, it can also read qmu's engineering policies before answering.

### Small fixes explained by their commit message

```text
Fix the spelling of "Authenication failed" on the sign-in screen.
```

A change whose commit message tells the whole story does not need a `.workaholic/changes/` file. Even so, the agent protects your working checkout: it creates a worktree under `.worktrees/`, fixes the text, runs the relevant checks, commits with a clear message, and merges it through a reviewed pull request.

### Features, refactors, and bug fixes involving decisions

```text
Verify HMAC signatures on incoming payment webhooks and reject invalid requests with 401.
```

Substantive changes run the full manual. The agent inspects the repository, asks any open questions together before starting, consults qmu's engineering policies, works in an isolated worktree, maintains a change record in `.workaholic/changes/`, runs checks, merges through a reviewed pull request, and checks in for deployment.

### Several independent changes in one message

```text
Fix the UTF-8 encoding bug in CSV exports and add a last-login column to the admin users table.
```

When a single prompt contains multiple independently shippable changes, the agent does not bundle them onto one branch. It tells you that these are separate changes and takes them one after another so each commit, pull request, and potential rollback stays focused.

## Resuming work in flight

If you close your terminal mid-task or return the next morning, you do not start from scratch. At the start of every task, the agent checks `git worktree list` and inspects active records in `.workaholic/changes/`.

When matching work is already in progress, the agent continues in that existing worktree and change record instead of opening a duplicate branch.

Read [Questions and scope](/usage/clarifications) to see how the agent decides what to ask before starting, and [Pull requests and merging](/usage/merge-check-in) for what happens once checks pass.
