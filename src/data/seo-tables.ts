import { project } from "@/data/project";
import { fourBhkAreaLabel, projectFacts, sixBhkAreaLabel } from "@/data/project-facts";

// Answer-first tables shown on the guide pages. Every value comes from the
// approved fact files (project.ts, project-facts.ts), so a fact changes in one place.
export type SeoTable = { caption: string; columns: string[]; rows: string[][] };

const amenityNames = [
  ...project.amenities.wellness.map((item) => item.name),
  "Cinema / theatre",
  "Residents lounge",
  "Landscaped open spaces",
];

export const projectAtAGlance: SeoTable = {
  caption: "Shivalik Présenté at a glance",
  columns: ["Detail", "Published information"],
  rows: [
    ["Developer", projectFacts.developerName],
    ["Location", `Inside ${projectFacts.location}`],
    ["Residences", `${projectFacts.totalResidences} in total: ${projectFacts.simplexResidences} simplex residences and ${projectFacts.duplexPenthouses} duplex penthouses`],
    ["Configurations", "4 BHK residences and 6 BHK duplex penthouses (no 5 BHK is listed)"],
    ["4 BHK published area", `Approximately ${fourBhkAreaLabel}`],
    ["6 BHK duplex published area", `Approximately ${sixBhkAreaLabel}`],
    ["Internal height", projectFacts.internalHeight],
    ["Privacy", "Private lift foyer and no shared walls"],
    ["Outlook", projectFacts.riverOrientation],
    ["Architecture", `Three residential expressions: ${project.towers.join(", ")}`],
    ["Amenities", amenityNames.join(", ")],
    ["Price, RERA number and possession date", "Shared on request with current, dated documents; not yet published on this website"],
  ],
};

export const configurationComparison: SeoTable = {
  caption: "4 BHK residence vs 6 BHK duplex penthouse",
  columns: ["", "4 BHK residence", "6 BHK duplex penthouse"],
  rows: [
    ["Number in the collection", `${projectFacts.simplexResidences} simplex residences`, `${projectFacts.duplexPenthouses} duplex penthouses`],
    ["Published area", `Approx. ${fourBhkAreaLabel}`, `Approx. ${sixBhkAreaLabel}`],
    ["Levels", "One level", "Two levels"],
    ["Private lift foyer", "Yes", "Yes"],
    ["No shared walls", "Yes", "Yes"],
    ["Riverfront-facing", "Yes", "Yes"],
    ["Floating vista decks", "Listed feature", "Confirm on the exact plan"],
    ["Often suits", "Households that want every key room on one level", "Households that want more rooms and separation between levels"],
    ["Price", "Quoted per residence on request", "Quoted per residence on request"],
  ],
};

export const quotationChecklist: SeoTable = {
  caption: "What a complete Shivalik Présenté quotation should list",
  columns: ["Item", "Why it matters"],
  rows: [
    ["Exact residence, floor and orientation", "Price can differ by floor, view and position in the building"],
    ["Area basis and statutory area statement", `Published ranges use the label "RA"; ask how it relates to carpet area`],
    ["Base consideration and any premiums", "Shows what the headline figure covers"],
    ["Parking", "Confirm allocation and whether it is charged separately"],
    ["Taxes, stamp duty and registration", "Part of the real acquisition cost"],
    ["Maintenance deposits and other charges", "Recurring and one-time costs beyond the base price"],
    ["Payment plan and validity date", "Instalments, milestones and how long the quote holds"],
  ],
};
