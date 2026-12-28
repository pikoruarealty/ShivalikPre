import Link from "next/link";
import { SiteHeader } from "@/components/layout/site-header";
import { AnswerSummary, Breadcrumbs, FaqList, JsonLd, RelatedLinks, SeoCta, SeoHeroActions, SeoTables } from "@/components/seo/seo-ui";
import { projectFactsFaqs } from "@/data/faqs";
import { project } from "@/data/project";
import { projectFacts, fourBhkAreaLabel, sixBhkAreaLabel } from "@/data/project-facts";
import { projectAtAGlance, unpublishedDetails } from "@/data/seo-tables";
import { breadcrumbSchema, createPageMetadata, faqSchema, projectFactsPageUpdated, projectFactsSchema, siteUrl } from "@/lib/seo";
import { TrackedLink } from "@/components/analytics/tracked-link";

export const metadata = createPageMetadata({
  title: "Shivalik Présenté Facts: Homes, Sizes & Developer",
  description: "Shivalik Présenté (Presente by Shivalik) in GIFT City: 54 riverfront homes, 4 BHK and 6 BHK duplex sizes, developer, amenities and what to ask before you buy.",
  path: "/project-facts",
});

const formatDate = (date: string) => new Intl.DateTimeFormat("en-IN", { dateStyle: "long" }).format(new Date(date));
const summary = `Shivalik Présenté, also written as Presente by Shivalik, is a collection of ${projectFacts.totalResidences} riverfront residences by ${projectFacts.developerName} inside GIFT City, Gandhinagar. It has ${projectFacts.simplexResidences} simplex 4 BHK residences of approximately ${fourBhkAreaLabel} and three 6 BHK duplex penthouses of approximately ${sixBhkAreaLabel}. Price, RERA number and possession date are not published here yet; ask for them directly.`;
const amenities = projectAtAGlance.rows.find(([label]) => label === "Amenities")?.[1] ?? "";

const facts = [
  ["Project", projectFacts.displayName],
  ["Developer presented in source material", projectFacts.developerName],
  ["Location", projectFacts.location],
  ["Published collection", `${projectFacts.totalResidences} residences`],
  ["Published residence mix", `${projectFacts.simplexResidences} simplex residences and ${projectFacts.duplexPenthouses} duplex penthouses`],
  ["4 BHK published area", `Approximately ${fourBhkAreaLabel}`],
  ["6 BHK duplex published area", `Approximately ${sixBhkAreaLabel}`],
  ["Published internal height", projectFacts.internalHeight],
  ["Privacy", "Private lift foyer and no shared walls"],
  ["Outlook", projectFacts.riverOrientation],
  ["Residential expressions", project.towers.join(", ")],
  ["Amenities", amenities],
] as const;

const requestGuides = [
  { href: "/shivalik-presente-price", label: "Price: how a quotation is prepared and what it should list" },
  { href: "/shivalik-presente-floor-plan", label: "Floor plans: which plans to request and how to read them" },
  { href: "/shivalik-presente-brochure", label: "Brochure: project overview and how to request the current edition" },
  { href: "/shivalik-presente-rera", label: "RERA: how to verify the project on the Gujarat RERA portal" },
  { href: "/shivalik-presente-specifications", label: "Specifications: what is published about the residences" },
  { href: "/construction-updates", label: "Construction updates: current publication status" },
] as const;

const relatedPages = [
  { href: "/4-bhk-apartments-gift-city", label: "4 BHK residences" },
  { href: "/6-bhk-penthouse-gift-city", label: "6 BHK duplex penthouses" },
  { href: "/shivalik-presente-location", label: "Location in GIFT City" },
];

export default function ProjectFactsPage() {
  const crumbs = [
    { href: "/", label: "Home" },
    { href: "/project-facts", label: "Project Facts" },
  ];

  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="seo-page">
        <JsonLd data={{ "@context": "https://schema.org", "@graph": [projectFactsSchema(), breadcrumbSchema(crumbs), faqSchema(projectFactsFaqs, `${siteUrl}/project-facts#faq`)] }} />
        <div className="seo-wrap">
          <Breadcrumbs items={crumbs} />
          <header className="seo-hero">
            <p className="section-label">Source-led disclosure</p>
            <h1>Shivalik Présenté project facts.</h1>
            <p>What is published about the project, where it comes from, and how to get the details that are shared on request.</p>
            <p className="article-meta"><time dateTime={projectFacts.lastReviewed}>Facts last reviewed {formatDate(projectFacts.lastReviewed)}</time><time dateTime={projectFactsPageUpdated}>Page updated {formatDate(projectFactsPageUpdated)}</time></p>
            <SeoHeroActions source="project-facts" label="Request Price and Plans" variant="private-presentation" />
          </header>

          <AnswerSummary text={summary} />

          <dl className="project-facts-list">
            {facts.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>

          <SeoTables tables={[unpublishedDetails]} />

          <div className="seo-content">
            <section>
              <h2>How to read the published areas</h2>
              <p>The source material labels these ranges as “RA”. This page does not reinterpret that abbreviation as carpet, built-up or saleable area. Request the exact statutory area statement, plan and definition for the residence offered.</p>
            </section>
            <section>
              <h2>How to get the details that are not published</h2>
              <p>These details are pending verification for this website, so they are left out rather than estimated. Ask for them through the enquiry form, WhatsApp or a call, for the exact residence you are considering. These guides explain what to ask for and what to check.</p>
              <ul className="source-list">
                {requestGuides.map((guide) => <li key={guide.href}><Link href={guide.href}>{guide.label}</Link></li>)}
              </ul>
            </section>
            <section>
              <h2>Details to verify before payment</h2>
              <p>Confirm the current Gujarat RERA record, legal promoter name, sanctioned configuration, exact project address, possession commitment, parking, specifications, total consideration and availability from current official documents and independent advisers.</p>
              <p><TrackedLink className="text-link" eventName="factsheet_download" eventSource="project-facts" href="/downloads/shivalik-presente-project-facts.pdf" download>Download the dated fact sheet (PDF)</TrackedLink></p>
            </section>
            <section>
              <h2>Primary sources</h2>
              <ul className="source-list">
                <li><Link href={projectFacts.sources.officialProject}>Shivalik Group — official Présenté project page</Link></li>
                <li><Link href={projectFacts.sources.officialPocketDocument}>Shivalik Group — Pocket project document</Link></li>
                <li><Link href={projectFacts.sources.gujaratRera}>Gujarat RERA — verify the current registration record</Link></li>
              </ul>
            </section>
          </div>
          <FaqList faqs={projectFactsFaqs} />
          <SeoCta source="project-facts" label="Request Price and Plans" variant="private-presentation" />
          <RelatedLinks links={relatedPages} />
        </div>
      </main>
    </>
  );
}
