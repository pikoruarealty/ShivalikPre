import Link from "next/link";
import { LeadButton } from "@/components/forms/lead-button";
import { TrackedLink } from "@/components/analytics/tracked-link";
import { project } from "@/data/project";
import type { Faq } from "@/data/seo";
import type { SeoTable } from "@/data/seo-tables";
import type { LeadVariant } from "@/lib/leads";

// A direct answer under the H1, so buyers (and AI answers) get the key facts first.
export function AnswerSummary({ text }: { text: string }) { return <section className="seo-answer" aria-label="Quick answer"><p className="section-label">Quick answer</p><p>{text}</p></section>; }
export function SeoTables({ tables }: { tables: SeoTable[] }) { return <>{tables.map((table) => <div className="seo-table-wrap" key={table.caption}><table className="seo-table"><caption>{table.caption}</caption><thead><tr>{table.columns.map((column, index) => <th scope="col" key={`${column}-${index}`}>{column}</th>)}</tr></thead><tbody>{table.rows.map((row) => <tr key={row[0]}>{row.map((cell, index) => index === 0 ? <th scope="row" key={index}>{cell}</th> : <td key={index}>{cell}</td>)}</tr>)}</tbody></table></div>)}</>; }
// Early enquiry path near the top of guide pages. Reuses the existing enquiry button and tracked link unchanged.
export function SeoHeroActions({ source, label, variant = "general-enquiry" }: { source: string; label: string; variant?: LeadVariant }) { return <div className="seo-hero-actions"><LeadButton className="facts-download" source={`${source}-hero`} variant={variant}>{label}</LeadButton><TrackedLink className="seo-whatsapp-link" eventName="whatsapp_click" eventSource={`${source}-hero`} href={`https://wa.me/${project.contact.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp {project.contact.phone}</TrackedLink></div>; }

export function Breadcrumbs({ items }: { items: { href: string; label: string }[] }) { return <nav className="breadcrumbs" aria-label="Breadcrumb">{items.map((item, index) => <span key={item.href}>{index > 0 && <i aria-hidden="true">/</i>}{index === items.length - 1 ? item.label : <Link href={item.href}>{item.label}</Link>}</span>)}</nav>; }
export function FaqList({ faqs }: { faqs: Faq[] }) { return <section className="seo-faq" aria-labelledby="faq-title"><h2 id="faq-title">Common questions</h2>{faqs.map((faq) => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</section>; }
export function RelatedLinks({ links }: { links: { href: string; label: string }[] }) { return <aside className="related-links" aria-label="Explore more"><p className="section-label">Explore More</p>{links.map((link) => <Link href={link.href} key={link.href}>{link.label} <span aria-hidden="true">↗</span></Link>)}</aside>; }
export function JsonLd({ data }: { data: object }) { return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />; }
const ctaCopy = {
  "private-presentation": { eyebrow: "Private Presentation", title: "Review the exact residence and current commercial terms.", body: "Request a dated, unit-specific presentation from the project team." },
  brochure: { eyebrow: "Current Brochure", title: "Request the latest authorised project material.", body: "Share your preferred configuration so the brochure can be provided with relevant current details." },
  "project-details": { eyebrow: "Current Project Details", title: "Continue with verified, unit-specific information.", body: "Request the latest available plan, specification and supporting project material." },
  "general-enquiry": { eyebrow: "Private Presentation", title: "Continue the conversation privately.", body: "Request current project details and a considered introduction from our advisory team." },
} as const;
export function SeoCta({ source, label, variant = "general-enquiry" }: { source: string; label: string; variant?: "private-presentation" | "brochure" | "project-details" | "general-enquiry" }) { const copy = ctaCopy[variant]; return <section className="seo-cta"><p className="section-label">{copy.eyebrow}</p><h2>{copy.title}</h2><p>{copy.body}</p><LeadButton source={source} variant={variant}>{label}</LeadButton></section>; }
