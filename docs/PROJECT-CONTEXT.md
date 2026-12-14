# Project context

## Architecture observed

This repository builds a static personal website with Astro. The source tree includes `src/pages/`, `src/layouts/`, `src/components/`, `src/lib/`, `src/styles/`, and `public/`; `functions/` contains Cloudflare Pages middleware. Astro is the only declared runtime dependency in `package.json`. The package is private and declares Node.js `>=22.23.4`.

## Commands observed

- `npm run dev` — Astro development server.
- `npm run build` — static build.
- `npm run preview` — preview built output.
- `python3 tools/check-dist.py dist` — distribution integrity checks after build; the deploy workflow invokes this with additional required-file checks.

Do not install dependencies or run a build for documentation-only work unless specifically authorized.

## Workflows and release effects

Observed conditions in `.github/workflows/deploy.yml`:

- Pushes to `dev` and `main`, and manual `workflow_dispatch`, run the deployment workflow. It builds with Node 24, runs distribution checks, and deploys to Cloudflare Pages using the triggering branch name. For `dev`, the workflow also starts an advisory Lighthouse preview audit; that job is allowed to fail.
- For `main`, an additional FTPS upload runs, followed by a best-effort IndexNow notification. No equivalent FTPS job runs for `dev`.
- `.github/workflows/lighthouse.yml` runs after successful `Deploy` workflow completion for `main`, on its weekly schedule, or manually. Workflow-run events for other branches do not run the audit.
- The reviewed workflows have no pull-request trigger. A PR branch push is not itself a deployment trigger in these files. Never push to `dev` or `main` casually; use a reviewed PR and obtain explicit owner authorization for any merge that causes release effects.

## Dependencies, constraints, and unknowns

The package manifest identifies Astro as the sole declared dependency; the lockfile records its transitive dependency graph. Deployment uses GitHub Actions and Cloudflare Pages, with an additional FTPS publication path on `main`. Repository contents document the build and deployment checks; this context does not establish GitHub branch-protection settings, current remote protection enforcement, or live service health. Verify those separately when relevant and authorized. No other runtime or test frameworks are declared in `package.json`.

Workflow behavior can change; inspect the current workflow files and branch state before any push, PR, merge, or release-sensitive action rather than relying on this summary alone.
