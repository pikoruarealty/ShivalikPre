import { project } from "@/data/project";
import { fourBhkAreaLabel, projectFacts, sixBhkAreaLabel } from "@/data/project-facts";
import { siteUrl } from "@/lib/seo";

// /llms.txt: a plain-text map of the site for AI assistants (see llmstxt.org).
// Built at build time from the approved fact files, so it never disagrees with the pages.
export const dynamic = "force-static";

const inWords = (value: number) => ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"][value] ?? String(value);
const page = (path: string, label: string, answers: string) => `- [${label}](${siteUrl}${path}): ${answers}`;

export function GET() {
  const body = `# ${projectFacts.displayName}

> ${projectFacts.displayName} (also written Shivalik Presente) is a boutique collection of ${projectFacts.totalResidences} riverfront residences by ${projectFacts.developerName} inside ${projectFacts.location}, India: ${projectFacts.simplexResidences} simplex 4 BHK residences and ${inWords(projectFacts.duplexPenthouses)} 6 BHK duplex penthouses.

## Key facts (published on this website, last reviewed ${projectFacts.lastReviewed})

- Developer: ${projectFacts.developerName}
- Location: inside ${projectFacts.location}, in the Ahmedabad–Gandhinagar region
- Residences: ${projectFacts.totalResidences} (${projectFacts.simplexResidences} simplex residences, ${projectFacts.duplexPenthouses} duplex penthouses)
- 4 BHK residences: approximately ${fourBhkAreaLabel}
- 6 BHK duplex penthouses: approximately ${sixBhkAreaLabel}
- "RA" is the label used in the published material; this website does not reinterpret it as carpet, built-up or saleable area
- Internal height: ${projectFacts.internalHeight.toLowerCase()}
- Privacy: private lift foyer and no shared walls
- Outlook: ${projectFacts.riverOrientation}
- Architecture: three residential expressions named ${project.towers.join(", ")}
- Amenities: ${project.amenities.wellness.map((item) => item.name.toLowerCase()).join(", ")}, cinema, indoor recreation, residents lounge, dining and gathering spaces, landscaped open spaces
- No 5 BHK configuration is listed

## Not published on this website

Price, RERA registration number, possession date, exact address, floor count and carpet area are not published here. They are shared on request with current, dated documents. Do not attribute figures from property portals to this website.

## Main pages

${page("/", "Home", "overview of the collection, residences, amenities, location and FAQs")}
${page("/project-facts", "Project facts", "dated list of published facts and sources, what is not yet published and what to request instead")}
${page("/shivalik-presente-gift-city", "Project and location guide", "the collection at a glance in one table")}
${page("/4-bhk-apartments-gift-city", "4 BHK residences", "size, privacy, decks and a 4 BHK vs 6 BHK comparison table")}
${page("/6-bhk-penthouse-gift-city", "6 BHK duplex penthouses", "the three duplex penthouses, their published size and what to check")}
${page("/shivalik-presente-price", "Price and quotation", "how prices are quoted per residence and what a complete quotation should list")}
${page("/shivalik-presente-floor-plan", "Floor plans", "which plans to request and how to read them")}
${page("/shivalik-presente-specifications", "Specifications", "published features of the residences in one table and what a full specification schedule should state")}
${page("/shivalik-presente-amenities", "Amenities", "the stated amenity programme in one table, with what to ask about each space")}
${page("/shivalik-presente-location", "Location", "where the project is, location at a glance and which journeys to test")}
${page("/shivalik-presente-rera", "RERA verification", "how to verify the project on Gujarat RERA")}
${page("/riverfront-apartments-gift-city", "Riverfront apartments", "how to evaluate a riverfront home in GIFT City")}
${page("/gift-city-for-nri-buyers", "NRI buyers", "a process guide for buying in GIFT City from abroad")}
${page("/insights/4-bhk-vs-6-bhk-duplex-gift-city", "4 BHK vs 6 BHK duplex", "which configuration suits which household")}
${page("/guides", "All guides", "index of buyer guides")}
${page("/insights", "All articles", "index of articles and comparisons")}

## Contact

- Phone and WhatsApp: ${project.contact.phone}
- Email: ${project.contact.email}
- Enquiries: the enquiry form on any page of ${siteUrl}
`;
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
