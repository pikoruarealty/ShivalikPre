# SEO / AEO Change Log

Every SEO change is recorded here with the period to compare against and a date to check its effect. This file is public, so it never contains traffic figures: evidence is described in words. The weekly agent reads this file first, fills in results that are due, and adds new entries. Format: see `docs/SEO_AGENT.md`. Newest entries first.

Note for the first entries: when they were written, Google Analytics was not yet collecting data and the agent had no Search Console access. Their baselines are therefore "the 28 days before go-live" in Search Console, and for enquiries "the first full 28 days after GA4 starts collecting".

### 2026-12-28: Project facts page now leads to an enquiry
- **Pages:** /project-facts (also /llms.txt, which describes it)
- **Change:** Added the existing enquiry button and WhatsApp link under the title and a closing enquiry section; before, the only action in the page itself was a PDF download. The list of "verification pending" items is now a table of what is not published and what to request instead, with links to the price, floor plan, brochure, RERA and construction pages. Added a quick answer, the published privacy, outlook and amenity facts, five buyer FAQs with matching schema, and a title and description that include the names people search for. The PDF is still offered, lower on the page.
- **Why:** The page answers the questions buyers ask just before enquiring, but gave them no way to enquire. "Presente by Shivalik" is searched often and portals compete for it with price, RERA and possession FAQs. Google has not yet indexed the price, brochure and RERA pages, so they also gain direct links from a page it does crawl.
- **Metric to watch:** GA4 enquiries and WhatsApp clicks on /project-facts, including the button source `project-facts-hero`; impressions and clicks for "presente by shivalik"; index status of the price, brochure and RERA pages.
- **Baseline:** 2026-11-28 to 2026-12-25 in Search Console; no useful GA4 data yet.
- **Check on:** 2027-01-28
- **Result:**

### 2026-12-28: Specifications page rewritten around the published features
- **Pages:** /shivalik-presente-specifications (also /llms.txt)
- **Change:** Replaced the generic checklist with a quick answer, a table of the published features (size, levels, internal height, private lift foyer, walls, decks, outlook) and what to request for each, a table of what a full schedule should state, shorter sections, five buyer FAQs, a new title and description, and links to the price, floor plan and brochure pages.
- **Why:** It is among the most visited pages from Google after the homepage, mainly from searches for the project name, but told buyers almost nothing about the homes. Portal pages list specifications in scannable groups with FAQs.
- **Metric to watch:** GA4 enquiries starting on this page; clicks and click-through rate for "shivalik presente" on this page.
- **Baseline:** 2026-11-28 to 2026-12-25 in Search Console; no useful GA4 data yet.
- **Check on:** 2027-01-28
- **Result:**

### 2026-12-28: Location page answers where the project is and how to visit
- **Pages:** /shivalik-presente-location, /guides (now lists it)
- **Change:** Added a quick answer, a location table, a table of journeys to test, sections on the Gandhinagar, GIFT City or Ahmedabad question and on getting the site pin, FAQs on the airport, metro, IFSC and visits, a "Request the Site Location" button label, a new description and links to two location articles that Google has not indexed. No distances or travel times were added.
- **Why:** The page is shown on Google's first page but not clicked, and it read like a generic checklist. Rival pages lead with location facts and a site-visit prompt.
- **Metric to watch:** Click-through rate for this page in Search Console; GA4 enquiries with a source starting `seo-shivalik-presente-location`.
- **Baseline:** 2026-11-28 to 2026-12-25 in Search Console; no useful GA4 data yet. The homepage and footer links added on 2026-12-22 went live the same day, so the two effects are measured together.
- **Check on:** 2027-01-28
- **Result:**

### 2026-12-28: Amenities page shows the full programme in one table
- **Pages:** /shivalik-presente-amenities, /guides (now lists it)
- **Change:** Added a quick answer, a table of every stated amenity with a useful question for each, a section on what sharing among 54 residences means, FAQs on hosting, children's play areas and maintenance charges, a "Request the Amenity Schedule" button label, a new title and description, and links to the price, specifications and brochure pages.
- **Why:** Google does not yet show this page for amenity searches and last crawled it months ago. Portals answer amenity questions with grouped lists and FAQs, while ours was mostly general advice.
- **Metric to watch:** Impressions for this page in Search Console; GA4 enquiries with a source starting `seo-shivalik-presente-amenities`.
- **Baseline:** 2026-11-28 to 2026-12-25 in Search Console; no useful GA4 data yet. The homepage and footer links added on 2026-12-22 went live the same day, so the two effects are measured together.
- **Check on:** 2027-01-28
- **Result:**

