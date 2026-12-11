# Contributor guidance

At intake, obtain the operator-provided authorized engineering policy bundle and its exact revision privately. Read the applicable project context and approved task contract before changing files. If the bundle, revision, authorization, or required context is missing or conflicts with local state, stop and ask; do not infer or silently resolve it.

Keep changes within the approved scope. Preserve existing architecture, tests, protected baselines, and release controls. Use honest, risk-based verification and report commands, results, limitations, and the exact revision tested. A documentation-only change generally needs targeted documentation/link checks; do not claim application or production behavior was tested without doing so.

Allow at most one targeted remediation round by default; if a requirement still fails, stop and escalate rather than waiving it. Do not incur unapproved spend, deploy, or mutate live systems. Never push directly to protected `dev` or `main` branches. Use an isolated branch and review route; pushes to `dev` or `main` have deployment effects described in [Project Context](docs/PROJECT-CONTEXT.md).

Read [Project Context](docs/PROJECT-CONTEXT.md) and [Quality Gates](docs/quality-gates.md) for repository-specific facts. Approved task contracts belong under `docs/requirements/tasks/`; do not amend an approved contract as part of implementation.
