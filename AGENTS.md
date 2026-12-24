## Agent skills

### Repositories

The Time to Go project spans four GitHub repositories.

- [time-to-go-web](https://github.com/747F00/time-to-go-web) owns the web client.
- [time-to-go-api](https://github.com/747F00/time-to-go-api) owns the API.
- [time-to-go-ios](https://github.com/747F00/time-to-go-ios) owns the iOS client.
- [time-to-go-android](https://github.com/747F00/time-to-go-android) owns the Android client.

The repositories share [747F00 Project 1](https://github.com/orgs/747F00/projects/1).

### Issue tracker

API, Web, iOS, and Android share GitHub Project 1 and track issues in their own repositories. Read `docs/agents/issue-tracker.md` when filing, linking, or coordinating issues across repositories.

### Branches and commits

Install the versioned hook in each clone with `git config --local core.hooksPath .githooks`.
Create the issue before branching. Use `<type>/<issue-number>/<kebab-case-title>`, for example `fix/21/handle-calculation-failure`. Use a positive issue number and a lowercase ASCII title with hyphens between words.

Use the Task subtypes from the issue tracker guide for branch prefixes and commit subjects. `feature/` is also accepted as a branch prefix for `feat`, consistent with the API convention. Commit subjects follow `type(scope): subject`, with an optional scope and optional breaking-change marker (`!`) before the colon.

The hook checks destination branch names and newly introduced non-merge commit subjects. It skips direct updates to `main` and `develop`, tags, and deletions. Push through a named remote and fetch it first. The hook excludes commits reachable from that remote's local tracking refs and, for an existing branch, from its remote tip. A URL-only push has no named tracking refs to use, so a new branch push can also check inherited commits. The hook checks syntax locally. Link the actual issue when opening the PR.

### Triage workflow

Use the shared GitHub Project 1 Status for triage. Read `docs/agents/triage-labels.md` when filtering the queue or moving an issue.

### Domain docs

For domain terminology and architecture decisions, see `docs/agents/domain.md`.
