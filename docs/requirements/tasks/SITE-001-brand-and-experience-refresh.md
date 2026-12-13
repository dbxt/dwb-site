# SITE-001 — Brand and experience refresh

Status: **approved** by Bax in chat, 2026-12-12
Owner: Bax (approves). Product requirements, design and implementation: Claude, per Bax 2026-12-12.
Repository / issue: this repository; one bundled PR targeting `dev`
Standards revision: the authorized policy bundle, latest revision at intake (supplied privately)
Base: `origin/dev` at `2db0ee9` (includes the unreleased homepage voice updates, which Bax wants to ship)

## Product goal and success measures

Turn the site from a résumé in HTML into a credible, personal, easy-to-scan presence for an engineering leader, without a visual redesign.

Measured at the end:
- Home: ≤ 6 sections, ≤ 600 words of main copy, ≤ 4,500 px tall at 390 px, primary CTA within the first 900 px at 390×844.
- 0 console errors (including CSP) on every page.
- 0 WCAG AA contrast failures in light and dark themes.
- Existing Lighthouse CI budgets still pass.
- Every page has one purpose and one next action, as listed in the design reference.

## Scope

**A. Copy and disclosure fixes**
- A1 Remove employment-status framing outside /experience/: "Most recent role" rows, "Most recently", "after I left / after leaving", the /now "what comes next" paragraph, and the Contact h1.
- A2 /now: "my son's" in place of the first name; rewrite per the design reference; current month.
- A3 Kindness Claus story: remove the age reference only. The rest stays. Keep the Instagram link.
- A4 Hiring principle on Home and Experience: the approved replacement copy.
- A5 Innovation-sprint essay: no employer names; "They continued until the company was acquired and the whole team was let go."
- A6 What-keeps-engineers essay: the approved softened sentence, without "and people leaving".
- A7 Employer names removed from essays; kept on /experience/ and in case-study context.
- A8 Education and early-career years removed, and "no degree" removed from the site; "20+ years" is the only tenure figure outside /experience/.
- A9 Credentials removed from Home; the "Listed skill" row removed from AI Work.
- A10 TechDrift wording: no "signal board" or "signal products". Laya may be named.
- A11 Lab overview pages: generalize product and version detail and agent names; keep them in how-to guides.
- A12 Drop-shipping project called "my first AI business" on overview pages.
- A13 Sprint Ledger intro reordered so guidance-only and no ranking come first.
- A14 One positioning line: "Engineering leader" plus a scope line, in the title tag, OG cards and schema `jobTitle`. Remove job titles from `knowsAbout`; prune `sameAs` to current handles; fix the Bluesky label.
- A15 Testimonials: three named quotes, no duplicate.

**B. Structure and design**
- B1 Home rebuilt to: hero → results (3) → start here (Work, Writing, About) → quotes (3) → latest (3) + follow links → say hello.
- B2 New /about (philosophy, how I lead, curiosity, off the clock).
- B3 Nav: About · Work · Writing · Now · Contact. Labels only; existing URLs kept (/ai/ shows as "Work", /ideas/ as "Writing"). LinkedIn moves out of the nav.
- B4 Work index grouped "At work" / "On my own time"; the content-delivery case study is listed there too (its URL is unchanged).
- B5 /connect merged into /contact; `/connect/` → `/contact/` 301.
- B6 Contact page sorted by purpose. **No email address, phone number or street address anywhere in page source.**
- B7 Contact form: Turnstile-protected, delivered server-side by a Pages Function. The destination address is stored only as a deployment secret. Ships only after C1.
- B8 Accent: light #a83f1f, dark #E8703F; retire #f0996e. Fraunces for all headlines.
- B9 Bordered cards replaced by ruled rows; stock images removed from Writing; the TechDrift live iframe on AI Work replaced by a dated screenshot plus link.
- B10 Atom feed at `/feed.xml` (writing, work, lab) with autodiscovery links.
- B11 /colophon: stack, analytics, and the approved AI-authorship note.
- B12 Page-specific OG cards for Home, About, Experience, Now and Work.

**C. Platform**
- C1 Serve the apex from Cloudflare Pages; retire the FTPS host and its workflow job. One source for headers and redirects. **Gated (see Acceptance).**
- C2 Analytics: cookieless self-hosted Matomo only; remove GA4. The CSP allows exactly the hosts in use.
- C3 Extend `tools/check-dist.py`: fail if an external script host is missing from the CSP; fail if a mailto: link or email-address pattern appears in dist; warn when a title exceeds 60 characters, a description exceeds 160, or /now `dateModified` is older than 45 days.

## Non-goals

