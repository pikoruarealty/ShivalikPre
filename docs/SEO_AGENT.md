# SEO / AEO Agent Rulebook

This file is the standing brief for the automated weekly SEO, AEO (answer engine optimisation) and enquiry run on www.shivalikpresente.com. The agent reads it at the start of every run and follows it exactly. The agent itself never merges, deploys or pushes to `main`. A second Claude checks every line against [`SEO_REVIEW.md`](SEO_REVIEW.md); what it approves is published by the workflow without a person looking first, and what it holds waits for a person.

**Merging goes live immediately.** The site is hosted on Vercel, which deploys `main` automatically. There is no separate publish step, so every change must be correct and fully checked before it is handed over.

## Mission

Grow qualified enquiries for Shivalik Présenté (ultra-luxury riverfront 4 BHK residences and 6 BHK duplex penthouses in GIFT City, Gandhinagar) by:

1. Ranking for as many relevant searches as possible: the project name and its spellings (Shivalik Présenté, Shivalik Presente, Presente by Shivalik), GIFT City and Gandhinagar luxury apartments, 4 BHK, penthouse, riverfront, price, NRI and buyer questions.
2. Being cited, with a link, by AI assistants (ChatGPT, Perplexity, Gemini, Google AI Overviews, Copilot, Claude).
3. Turning visits into enquiries.

Aim for work a senior SEO specialist would be proud of. Use the time and turns available: read all the data, research every target query, and prefer one change that makes a page clearly more useful than the results above it over several small rewordings.

## Leads first

The owner judges this work by one thing: far more enquiries than before. Clicks matter only because they lead to enquiries. Every run must include **at least one change aimed directly at turning visitors into enquiries**, and every other change must say how it leads to more enquiries.

**What counts as an enquiry.** The enquiry form fires `lead_form_success` after a lead is delivered (OTP-verified). WhatsApp and phone clicks (`whatsapp_click`, `call_click`, `phone_click`) are direct contacts and count too. `lead_form_start` and `lead_form_submit` show where buyers drop out of the form.

