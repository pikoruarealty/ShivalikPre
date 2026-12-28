// Tests scripts/seo-guard.mjs with made-up changes.   node scripts/test-seo-guard.mjs
import { guard } from "./seo-guard.mjs";

const siteText = 'area: "6,300–7,100 sq. ft. RA", text: "Ask how RA relates to carpet area", old: "₹10 stamp paper"';
const FILE = "src/data/seo.ts";
const change = (line, file = FILE) => guard({ changed: [file], added: { [file]: [line] }, siteText });
const passes = (label, result) => [label, result.problems.length === 0];
const blocks = (label, result) => [label, result.problems.length > 0];

const cases = [
  passes("a normal sentence", change('"Residences face the Sabarmati riverfront."')),
  passes("an area already on the site", change('"4 BHK homes measure 6,300–7,100 sq. ft. RA."')),
  passes("asking for the price", change('"Price is shared on request with a dated quotation."')),
  passes("explaining carpet area without a figure", change('"Ask for the RERA carpet area in writing."')),
  passes("a figure that is already on the site", change('"Bring a ₹10 stamp paper."')),
  passes("possession without a date", change('"The possession date is shared with current documents."')),
  passes("the change log", change("### 2027-01-05: x", "docs/seo-log.md")),
  passes("a new article page style", change(".seo-x { color: red; }", "src/app/globals.css")),
  blocks("a price in crore", change('"Homes start at 9.5 crore."')),
  blocks("a price in rupees", change('"From ₹ 9,50,00,000"')),
  blocks("a RERA number", change('"RERA: PR/GJ/GANDHINAGAR/GUDA/MAA12345"')),
  blocks("a possession date", change('"Possession is expected by December 2028."')),
  blocks("a carpet area figure", change('"The carpet area is 4,200 sq. ft."')),
  blocks("a portal link", change('"https://www.99acres.com/shivalik"')),
  blocks("an embedded page", change('<iframe src="x">')),
  blocks("the approved facts", change("totalResidences: 60,", "src/data/project-facts.ts")),
  blocks("the contact details", change('phone: "+91 1"', "src/data/project.ts")),
  blocks("the enquiry form", change("x", "src/components/forms/lead-form.tsx")),
  blocks("an API route", change("x", "src/app/api/leads/route.ts")),
  blocks("its own checks", change("x", "scripts/seo-guard.mjs")),
  blocks("its own rules", change("x", "docs/SEO_AGENT.md")),
  blocks("the workflow", change("x", ".github/workflows/seo-agent.yml")),
  blocks("packages", change("x", "package.json")),
  blocks("a deleted file", guard({ changed: [FILE], deleted: [FILE], added: {}, siteText })),
  blocks("far too much text", guard({ changed: [FILE], added: { [FILE]: Array(1000).fill("x") }, siteText })),
  ["a new figure is shown to the reviewer", change('"The airport is 22 km away."').notes.length === 1],
];
const failed = cases.filter(([, ok]) => !ok);
for (const [label] of failed) console.error(`FAIL ${label}`);
console.log(`[test-seo-guard] ${cases.length - failed.length} of ${cases.length} passed`);
process.exitCode = failed.length ? 1 : 0;