No framework change, new dependencies (beyond what the form requires, if any; each one listed in the PR), URL renames, newsletter, comments, speaking page, or LinkedIn and social profile changes. No new leadership case study, new headshot or Rocket photo; those wait on Bax content, tracked in `docs/TODO.md`.

## Dependencies and constraints

- C1 must be complete before B7, and before removing `public/.htaccess`.
- A push to `dev` publishes a preview and a push to `main` publishes production. The PR branch push itself deploys nothing. Merges need explicit owner approval each time.
- Zero new spend. Cloudflare free tiers only. If form delivery needs a paid or third-party service, stop and ask.
- Any copy not in the design reference is drafted and shown to Bax before merge.

## Design reference and exact revision

The static prototype and audit supplied privately at intake (fingerprint `af7e05cad5cb38ef`; 10 pages at 1440, 768 and 390 px, light and dark). Where the prototype marks a line as needing Bax, use the approved answers recorded at intake.

## Data and edge cases

- Theme: light, dark and system, with and without JS.
- Widths: 320, 390, 768, 1024, 1440, 1920, 2560.
- Feed with entries that have no image or a modified date only.
- Form: empty fields, oversized input, failed Turnstile, delivery failure (user sees an error and the LinkedIn fallback), rate limiting.
- Old links: `/connect/` and any anchors linked from LinkedIn (`/#results`, etc.).

## Open decisions / blockers

- Form delivery mechanism to confirm during C1/B7 (Cloudflare email binding vs. stop-and-ask).

## Requirements

| ID | Mandatory? | Expected observable behavior | Verification method |
|---|---|---|---|
| REQ-001 | Yes | No status framing outside /experience/ (A1) | grep dist for the listed phrases; visual check |
| REQ-002 | Yes | /now uses "my son's"; no first name (A2) | grep dist |
| REQ-003 | Yes | Kindness Claus: age reference gone; Instagram link present (A3) | grep; DOM check |
| REQ-004 | Yes | Hiring copy replaced on Home and Experience (A4) | grep for the old phrases |
| REQ-005 | Yes | Essays contain no employer names; approved sentences present (A5–A7) | grep the essay pages |
| REQ-006 | Yes | No education or pre-2011 years and no "no degree"; no credentials on Home (A8, A9) | grep |
| REQ-007 | Yes | No "signal board" or "signal products" wording (A10) | grep |
| REQ-008 | Yes | One title string across title, OG cards and schema; `knowsAbout` has no job titles (A14) | schema dump plus grep |
| REQ-009 | Yes | Home meets the size and CTA measures in Goal (B1) | headless full-page capture at 390 and 1440; word-count script |
| REQ-010 | Yes | Nav has 5 items with correct `aria-current` (B3) | DOM check on every page |
| REQ-011 | Yes | `/connect/` returns 301 to `/contact/` (B5) | `curl -I` on the preview |
| REQ-012 | Yes | No email address, phone number or mailto: anywhere in dist (B6) | check-dist rule (C3) |
| REQ-013 | Yes | Form delivers to Bax and handles the failure cases; no address in client code (B7) | test submission on the preview; source inspection; negative tests |
| REQ-014 | Yes | Contrast ≥ 4.5:1 for text in both themes (B8) | contrast script on all templates |
| REQ-015 | Yes | Valid Atom feed, discoverable from every page (B10) | W3C validator; DOM check |
| REQ-016 | Yes | 0 console errors and only Matomo as analytics (C2) | headless console and network capture on 6 representative pages |
| REQ-017 | Yes | Apex served by Pages with the expected security headers; FTPS job removed (C1) | `curl -I`; workflow diff |
| REQ-018 | Yes | check-dist enforces the new rules and fails on broken fixtures (C3) | run against good and bad fixtures |
| REQ-019 | Yes | No horizontal overflow; screenshots at all widths and themes match the design reference intent | headless matrix (7 widths × 2 themes × key templates) |
| REQ-020 | Yes | Lighthouse CI budgets pass | existing workflow on the preview |
| REQ-021 | No | Page-specific OG cards (B12) | card preview |

## Acceptance

- The approved contract commit is recorded in the PR.
- Commands: `npm ci`, `npm run build`, `python3 tools/check-dist.py dist`, plus the verification scripts listed above, with exit codes reported.
- Viewport and theme matrix as above, with screenshots attached to the PR evidence comment.
- Independent review in a fresh context against this contract before merge.
- **Release gates (each needs Bax's explicit go):** (1) merge to `dev` (preview deploy); (2) C1 hosting cutover (DNS and host change), with a rollback plan that restores the FTPS deploy and the previous DNS; (3) merge to `main` (production).
- One targeted remediation round, then stop and report.
- Rollback: revert the merge; for C1, restore the previous apex DNS target and the FTPS job from the reverted commit.
