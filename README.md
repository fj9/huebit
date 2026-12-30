# Local-first phone app template

A free, static web app that installs on a phone, works offline and keeps its data on the device. Built to the spec in [docs/app-spec.md](docs/app-spec.md). The work runs through the factory's existing issue process (ADR-0003, ADR-0004, ADR-0010), so there is nothing new to learn.

> Location: this folder is the template. To use it as a GitHub template repo, copy its contents to a new repo and tick Settings, Template repository.

## Start a new app

1. Create a repo from this template (private, ADR-0006).
2. `scripts/setup-github.sh` creates the labels, turns on Pages (Actions) and creates the board. Then do the two manual board steps it prints.
3. Rename the app in [src/app/config.ts](src/app/config.ts), then the title in `index.html`, the settings key prefix in `index.html`, and `name` in `package.json`.
4. Replace `public/favicon.svg`, then `npm install && npm run icons`.
5. File a **New app idea** issue and follow the flow below.

## The flow

```mermaid
flowchart LR
    I[Idea issue = epic] -->|you add spec-me| Q[queue-spec: agent-queued]
    Q -->|pdlc spec N, pdlc finish N| B[Brief PR]
    B -->|you merge| S[Stories created from the brief]
    S -->|PR per story, Closes #N| P[Story PRs, CI checks]
    P -->|you merge| D[Launch issue: done-when checklist]
```

| Step | Board status | What happens | Who |
|---|---|---|---|
| Idea | Idea | File the **New app idea** form (it is the epic) | You |
| Spec | Spec | Add `spec-me`; run `pdlc spec N` then `pdlc finish N`; merge the brief PR | You and the agent |
| Plan | Plan | Create **Story** issues from the brief, each linked to the epic | You |
| Build | Build | One branch and PR per story, `Closes #N`; CI runs typecheck, test, build | You and Claude Code |
| Review | Review | You read the PR and merge. Merging to `main` deploys to Pages | You |
| Launch | Launch | Tick every box in the [done when](docs/app-spec.md#done-when) list on the epic | You |
| Maintain | Maintain | Close the epic. File **Bug** issues from here on | You |

Only the spec stage is automated today, using `pdlc` from the factory (`scripts/pdlc`; it may move to `local-worker/scripts/pdlc`). Plan and build are done by you with Claude Code until those stages are built; they use the same labels and board so they can be automated later. The `.github/workflows/` callers call the factory at `@main`; change that one line in each if the factory moves.

## Day to day

```
npm run dev        # run locally
npm run check      # typecheck, tests, build (what CI runs)
```

Issue types: **New app idea** (epic), **Story**, **Bug**. Labels: feature, content, marketing, bug, plus the stage labels spec-me, plan-me, review-me, launch-me.
