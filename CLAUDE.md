# Claude instructions

Before acting, read and follow the repository root [AGENTS.md](AGENTS.md). It is the required entry point and defines the private intake, authorization, scope, and fail-closed rules. Also consult [Project Context](docs/PROJECT-CONTEXT.md), [Quality Gates](docs/quality-gates.md), and the approved task contract relevant to the requested work.

Do not proceed with changes if the operator-provided authorized policy bundle or its exact revision is missing, conflicts with local state, or cannot be verified privately at intake; stop and ask. Keep work scoped, verify proportionally and report actual results. Do not make unapproved spends or deployments, and do not push directly to protected branches.