### 2026-12-22: Titles shortened to 60 characters, audit now enforces lengths
- **Pages:** /4-bhk-apartments-gift-city, /large-format-residences-gift-city, /gift-city-real-estate-investment, /gift-city-for-nri-buyers, /luxury-apartments-gandhinagar, /editorial-policy, /insights/gandhinagar-vs-gift-city-where-to-buy, /insights/luxury-residential-projects-gandhinagar-checklist, /insights/shivalik-presente-vs-savvy-marina
- **Change:** Thirteen titles were longer than Google usually shows, so they were cut off in results. The remaining nine (four others went with the merged articles) now end with "Shivalik Présenté" and fit in 60 characters. The automatic title builder in `src/lib/seo.ts` now keeps to 60 characters, and `npm run seo:audit` fails on any title over 60 or description over 160 characters.
- **Why:** A title that is cut off loses its last words, which were usually the brand. A complete, branded title is more likely to be clicked.
- **Metric to watch:** Click-through rate in Search Console for these pages.
- **Baseline:** The 28 days before go-live in Search Console.
- **Check on:** 2027-01-28 (moved from 2027-01-23: the change went live on 2026-12-28)
- **Result:**

### 2026-12-22: llms.txt added and AI assistant crawlers listed in robots.txt
- **Pages:** /llms.txt, /robots.txt
- **Change:** New `/llms.txt`, generated at build time from `src/data/project.ts` and `src/data/project-facts.ts`: the published facts, what is not published (price, RERA number, possession date), a one-line guide to the most useful pages and the contact details. robots.txt now also names Claude-SearchBot, Claude-User and Perplexity-User (all crawlers were already allowed by the wildcard rule).
- **Why:** The site had no llms.txt. AI answers about the project currently draw on property portals that publish conflicting figures; one consistent, dated summary from the project website makes accurate answers and citations more likely.
- **Metric to watch:** AI-assistant referrals in GA4 (chatgpt.com, perplexity.ai, gemini and others) and the pages they land on.
- **Baseline:** The first full 28 days after GA4 starts collecting.
- **Check on:** 2027-01-28 (moved from 2027-01-23: the change went live on 2026-12-28, and GA4 had only just started collecting)
- **Result:**

### 2026-12-22: Internal links point to the pages that turn visitors into enquiries
- **Pages:** / (Explore the Collection cards), site footer, "Explore more" links on all buyer guides
- **Change:** The homepage cards now also link the price, amenities and location pages, with fact-based descriptions. The footer now links amenities and location, which previously had very few internal links. Buyer guides now end with links to the 4 BHK, 6 BHK and price pages instead of the homepage, facts and article index.
- **Why:** The crawl found the amenities, location and IFSC pages almost unlinked, while every buyer guide sent readers to general pages rather than to the configuration and price pages that lead to an enquiry.
- **Metric to watch:** Search Console impressions for /shivalik-presente-amenities, /shivalik-presente-location and /shivalik-presente-price; in GA4, enquiries that start on those pages.
- **Baseline:** The 28 days before go-live in Search Console; for enquiries, the first full 28 days after GA4 starts collecting.
- **Check on:** 2027-01-28 (moved from 2027-01-23: the change went live on 2026-12-28)
- **Result:**

