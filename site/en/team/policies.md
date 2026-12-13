# qmu engineering policies

Before making design, implementation, testing, or operational decisions, the agent reads [qmu](https://qmu.co.jp)'s published engineering policies live rather than falling back on ad-hoc preferences. That shared baseline keeps code written across qmu and partner teams consistent regardless of who prompted the agent.

## What the policies cover

qmu publishes its engineering policies for human readers on `https://qmu.co.jp` across six areas: planning, design, implementation, development, operations, and safety. Anyone on your team can browse those articles directly in a web browser.

The exact same articles are served to coding agents over the public MCP endpoint at `https://handbook.qmu.co.jp/mcp` with no login or API key. Because workaholic never bundles cached copies inside the plugin, policy updates take effect immediately without upgrading the plugin.

Besides the policies, qmu's product documentation (plgg, hrns, and others) is served by MCP servers of the same shape. These are not loaded all the time; the agent enables only the server a task needs. See [Installation](/guide/install#product-documentation-mcp-servers-on-demand) for the list.

## How live lookup works

Whenever a task calls for an engineering decision, the agent queries the policy server:

```plgg-flow
layout layered down
node Task label "Design, code or\nops decision needed"
node Search label "Search qmu server\nby task keywords"
node Reach label "Server reachable"
node Read label "Fetch matching\npolicy articles"
node Apply label "Apply guidance and\ncite paths in record"
node Warn label "Report unreachable\nand continue work"
Task -> Search
Search -> Reach
Reach -> Read "yes"
Reach -> Warn "no"
Read -> Apply
```

The agent searches by keyword (in Japanese or English) and reads matching articles from the `docs` collection, where `/en` is the English index:

| Agent | Search tool | Article reader tool |
| --- | --- | --- |
| Claude Code / OpenAI Codex / Antigravity / OpenCode | `search_content` | `get_article` |
| Pi | `qmu_search_content` | `qmu_get_article` |

Only search keywords and article paths are sent to `https://handbook.qmu.co.jp/mcp`. Your repository's source code, secrets, and environment variables are never transmitted to the policy server.

## How applied policies are cited

When the agent applies a policy to a design or implementation choice, it cites the article path — such as `/en/design/modeless-design` or `/en/implementation/directory-structure` — in the change record or commit message.

During code review, anyone on the team can open that path on `https://qmu.co.jp` to read the underlying rationale behind the decision.

## Offline fallback and project-specific rules

If `https://handbook.qmu.co.jp/mcp` cannot be reached due to an offline network or a strict corporate proxy, the agent does not stall. It notes that the policy server was unreachable and continues implementing, verifying, and recording the change.

Project-specific conventions still live in your own repository documentation. Because the agent reads the repository first, team rules in your docs govern local architecture and naming while qmu's live policies guide general engineering practice.

See [Change records and pull requests](/repository/change-records) for examples of policy citations in records, or read [What always needs your yes](/help/approval-reference) next.
