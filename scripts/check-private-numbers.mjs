// Fails if Search Console or GA4 figures appear in text that will be public.
//
// This repository is public, so real traffic numbers must stay out of commits,
// pull requests and workflow logs. Checks:
//   1. the SEO log and the agent's hand-off files, line by line;
//   2. every line added (compared with HEAD) in any other changed or new text
//      file, so a figure cannot slip into page content either.
// Prints file and line only, never the matching text, because workflow logs
// are public too.

import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";

const FILES = [
  "docs/seo-log.md",
  ".seo-run/pr-title.txt",
  ".seo-run/pr-body.md",
  ".seo-run/no-changes.md",
];
// Human-owned instructions (the agent may not edit them; the workflow blocks it).
// They describe thresholds such as "position 4-20", which are not traffic data.
const SKIP = ["docs/SEO_AGENT.md", "docs/SEO_AGENT_SETUP.md"];

const METRIC =
  "(?:clicks?|impressions?|impr|ctr|click-through rate|sessions?|users|visits|visitors|key events?|conversions|enquir(?:y|ies)|leads?|referrals|pageviews?|page views?)";
// A standalone number: not part of a word ("GA4") and not a list marker ("2. Click").
const NUMBER = "(?<![\\w.-])\\d[\\d,]*(?:\\.\\d+)?\\s*[%k]?";
// Words that join a metric to its value; "CTR rewrites for 3 pages" must pass.
const LINK =
  "(?:is|are|was|were|of|at|by|to|from|up|down|rose|fell|grew|dropped|increased|decreased|went|about|around|roughly|only|just|over|under|nearly|now)";
const PATTERNS = [
  // "25 clicks", "5% CTR", "1,000 organic impressions", "3 enquiries"
  new RegExp(`${NUMBER}\\s+(?:[a-z-]+\\s+)?${METRIC}\\b`, "i"),
  // "CTR: 5%", "clicks rose from 25", "impressions | 1,000"
  new RegExp(`\\b${METRIC}\\b(?:\\s*[:=|(~]\\s*|\\s+(?:${LINK}\\s+){0,3})${NUMBER}`, "i"),
  // "30% increase in clicks", "20 % more impressions"
  new RegExp(`\\d\\s*%\\s+(?:[a-z]+\\s+){0,3}${METRIC}\\b`, "i"),
  // "position 5.5", "ranked at 12"
  /\b(?:position|pos|rank(?:s|ed|ing)?)\b\.?(?:\s*[:=|(~]\s*|\s+(?:[a-z]+\s+){0,2})#?\d/i,
];
const flagged = (line) => PATTERNS.some((pattern) => pattern.test(line));

const problems = [];
for (const file of FILES) {
  if (!existsSync(file)) continue;
  readFileSync(file, "utf8")
    .split("\n")
    .forEach((line, index) => {
      if (flagged(line)) problems.push(`${file}:${index + 1}`);
    });
}

// Added lines in every other changed or untracked text file (outside git: skipped).
const git = (args) => execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
let changed = [];
try {
  changed = [...new Set([...git(["diff", "--name-only", "HEAD"]).split("\n"), ...git(["ls-files", "--others", "--exclude-standard"]).split("\n")])]
    .filter(Boolean)
    .filter((file) => !FILES.includes(file) && !SKIP.includes(file) && !file.startsWith("data/seo/") && !file.startsWith("scripts/"))
    .filter((file) => /\.(md|mdx|txt|ts|tsx|js|mjs|json|css|html|ya?ml)$/i.test(file));
} catch {
  changed = [];
}
for (const file of changed) {
  if (!existsSync(file)) continue;
  let added = [];
  try {
    const tracked = git(["ls-files", "--", file]).trim().length > 0;
    added = tracked
      ? git(["diff", "--unified=0", "HEAD", "--", file])
          .split("\n")
          .filter((line) => line.startsWith("+") && !line.startsWith("+++"))
          .map((line) => line.slice(1))
      : readFileSync(file, "utf8").split("\n");
  } catch {
    continue;
  }
  added.forEach((line, index) => {
    if (flagged(line)) problems.push(`${file} (added line ${index + 1})`);
  });
}

if (problems.length) {
  console.error("[private-numbers] FAIL: possible traffic figures in public text. Describe them in words:");
  for (const problem of problems) console.error(`  ${problem}`);
  process.exit(1);
}
console.log("[private-numbers] PASS");