### 2026-12-22: 17 thin articles merged into the guide pages they repeated
- **Pages:** 308 redirects from /insights/shivalik-presente-gift-city to /shivalik-presente-gift-city; /insights/luxury-apartments-gift-city and /insights/best-luxury-apartments-gift-city-checklist to /luxury-apartments-gift-city; /insights/4-bhk-luxury-apartments-gift-city and /insights/ultra-luxury-4-bhk-gift-city to /4-bhk-apartments-gift-city; /insights/luxury-penthouses-gift-city to /6-bhk-penthouse-gift-city; /insights/riverfront-living-gift-city and /insights/river-view-apartments-gift-city to /riverfront-apartments-gift-city; /insights/gift-city-real-estate-homebuyers and /insights/buying-luxury-apartment-gift-city to /property-in-gift-city; /insights/gift-city-long-term-property-investment and /insights/luxury-real-estate-gift-city-investment to /gift-city-real-estate-investment; /insights/gift-city-property-nri-buyers to /gift-city-for-nri-buyers; /insights/luxury-flats-gandhinagar-buyers-guide and /insights/buy-luxury-flat-gandhinagar to /luxury-apartments-gandhinagar; /insights/premium-apartments-near-ifsc-gift-city to /premium-apartments-near-ifsc-gift-city; /insights/luxury-apartments-with-private-lift to /insights/private-lift-foyers-luxury-residences
- **Change:** Each of these articles was four or five one-sentence sections (well under 200 words of its own) on the same topic and search as a longer guide page, one even with the same name. They now redirect permanently, left the sitemap and the article index, and every internal link to them was repointed. All redirects live in `src/data/redirects.ts`, and `npm run seo:audit` checks that each one still redirects and is not in the sitemap. The riverfront guide, which absorbs two of them, was expanded.
- **Why:** Many thin pages competing for one search split Google's signals and lower its view of the site's overall quality. Merging concentrates relevance on the stronger page. This was decided from a content audit without Search Console data; if Search Console later shows that one of these URLs had real search visibility of its own, reconsider restoring it as a full article.
- **Metric to watch:** Impressions and average position for the destination pages; index coverage of the site in Search Console.
- **Baseline:** The 28 days before go-live in Search Console.
- **Check on:** 2027-01-28 (moved from 2027-01-23: the change went live on 2026-12-28)
- **Result:**

### 2026-12-22: Enquiry button and WhatsApp link at the top of every guide and article
- **Pages:** all 20 buyer guides (/[slug]) and all articles (/insights/[slug])
- **Change:** Each guide and article now shows its existing enquiry button (the same component, label and form as the button at the bottom of the page) and a WhatsApp link with the phone number directly under the title. No form, popup, field or validation was changed. Clicks are tracked with the existing events (`cta_click` with a source ending in `-hero`, `whatsapp_click`).
- **Why:** On guide pages the first way to enquire came after the full article, FAQs included. Buyers who arrive from search already knowing what they want had to scroll past everything to act.
- **Metric to watch:** In GA4, `lead_form_success` and `whatsapp_click` per landing page for guide and article pages, and the share of enquiries whose source ends in `-hero`.
- **Baseline:** No earlier GA4 data exists. Compare the first full 28 days after GA4 starts collecting with the following 28 days, and compare `-hero` sources with the existing bottom-of-page sources.
- **Check on:** 2027-01-28 (moved from 2027-01-23: the change went live on 2026-12-28, and GA4 had only just started collecting)
- **Result:**

### 2026-12-22: Answer-first summaries and comparison tables on the project's money pages
- **Pages:** /4-bhk-apartments-gift-city, /6-bhk-penthouse-gift-city, /shivalik-presente-price, /shivalik-presente-gift-city, /shivalik-presente-floor-plan, /riverfront-apartments-gift-city
- **Change:** Each page now opens with a short "Quick answer" that states the published facts (54 residences, 4 BHK approx. 6,300–7,100 sq. ft. RA, three 6 BHK duplex penthouses approx. 12,280–13,730 sq. ft. RA, private lift foyer, no shared walls, riverfront-facing). The configuration, price and floor-plan pages gained a 4 BHK vs 6 BHK duplex comparison table, the project guide a "Shivalik Présenté at a glance" table, and the price page a "what a complete quotation should list" table. The 6 BHK and 4 BHK pages were rewritten around the project's own residences (sections on what is included, privacy, decks, amenities and how to get the price), with new FAQs. The price page now opens with how prices are quoted instead of what it will not publish. Tables are built from `src/data/seo-tables.ts`, which reads the fact files.
- **Why:** For "Shivalik Présenté", "GIFT City 4 BHK" and "GIFT City penthouse", the ranking portal pages (Housiey, Houssed, HomeBazaar) lead with tables of size, configuration and price, plus FAQs. Our pages gave mostly generic buying advice, the penthouse page had well under 300 words, and none had a table. AI answers quote short direct answers and tables.
- **Metric to watch:** Impressions, clicks and average position for brand, 4 BHK and penthouse searches on these pages; enquiries starting on these pages in GA4.
- **Baseline:** The 28 days before go-live in Search Console; for enquiries, the first full 28 days after GA4 starts collecting.
- **Check on:** 2027-01-28 (moved from 2027-01-23: the change went live on 2026-12-28)
- **Result:**
