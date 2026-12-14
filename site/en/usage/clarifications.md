# Questions and scope

An agent that guesses product contracts wastes work, while an agent that asks where the tests live wastes your attention. workaholic sets strict rules for what the agent finds out by itself and when it interrupts you.

## Read first, ask together

Upon receiving a request, the agent inspects the codebase, tests, configuration, docs, and any active change records before asking anything:

```plgg-flow
layout layered down
node Start label "Receive request"
node Repo label "Read codebase and\nactive records"
node Need label "Anything unanswerable\nfrom the repo"
node Ask label "Ask all questions\ntogether once"
node Go label "Begin work\nin worktree"
Start -> Repo
Repo -> Need
Need -> Ask "yes"
Need -> Go "no"
Ask -> Go "answered"
```

When several points need clarification, the agent groups them into one message before writing code rather than asking piecemeal across multiple turns.

## What the agent discovers vs. what it asks

The agent only asks questions that the repository cannot answer and that it should not guess on your behalf. Those fall into three areas:

| Area | Found directly in the repository | Asked up front when unspecified |
| --- | --- | --- |
| Scope | Existing screens, shared helpers, related modules, test layout | Whether existing database rows should be backfilled or adjacent endpoints included |
| Contracts | Current route naming, error payload format, TypeScript or schema types | Fields of a newly exposed response or whether a breaking change is acceptable |
| Lasting trade-offs | Libraries in use, current database tables, directory layout | Schema partitioning choices or latency versus strict consistency trade-offs |

Everything already evident from the repository — such as how to run tests, how errors are formatted, or where modules belong — is followed without asking.

## Giving context up front

When you already know the boundary of a task, stating it in one extra sentence lets the agent skip pre-work questions altogether:

```text
Shorten password-reset token expiry from 24 hours to 1 hour.
Leave already issued tokens untouched and apply the new lifetime only to newly created tokens.
```

Because the scope question around existing tokens is answered in the prompt, the agent proceeds straight to creating a worktree and implementing the change unless the codebase reveals another ambiguity.

## Mid-work scope check-ins

Once implementation starts, the agent does not pause over routine coding choices. It checks in mid-task only when a discovery would alter the requested outcome or requires a decision that belongs to your authority.

While waiting for your answer to any question, the agent continues work that does not depend on that decision.

See [Pull requests and merging](/usage/merge-check-in) for how completed changes are reviewed and merged, or [Troubleshooting](/help/troubleshooting) if the agent asks too much or too little in your repository.
