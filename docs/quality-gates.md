# Quality gates

## Existing checks

The repository has no declared test or lint scripts in `package.json`. The existing publication workflow (`.github/workflows/deploy.yml`) runs `npm ci`, `npm run build`, and `python3 tools/check-dist.py dist`, then checks for required built files (`index.html`, `404.html`, `robots.txt`, `sitemap.xml`, `_headers`, `_redirects`, and `.htaccess`) before publishing. The workflow uses Node 24; the package's declared minimum is Node `>=22.23.4`.

The `dev` deployment runs an advisory Lighthouse audit against its Pages preview; the job has `continue-on-error: true`. A separate workflow audits the live site following a successful `main` deployment, weekly, or manually. That workflow tests performance budgets, so it is a live-site check, not a safe validation command for a documentation-only change. There is no PR-triggered workflow in the reviewed files.

## Verification by risk

For documentation-only changes, check scope, links and factual references against the current source files/workflows; inspect the complete diff and report the exact candidate commit and each command's exit status. Do not represent documentation checks as application tests. For application changes, use the existing build and checks appropriate to the change; do not add a new test framework as part of routine work. Scale further verification to risk and state limitations honestly.

## Release integrity

`main` triggers production publication through both Cloudflare Pages and FTPS, followed by an IndexNow notification attempt and a downstream Lighthouse workflow. Treat the tested baseline and existing distribution checks as protected: do not weaken or bypass them to obtain a pass. A push to `dev` also publishes a Pages preview. Never push directly to `dev` or `main`; an owner-approved merge is required for release effects. CI status alone is not owner release authorization.

Workflows and protections can change. Reinspect all workflow triggers and branch protection state before release-sensitive actions. This document describes observed checks, not a claim that branch protections enforce them.
