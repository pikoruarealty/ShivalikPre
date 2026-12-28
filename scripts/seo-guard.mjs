// Blocks changes the weekly SEO agent is not allowed to make (docs/SEO_AGENT.md).
//   node scripts/seo-guard.mjs        run from the repository root
//
// Compares the working tree with HEAD. Fails when a file outside the permitted area
// was touched or deleted, when too much changed at once, or when the site would gain
// a price, a RERA number, a possession date, a carpet area, a portal link or code that
// loads something. Text that is already on the site does not count.
// Writes .seo-run/review-notes.md: new figures and claims the reviewer has to look at.
// Tests: node scripts/test-seo-guard.mjs

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const ALLOWED =
  /^(?:docs\/seo-log\.md|SEO_URL_CHECKLIST\.md|src\/data\/[^/]+\.ts|src\/lib\/seo\.ts|src\/app\/(?!api\/).+\.(?:tsx?|css)|src\/components\/(?:sections|seo)\/[^/]+\.tsx)$/;
// The approved facts and contact details. Only a person changes these.
const FACT_FILES = /^src\/data\/project(?:-facts)?\.ts$/;
const MAX_FILES = 25;
const MAX_ADDED_LINES = 900;

const BLOCKED = [
  ["a price", /(?:₹|\bRs\.?|\bINR)\s?\d[\d,.]*|\b\d[\d,.]*\s*(?:crores?|cr|lakhs?|lacs?)\b/gi],
  ["a RERA number", /\b(?:PR|MAA|CAA|RAA|AG)\s?\/\s?GJ\s?\/[^\s"'`]*/gi],
  ["a possession date", /\b(?:possession|handover|completion|ready)\b[^."'`\n]{0,40}\b20\d\d\b/gi],
  ["a carpet area", /\bcarpet(?: area)?\b[^."'`\n]{0,25}\d[\d,]{2,}|\d[\d,]{2,}[^."'`\n]{0,20}\bcarpet\b/gi],
  ["a property portal link", /https?:\/\/[^\s"'`]*(?:99acres|magicbricks|housing\.com|nobroker|squareyards|makaan|commonfloor|proptiger|propertywala|indiaproperty|homes247)[^\s"'`]*/gi],
  ["code that loads or runs something", /<iframe\b|<script\b|\beval\(|\bfetch\(|\bprocess\.env\b|\bjavascript:/gi],
];
const NOTES = [
  ["figure", /\d+(?:[.,]\d+)*\s*(?:%|per ?cent|km|kilomet\w+|minutes?|mins?|acres?|floors?|storeys?|units?|sq\.?\s*(?:ft|feet|m|yd)\w*)/gi],
  ["claim", /\b(?:guarantee\w*|assured|appreciat\w+|rental yield|returns?|tax[- ]free|exempt\w*|best|largest|tallest|first|only|award\w*|approved)\b/gi],
  ["source", /https?:\/\/[^\s"'`)]+/gi],
];

/** before: file -> text at HEAD. added: file -> list of added lines. */
export function guard({ changed, deleted = [], added, siteText }) {
  const problems = [];
  const notes = [];
  for (const file of changed) {
    if (!ALLOWED.test(file)) problems.push(`not allowed to change: ${file}`);
    else if (FACT_FILES.test(file)) problems.push(`only a person may change the approved facts: ${file}`);
  }
  for (const file of deleted) problems.push(`not allowed to delete: ${file}`);
  if (changed.length > MAX_FILES) problems.push(`too many files changed at once (more than ${MAX_FILES})`);
  const known = siteText.toLowerCase();
  let lines = 0;
  for (const [file, list] of Object.entries(added)) {
    if (!file.startsWith("src/")) continue;
    lines += list.length;
    for (const line of list) {
      for (const [label, pattern] of BLOCKED)
        for (const [text] of line.matchAll(pattern))
          if (!known.includes(text.toLowerCase())) problems.push(`${file} would add ${label}: "${text.trim().slice(0, 80)}"`);
      for (const [label, pattern] of NOTES)
        for (const [text] of line.matchAll(pattern))
          if (label === "claim" || !known.includes(text.toLowerCase()))
            notes.push(`${label} "${text.trim()}" in ${file}: ${line.trim().slice(0, 220)}`);
    }
  }
  if (lines > MAX_ADDED_LINES) problems.push(`too much added at once (more than ${MAX_ADDED_LINES} lines)`);
  return { problems: [...new Set(problems)], notes: [...new Set(notes)] };
}

function main() {
  const git = (...args) => execFileSync("git", args, { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  const list = (...args) => git(...args).split("\0").filter(Boolean);
  const untracked = list("ls-files", "-z", "--others", "--exclude-standard");
  const changed = [...new Set([...list("diff", "-z", "--no-renames", "--name-only", "HEAD"), ...untracked])];
  const deleted = list("diff", "-z", "--no-renames", "--name-only", "--diff-filter=D", "HEAD");
  const added = {};
  for (const file of changed) {
    if (deleted.includes(file) || !/\.(?:tsx?|css|md)$/.test(file)) continue;
    added[file] = untracked.includes(file)
      ? readFileSync(file, "utf8").split("\n")
      : git("diff", "--no-renames", "-U0", "HEAD", "--", file)
          .split("\n")
          .filter((line) => line.startsWith("+") && !line.startsWith("+++"))
          .map((line) => line.slice(1));
  }
  const siteText = list("ls-tree", "-r", "-z", "--name-only", "HEAD", "src")
    .filter((file) => /\.tsx?$/.test(file))
    .map((file) => git("show", `HEAD:${file}`))
    .join("\n");
  const { problems, notes } = guard({ changed, deleted, added, siteText });
  if (existsSync(".seo-run") || notes.length) {
    mkdirSync(".seo-run", { recursive: true });
    writeFileSync(".seo-run/review-notes.md", notes.map((note) => `- ${note}`).join("\n") + (notes.length ? "\n" : ""));
  }
  if (problems.length) {
    console.error(`[seo-guard] FAIL\n  ${problems.join("\n  ")}`);
    process.exit(1);
  }
  console.log(`[seo-guard] PASS: ${changed.length} changed file(s), ${notes.length} thing(s) for the reviewer`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) main();
