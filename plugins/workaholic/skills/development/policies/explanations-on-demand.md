---
title: Keeping Explanations Generatable
slug: explanations-on-demand
category: development
source: https://qmu.co.jp/development/explanations-on-demand
---

# Keeping Explanations Generatable

_Directing effort toward storing information structurally in the repository rather than polishing finished deliverables, so that explanations tailored to any reader can be generated at any time._

We direct more effort toward storing information comprehensively and structurally in the repository than toward crafting a single finished explanation for a specific audience. A reader's level of understanding and desired resolution differ each time, and the same subject calls for different explanations depending on who is asking. When source information is structurally in place, explanations can be generated from it in as many forms as needed.

What we store includes not only code and facts but also the background and intent behind changes. Why a change took the shape it did is itself source information for a later explanation, and placing it outside the repository removes it from the material available for generation.

Generative AI has reduced the effort required to stand up a single explanation. That is precisely why we want to shift where effort is spent — from polishing a deliverable addressed to one reader toward preparing source information in the repository that can respond to any reader. We treat explanation not as a piece of work to be written once and finished, but as work to create a state from which it can always be generated.

## Goal (目標)

We aim for a state in which information is stored comprehensively and structurally in the repository, and explanations tailored to any reader or level of resolution can be generated at any time in any number of forms. Code, commit history, change background, and decision records are all available through `git clone` alone, and reports, diagrams, and summaries arise as things derived from that source information — explanations exist not as accumulated deliverables but as assets that can be generated.

## Responsibility (責務)

Our responsibility is to prevent a state in which information remains only inside finished deliverables or external services, and the underlying structured record never lands in the repository. When a single polished explanation is created, that deliverable can look like the knowledge itself, and the facts and decisions that underlie it can fail to remain in the repository in a structured form. Routing history into issue trackers or chat leaves the same hollow. In a setup where generative AI can quickly polish a deliverable, it is especially easy to fold information into one polished artifact and leave the source information hollow. When source information is hollow, all the AI can draw on when a different reader or a different resolution is needed is one frozen explanation, and there is no way left to reassemble the explanation for a different audience.

## Practices (実践)

### Land source information in the repository before creating a deliverable

When asked for a report or presentation, rather than immediately writing the deliverable, first land the underlying facts, decisions, and background in a structured form in the repository. Then generate the deliverable from that landed source information. When source information is in place first, a request for an explanation aimed at a different audience can be answered through generation rather than through rebuilding.

### Leave change history as Markdown in the repository

Materials larger than a commit unit — tickets, branch-level stories, and user-facing release notes — are placed as Markdown files in repository directories and pushed in the same commits as changes to the code body, not in issue trackers, chat, or internal wikis. Where AI writes much of the implementation ([Active Use of Generative AI](ai-utilization.md)), plugins ([Policy as Plugin](policy-as-plugin.md)) carry organization-level design standards, but project-specific history does not travel in organization-level artifacts, so it is placed in the project repository itself.

Practical constraints point the same way. Means for later extracting information back into the repository from project-management SaaS are limited, so accumulating history there and moving it later is difficult. We therefore decide at project start that history and decisions are left in the repository. External services may manage business or project work above the mission level, while individual tickets and decisions remain in the repository, keeping the two levels distinct.

### Do not micromanage individual tickets

Lining up work and running assignment, prioritization, and status transitions was established for tasks implemented by people, each taking from 30 minutes to several days, and it functions under those conditions. Now that LLM coding agents write much of the implementation and changes finishing in 3 to 5 minutes are common, at our scale and staffing the cost of that ceremony exceeds the work itself. For ordinary branch-level work, the developer and coding agent decide ticket creation and execution order; for work made concrete as a long-lived mission, agreed completion conditions and dependency order guide execution.

### Have commit messages generated rather than written by hand

Commit messages are not written by hand; AI coding agents generate them. The relevant ticket, actual diff, and related implementation policies are passed as context, and the motivation, changed points, verification procedure, and release preparation are written as structured text. We avoid hand-writing not for speed but to prevent quality from wavering with the writer's time or mood — a title with an empty body, predicates such as `fix` or `update` alone, or missing motivation tend to accumulate under hand-written operation.

Even so, the central record of history is the document file. Commit messages are positioned as fine-grained primary material that AI reads back from `git log` when writing stories and release notes, while the summarized history lives on the document-file side. Keeping the center in files means that even if the repository must be rebuilt because unintended files entered the history, the history itself carries over.

### Do not tidy history for appearance

Because coding agents add commits as work proceeds, reversals where a once-added feature is removed and then added again may remain until just before PR creation. We do not linearize these with squash or rebase. The history is aligned on the document-file side, and leaving the trial and error from the time often gives later workers better clues.

### Store information in composable form, not fixed narratives

Avoid leaving information locked in a single narrative tailored to a particular reader. Keep terminology consistent ([Codifying Domain Terminology](../../planning/policies/terminology.md)), put each fact in one place, and store it in a structure that allows querying and composition. When information is folded into a narrative, only one reading can be extracted; when stored structurally, explanations with different resolutions or angles can be assembled as needed.

### Treat deliverables as derived from source information

Treat reports and diagrams as things derived from the repository's source information, and use the source information as the standard. When the deliverable itself is treated as the standard and maintained by hand, it becomes double-managed alongside source information, and it becomes unclear which is the real record. This extends the idea behind generating diagrams from implementation to explanations in general.

### When in doubt, enrich source information over polishing deliverables

When uncertain about how much to store in the repository, lean toward enriching the source information rather than polishing the current deliverable. Even if only one explanation is needed right now, the more comprehensive the source information, the more room there is to generate explanations for the next different request through generation rather than rework.

## Realization with the Workaholic Plugin

We implement these practices with the internally developed [workaholic](https://github.com/qmu/workaholic) plugin. Missions record long-lived goals and their changelogs, tickets create execution units, structured commits accumulate alongside implementation, and branch stories and release notes are generated from that material. The artifacts remain traceable to one another under `.workaholic/`.

This policy itself does not depend on that plugin. As long as the direction of gathering history and intent into repository files, and the operation of having commit messages generated, are aligned, the concrete implementation means may be chosen per project.

When code and history are aligned in one clone, the next time AI touches the same code, `grep`, `git log`, and the history directories all enter the same working set. This extends the policy of making code self-explanatory through naming and structure to history as well.

### Related: Objective Technical Documentation, Diagram Generation, Codifying Domain Terminology

Related: [Objective Technical Documentation](../../implementation/policies/objective-documentation.md), [Diagram Generation from Code](../../implementation/policies/diagram-generation.md), and [Codifying Domain Terminology](../../planning/policies/terminology.md).