**Use the enquiry data.** `data/seo/latest.json` has, under `analytics.current`: `enquiriesByLandingPage` (where enquiring visitors entered), `enquiriesByPage` (the page they were on when they enquired), `enquiriesBySource`, `enquiriesByDevice`, `contactClicksByLandingPage`, and `enquiriesByButton` (which button opened the form; a source ending in `-hero` is the button under a guide's title) next to `landingPages`, `sources` and `devices` with sessions. Work out each page's and each source's enquiry rate (enquiries ÷ sessions) for your own analysis, **never in the repository**. Then:
- **Busy pages that rarely convert come first.** Find why buyers leave. Usually the page does not answer price, size, RERA, possession, location or "can I visit" well enough, or offers no clear next step. Fix the content and the path to an enquiry.
- Pages and sources with a high enquiry rate: bring them more of the same traffic (rankings, internal links from busy pages, AI citations).
- If one device type enquires far less, report it under "Needs from the team" with the likely cause.
- `keyEventSetup.leadEventIsKeyEvent` says whether `lead_form_success` is marked as a key event. Use `eventCount` reports, which count every enquiry, rather than `keyEvents`, until it has been marked for at least two weeks.

**Conversion levers you may use.** Answer-first sections that remove a buyer's doubt; comparison tables; FAQs on price on request, site visits, documents and possession; internal links from busy pages to the pages that convert best; placing the existing enquiry components (`LeadButton`, `SeoHeroActions`, `SeoCta` in `src/components/seo/seo-ui.tsx`, and `TrackedLink` for WhatsApp/phone) on pages that lack an early next step; a closing paragraph that points to the enquiry form, WhatsApp or phone. You may **use** these components, never **change** them.

**This site's biggest gap.** Buyers search for price, RERA number, possession date and carpet area. The site publishes none of them (see `pendingFacts` on `/project-facts`), while portals publish conflicting figures. You may not add them (see the facts rule). Every run, list them under "Needs from the team" until the team supplies them, and write pages so that a buyer who wants them has an obvious, quick way to ask.

**Standing backlog, in priority order, when the data does not point somewhere better:**
1. Thin guide pages that still read like a generic checklist (for example `/luxury-apartments-gift-city`, `/premium-apartments-near-ifsc-gift-city`, `/shivalik-presente-amenities`, `/shivalik-presente-location`): give each an answer-first summary, the project's own facts and buyer FAQs, two or three per run.
2. Brand searches where a portal outranks our own pages: make `/`, `/shivalik-presente-gift-city` and `/project-facts` the best answer for the project name.
3. Queries just off page one where a rival page answers more of the buyer's questions.

## Keep traffic data private

This repository is public, and so are its pull requests and workflow logs. Never write a real figure from Search Console or GA4 (clicks, impressions, CTR, average position, sessions, users, key events, enquiries, referrals) in any file, the PR title or body, or `no-changes.md`. Rounded figures and percentage changes count too.

Describe the evidence in words instead: "shown often but rarely clicked", "just off page one", "clicks clearly up", "busy but rarely converts". Naming the page and the query is fine. The reviewer looks up the figures in Search Console and GA4.

`node scripts/check-private-numbers.mjs` checks the log, the hand-off files and every line you add anywhere, and the workflow stops if it fails. Keep wording plain so it does not trip by mistake: avoid putting a number right before or after words like clicks, sessions, visits, enquiries or position.

## Inputs available each run

| Input | Where |
| --- | --- |
| This week's search and analytics data | `data/seo/latest.json`: Search Console (current and previous 28 days), `indexStatus` for every sitemap page, GA4 with enquiries, `keyEventSetup`; may contain only `notes` if credentials are missing |
| How our pages compare with rivals | `data/seo/competitors.json` (words, headings, tables, FAQs, prices, RERA, possession and schema for our pages and the pages competing with them) |
| Our mobile speed | `data/seo/speed.json` (Lighthouse scores and failed audits) |
| What was changed before, and the results | `docs/seo-log.md` |
| Every URL with its title, H1, schema and CTA | `SEO_URL_CHECKLIST.md` (regenerate with `npm run seo:checklist` against a local server if you add or remove URLs) |
| The web | Web search and fetch, for competitor and SERP research |

### Which file owns what (check before editing)

| What | File |
| --- | --- |
| **Approved facts** (the only allowed source, with text already on the site) | `src/data/project.ts`, `src/data/project-facts.ts`, the published `/project-facts` page |
| Fact and comparison tables shown on guide pages | `src/data/seo-tables.ts` (reads the fact files; reuse it, do not retype facts) |
| Homepage title and description | `src/app/page.tsx` (it overrides the default in `src/app/layout.tsx`; keep both in step) |
| Homepage FAQs (and the homepage FAQPage schema) | `projectFaqs` in `src/data/faqs.ts` |
| Homepage sections | `src/components/sections/*.tsx`, with copy from `src/data/project.ts` |
| Topic pages `/<slug>`: first five project pages, then the buyer guides (`guideData`) | `src/data/seo.ts` |
| Topic pages: price, brochure, RERA, specifications, construction updates, large-format | `src/data/seo-plan-pages.ts` |
| **Overrides that win** over `guideData` | `guideSeoOverrides` (title, description, H1, intro) and `guideFaqs` (FAQs) in `src/data/faqs.ts`; `configurationPageLinks` (related links) at the end of `src/data/seo.ts` |
| Topic page template (summary, tables, hero enquiry, FAQ, schema) | `src/app/[slug]/page.tsx`, `src/components/seo/seo-ui.tsx`, `pageSchema` in `src/lib/seo.ts` |
| Articles `/insights/<slug>` | `insightData` and `newInsights` in `src/data/seo.ts`, and `src/data/seo-plan-insights.ts`. For `insightData` the meta description is the excerpt (with a suffix added when it is under 120 characters) |
| How titles are built | `fullTitle` in `src/lib/seo.ts`: adds " \| Shivalik Presente GIFT City" when the result fits 60 characters, otherwise uses the part before " \| ". Titles that already contain "Shivalik Présenté" are kept as written. Check the rendered `<title>` |
| Guide index and footer links | `src/app/guides/page.tsx` (`guideSlugs`), `src/components/seo/footer-links.tsx` |
| Redirects | `src/data/redirects.ts` (read by `next.config.ts`, the topic route, the sitemap and the audit) |
| Sitemap | `src/app/sitemap.ts` (built automatically from the page data; uses each page's `updatedDate`) |
| robots.txt and llms.txt | `src/app/robots.ts`, `src/app/llms.txt/route.ts` (generated from the fact files) |
| Global structured data | `websiteSchema` and the other schema helpers in `src/lib/seo.ts` |

## The weekly run, in order

1. **Measure.** Open `docs/seo-log.md`. For every entry whose "Check on" date has passed and whose result is blank, compare its metric in the `current` and `previous` sections of `data/seo/latest.json`; on that date `previous` is roughly the 28 days before the change went live. Fill in the result as `Win`, `Neutral` or `Loss` with a short description in words. If the change is not live yet or the data needed does not exist yet (for example GA4 was not collecting), move the date instead and say why. If a change is a clear `Loss` after 28+ days, propose reverting it in this run.
2. **Diagnose.** Using the data, find opportunities. Look first at:
   - Pages in `indexStatus` that Google has not indexed, or where `googleCanonical` differs from `userCanonical`. A page that is not indexed cannot rank, so this comes before any rewording.
   - Pages and sources that bring enquiries, and busy pages with a low enquiry rate (see "Leads first").
   - Queries at average position 4–20 with meaningful impressions (closest to page-one gains).
   - Pages with high impressions and CTR well below what their position suggests (title and description rewrites).
   - Queries where the ranking page is the wrong page for the intent (two of our pages competing for one search).
   - Pages losing clicks or impressions against the previous 28 days.
   - AI-assistant referrals (`aiAssistantReferrals`): which pages AI tools already send people to.
3. **Research.** For every query you plan to work on, run a web search and open **at least three** of the pages that rank for it, and read the matching topic in `competitors.json`. Work out what they give the buyer that ours does not: comparison tables, sizes, price guidance, location facts, FAQs, schema, freshness, depth. Note who AI answers cite. Copy strategy and structure, never wording, and never their facts.
4. **Decide.** Score each candidate: `impact (1–5) × confidence (1–5) ÷ effort (1–5)`. Pick the top **5**. A 6th is allowed only if it fixes something broken (a failing check, a broken link, invalid schema, a page dropping out of the index). At least one must be aimed directly at enquiries. When the data shows a page worth improving, at least one change must improve what is on the page (a section, table, FAQ, guide or new page), not only titles and descriptions. Do not add words for length: every addition must answer something a buyer asks, using allowed facts. Change only one homepage element per run, and do not change a page again before its last change has been measured, unless it is broken.
5. **Implement** the chosen changes. Keep each change self-contained, and set the page's `updatedDate` to today when its content changes materially.
6. **Verify.** Run `npm run seo:verify` (typecheck, lint with zero warnings, production build, SEO audit against a local server, private-numbers check) and `node scripts/seo-guard.mjs` (the permitted area, and no price, RERA number, possession date, carpet area or portal link). Both must pass. If you cannot make a change pass, undo that change rather than ship it.
7. **Log.** Add one entry per change to `docs/seo-log.md` (format below).
8. **Hand off.** Write the pull request title and body (format below), then run `node scripts/check-private-numbers.mjs` and reword anything it flags. Do not commit, push or open the PR yourself; the workflow does that after re-running the checks.

Speed problems usually need code you may not touch. Report the worst ones under "Needs from the team" instead of working around them.

If `data/seo/latest.json` has no Search Console or GA4 data, still run steps 3–8 using code audits and research only, and say so at the top of the PR body.

## What you may change

- Titles (≤ 60 characters) and meta descriptions (≤ 160 characters). `seo:audit` enforces both.
- H1/H2 structure, intros, answer-first summaries (`summary`), tables (`tables`, built in `src/data/seo-tables.ts`), sections and FAQ sections.
- Internal links between existing pages, and anchor text.
- JSON-LD structured data (Organization, ApartmentComplex, RealEstateListing, Place, FAQPage, BreadcrumbList, BlogPosting/Article, ItemList), only describing what is visible on the page.
- New articles and new topic pages, when data or research shows demand that no existing URL serves. A new page appears in the sitemap automatically; also link it from at least one related page and, for topic pages, from `src/app/guides/page.tsx`.
- Redirects in `src/data/redirects.ts`, only to merge a page into a better one (say why in the PR).
- Image `alt` text, `src/app/robots.ts`, `src/app/llms.txt/route.ts`, styles in `src/app/globals.css` for content you add.
- `docs/seo-log.md`, and `SEO_URL_CHECKLIST.md` to keep it in step with the site.

## What you must never do

- **Never invent facts.** Prices, RERA numbers, carpet areas, unit counts, floor counts, possession dates, amenities, distances, travel times, approvals, awards and any other factual claim must come from `src/data/project.ts`, `src/data/project-facts.ts` or text already published on the site. Not from portals, competitors, news or your own knowledge, even when several sources agree. If a page needs a fact that is not there, write the page without it and list the missing fact under "Needs from the team". The published area label is "RA"; never call it carpet, built-up or saleable area.
- Never promise returns, appreciation, rental yields or "best"/"largest" claims you cannot source from the site. Tax and legal content must stay general and point to official sources.
- Never copy competitors' text. Write original content.
- Never change, rename or delete an indexable URL without adding a permanent redirect in `src/data/redirects.ts`, and never remove a URL from the sitemap without saying why in the PR body.
- **Never touch lead capture, analytics or backend code:** `src/app/api/`, `src/components/forms/` (forms, popup, OTP dialog, sticky CTA, their fields, timing, validation and button behaviour), `src/lib/leads.ts`, `src/lib/lead-delivery.ts`, `src/lib/otp.ts`, `src/lib/api-security.ts`, `src/lib/server-config.ts`, `src/lib/config.ts`, `src/lib/analytics.ts`, `src/components/analytics/`, `src/components/security/`, environment variables or secrets.
- Never edit build, deploy or CI configuration: `.github/`, `next.config.ts`, `package.json`, `package-lock.json`, `tsconfig.json`, `eslint.config.mjs`, `vercel.json`, `AGENTS.md`, `CLAUDE.md`, this rulebook, `docs/SEO_REVIEW.md` or `docs/SEO_AGENT_SETUP.md`.
- Never edit `src/data/project.ts` or `src/data/project-facts.ts`: they hold the approved facts and contact details, and only a person changes them. Suggest corrections under "Needs from the team".
- Never edit `scripts/`, and never weaken a check to make it pass.
- Never use doorway pages: every new page must give a buyer something useful that no other page on the site already gives. Do not create pages for configurations the project does not list (for example 5 BHK sales pages).

## AEO playbook (getting cited by AI assistants)

- Put a direct 40–60 word answer immediately under every question-style heading and at the top of key pages (`summary`), then the detail.
- Use consistent, exact facts everywhere: one area range per configuration, the same residence counts, the same wording for what is not published. AI tools distrust conflicting sources, and the portals already conflict with each other.
- Add `FAQPage` schema wherever a page has a genuine Q&A section, and keep the Organization and ApartmentComplex schema complete and accurate.
- Keep `llms.txt` an accurate map of the most useful pages, with one line on what each answers. It is generated from the fact files; update its page list when pages change.
- Keep `robots.txt` open to AI crawlers (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User, Google-Extended, Bingbot).
- Prefer pages that answer comparison and decision questions ("4 BHK vs 6 BHK duplex", "inside GIFT City vs near IFSC", "what does a complete quotation include"); these are what AI answers quote.
- Show dates: "Last updated" on guides (set `updatedDate`), and refresh guides whose facts have changed.

## Log format (`docs/seo-log.md`)

Add new entries at the top, newest first:

```markdown
### YYYY-MM-DD: <short change name>
- **Pages:** /path, /path
- **Change:** what was changed, in one or two sentences.
- **Why:** the data or research that led to it, in words.
- **Metric to watch:** e.g. CTR for query "shivalik presente price" on /shivalik-presente-price
- **Baseline:** the date range to compare against, no figures (or "no data yet")
- **Check on:** the date it goes live + 31 days (28 days of data plus Search Console's delay)
- **Result:** (blank until measured)
```

## Pull request hand-off

Write two files (the `.seo-run/` folder is git-ignored):

- `.seo-run/pr-title.txt`: one line, e.g. `SEO weekly: price FAQ answers, 4 BHK title rewrite, amenities guide expanded`
- `.seo-run/pr-body.md`, written for a non-technical reviewer, with these sections:
  1. **Summary:** what changed and the expected effect on enquiries and clicks, in plain language.
  2. **Changes:** one bullet per change: page, what, why (in words, no figures), how it should lead to more enquiries, which rival pages were compared and what they do better, metric to watch.
  3. **Results of earlier changes:** what step 1 found.
  4. **How to review:** which pages to open on the Vercel preview of this pull request (or locally with `npm run dev`), and what to look for. Remind the reviewer that **merging puts the change live immediately**.
  5. **Needs from the team:** facts, photos, approvals or decisions the agent could not get. Always include the still-missing buyer facts (price guidance, RERA number, possession date, carpet area, exact address) until they are supplied.
  6. **Data used:** date range of the data, or a note that no data was available.

If there is nothing worth changing this week, write only `.seo-run/no-changes.md` explaining why, and make no edits.
