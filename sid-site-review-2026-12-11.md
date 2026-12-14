# Sid site voice review — 2026-12-11

Reviewed by Sid against voice.md, character.md, facts.md.
No edits made. These are suggestions for Bax to approve before anything changes.

Severity key: P1 = hard rule violation (employment status, name, em dash, banned phrase). P2 = character inconsistency or canon mismatch. P3 = voice / SEO improvement.

---

## P1 — Hard rule violations

---

FILE: src/pages/now/index.astro (line 35)
ISSUE: Employment-status disclosure. "After three and a half years leading platform engineering teams at Fanatics Betting and Gaming, I am focused on what comes next" reads as an availability signal. The /now page skill note says this is the canonical violation to fix: "Work" section should become current focus and professional direction, not a between-jobs announcement.
SUGGESTION: Replace the paragraph with a neutral current-focus frame. Suggested replacement:
"My focus is on agentic engineering workflows, organizational design for human + AI teams, and the question of what engineering leadership looks like when the team includes both people and agents. I build, I write, and I look for interesting conversations. <a class=\"textlink\" href=\"/contact/\">Reach out</a>."

---

FILE: src/pages/now/index.astro (line 81)
ISSUE: Son's name ("Bruce") is used without per-post approval. voice.md hard rule: "identifiable family information, including name and images, requires explicit per-post approval." facts.md says "son (plays goalie; name/images require per-post approval)."
SUGGESTION: Replace "Building Bruce's first gaming PC for Christmas" with "Building my son's first gaming PC for Christmas."

---

FILE: src/pages/index.astro (line 87) + schema (line 29)
ISSUE (line 87, hero lede): "Most recently, at Fanatics Betting and Gaming, I led the teams behind content delivery, the CMS, and shared platform services for a sportsbook and retail product on web and mobile." Combined with the spec table row on line 102 ("Most recent role: Senior Engineering Manager, Fanatics Betting and Gaming (March 2023 – September 2026)"), the page clearly signals that the most recent role ended and there is no current employer -- a recruiter reads this as "currently available."
NOTE: The skill notes that the homepage has this employment-status language in multiple places and the /now page fix is the more direct violation. The homepage spec table is a factual résumé surface and is likely intentional. Flag for Bax's judgment -- but the hero lede's "Most recently" phrasing is avoidable.
SUGGESTION (hero lede only, the spec table is Bax's call): Consider removing "Most recently" and simply naming the last role inline: "I have led engineering teams at Fanatics Betting and Gaming, Carvana, and Rosetta Stone, among others." Or restructure so the hero focuses on capabilities rather than recency.

---

FILE: src/pages/contact/index.astro (line 28)
ISSUE: "Let's talk about your engineering organization." The h1 invites the recruiter/hiring manager conversation directly and pairs with "My profile there has my full work history and recommendations" (line 29). This is functionally a job-search page. The skill notes that this page carries employment-status language in four places including ogDescription.
NOTE: The ogDescription ("Engineering leader, still in the details. Reach out on LinkedIn.") is clean and does not violate the rule. The lede on line 29 is also fine. The h1 alone is the issue -- it frames the page as "hire me" rather than "get in touch."
SUGGESTION: Replace h1 with a neutral invitation: "Get in touch." or "Let's talk." (Matches the homepage contact section h2 on line 346, which uses "Get in touch." -- that's consistent and clean.)

---

## P2 — Character / canon mismatches

---

FILE: src/pages/index.astro (line 206)
ISSUE: "What I am looking for is humble, communicative, and willing to work. Skills are teachable. Being a good teammate is not." The canon (voice.md, character.md) captures his hiring philosophy as: hire for humility, communication, and willingness to learn -- and explicitly notes "Collaboration can improve through coaching." The line "Being a good teammate is not [teachable]" contradicts the nuanced canon position that collaborative behavior is not inherently unteachable, just harder to coach than technical skill.
SUGGESTION: Replace with: "What I am looking for is humble, communicative, and willing to learn. Skills are teachable. The drive to show up for a team is a lot harder to coach." (Preserves the voice without contradicting the canon's more careful framing.)

---

FILE: src/pages/ideas/what-keeps-engineers/index.astro (line 96)
ISSUE: "At a previous organization, which I won't name, I watched a hiring manager hire almost entirely for technical ability and seemingly ignore soft skills. His team ran mechanically. There was little to no camaraderie, and they often disagreed in public. Working with them from the outside was painful." This anecdote describes a named observation of colleagues' behavior. character.md says: "criticize blame-shifting, generic advice and decisions that neglect team outcomes, not presumed motives" and the story-bank/character doc notes this kind of observation requires care with attribution. The framing "His team ran mechanically...Working with them from the outside was painful" gets close to punching at a person who might be struggling.
SUGGESTION: This is a P2 flag, not a demand to remove it. Consider softening the framing to remove "painful" and shift to observed outcome rather than observed character: "Without that layer, teams tend to function mechanically. What I saw from the outside was high output and low cohesion -- and high turnover followed." This keeps the lesson without the personal critique of a colleague.

---

FILE: src/pages/ideas/innovation-sprint/index.astro (line 65)
ISSUE: "Rosetta Stone had innovation sprints built into their culture before I arrived. They continued until the company was disbanded." This names Rosetta Stone as a former employer (which is permissible per facts.md, as Rosetta Stone is explicitly named in the canon for site pages) and describes their "disbanding" -- this is public knowledge, but "disbanded" may imply something more negative than what actually happened (they were sold/restructured). Minor reputational/accuracy flag.
SUGGESTION: Consider replacing "They continued until the company was disbanded" with "They continued through my time there." This is accurate, removes the edgy characterization, and doesn't require knowing what happened after Bax left.

---

FILE: src/pages/index.astro schema (line 29) and AI Work / TechDrift pages
ISSUE (minor, P2): The Person schema `description` on the homepage (line 29) includes "specializing in platform engineering, observability, AI-augmented workflows, and building high-retention engineering teams." This is accurate but slightly resume-flavored for a schema field. It is also indexed by Google and surfaces in some rich results. No hard-rule violation, but it reads differently from the warmer, more specific voice on the page itself.
SUGGESTION: Optional. If the schema description is ever updated, a tighter version: "Engineering leader with 20+ years building reliable platforms, shipping with AI, and growing teams that stick around." (This matches the existing meta description on line 75 exactly -- consistent and already on the page.)

---

## P3 — Voice and freshness improvements

---

FILE: src/pages/now/index.astro (frontmatter, line 12)
ISSUE: `dateModified: "2026-11-28"` -- the schema date is from November. The page has a visible "Updated November 2026" timestamp but the content references building a Christmas PC (a December activity), suggesting this was updated in December without bumping the schema date. Google uses dateModified as a freshness signal.
SUGGESTION: Update `dateModified` to `"2026-12-11"` (today) and change the visible "Updated November 2026" timestamp to "Updated December 2026" if any content changes are made to the page. The /now page is meant to be live; a stale November date undercuts that.

---

FILE: src/pages/now/index.astro (line 19)
ISSUE: The meta `description` says "Updated November 2026" -- this is surfaced directly in Google snippets and reads stale in December.
SUGGESTION: Change to "What David Wayne Baxter is doing right now: active projects and current focus areas. Updated December 2026."

---

FILE: src/pages/index.astro ("Also building" section, line 276)
ISSUE: "Building things when the terminal is more interesting than the couch, which is most of the time." This is a good warm line. Minor note: "which is most of the time" softens it slightly. The canon voice prefers flat, specific statements. This is a P3 and purely optional.
SUGGESTION: Consider: "Building things when the terminal is more interesting than the couch. Which is most of the time." Two sentences give it more weight without changing the meaning.

---

FILE: src/pages/ideas/innovation-sprint/index.astro (OG image, articles.js line 87)
ISSUE: This essay uses `og-ideas.jpg` (the chess board image). The essay is specifically about engineering culture and sprints -- a more specific image would improve click-through on social shares. The generic chess board is the same image used as the Ideas index fallback.
SUGGESTION: Consider assigning a more thematically appropriate OG image. Available options from the asset inventory: `fun`, `engineering-lab`, or `ai` tiles. Alternatively, commission/stage a new image for this article when other site work is in flight.

---

## Clean surfaces (no issues found)

- src/pages/connect/index.astro: lede and ogDescription both use correct "Hockey goalie dad" (not "Hockey dad"). CTA is neutral ("Get in touch"). Clean.
- src/pages/experience/index.astro: No employment-status language beyond factual role history. The contact section uses "Interested in a conversation?" -- neutral, not "hire me." Clean.
- All five essays (ai-and-engineering-leadership, ai-trust-bottleneck, what-keeps-engineers, ai-agents-team-of-juniors, innovation-sprint): No em dashes, no double hyphens, no banned phrases. Voice is consistent with the character -- specific, dry, teacherly without being preachy. Clean.
- src/pages/ai/techdrift/index.astro: Does not use "signal" in a way that violates the naming rule (uses "signals" as a product noun, not "signal board" in copy). Clean.
- src/pages/fun/the-kindness-claus/index.astro: Does not mention @davidwaynebax or cross-promote. Instagram handle for @thekindnessclaus appears only once, correctly. No crossover. Clean.
- src/lib/articles.js: No pages falling back to og-default.jpg. All articles have specific OG images. Clean.
- No em dashes (U+2014) found anywhere in src/. Clean.

---

## Summary by priority

P1 (fix before next publish):
1. now/index.astro line 35 -- employment-status signal in Work section
2. now/index.astro line 81 -- son's name without approval
3. contact/index.astro line 28 -- h1 "Let's talk about your engineering organization"

P2 (fix when editing those pages):
4. index.astro line 206 -- "Being a good teammate is not [teachable]" contradicts canon
5. what-keeps-engineers line 96 -- "painful" observation of a named colleague pattern
6. innovation-sprint line 65 -- "disbanded" characterization of Rosetta Stone

P3 (optional / SEO):
7. now/ dateModified and meta description -- stale November date
8. index.astro "Also building" paragraph -- minor voice tightening
9. innovation-sprint OG image -- generic chess board
