// Compares our key pages with the pages that compete for the same searches, and
// measures our mobile speed with Lighthouse. Public pages only, no credentials.
//
// Writes data/seo/competitors.json and data/seo/speed.json (git-ignored).
// A page that blocks us or times out is recorded as an error, never fatal.
// Rival lists come from the research on 2026-12-22; the agent may suggest new
// rivals in its PR, but this file is only changed by a human.

import { execFile } from "node:child_process";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { promisify } from "node:util";

const run = promisify(execFile);
const OUT_DIR = "data/seo";
const SITE = "https://www.shivalikpresente.com";
const LIGHTHOUSE = "lighthouse@13.9.1";
const SPEED_PAGES = ["/", "/4-bhk-apartments-gift-city", "/6-bhk-penthouse-gift-city", "/shivalik-presente-price"];

// Rivals per search topic. Add pages found during research when they rank above us.
const TOPICS = [
  {
    topic: "Shivalik Présenté (brand searches)",
    ours: ["/", "/shivalik-presente-gift-city", "/shivalik-presente-price"],
    rivals: [
      "https://housiey.com/projects/presente-by-shivalik",
      "https://houssed.com/gandhinagar/shivalik-group/shivalik-presente-163365",
      "https://www.dhanbhumi.com/developer-project/presente-by-shivalik",
      "https://shivalikgroup.com/projects/presente",
    ],
  },
  {
    topic: "4 BHK in GIFT City / Gandhinagar",
    ours: ["/4-bhk-apartments-gift-city", "/4-bhk-apartments-gandhinagar"],
    rivals: [
      "https://www.homebazaar.com/4bhk-flats-in-gift-city-gandhinagar-ahmedabad",
      "https://www.sobha.com/4-bhk-flats-in-gandhinagar/",
      "https://houssed.com/gandhinagar-gift.city/sale/flats/4bhk",
    ],
  },
  {
    topic: "Penthouse in GIFT City",
    ours: ["/6-bhk-penthouse-gift-city"],
    rivals: [
      "https://www.homebazaar.com/penthouse-in-gift-city-gandhinagar-ahmedabad",
      "https://houssed.com/gandhinagar/sale/flats/property/penthouse",
    ],
  },
  {
    topic: "GIFT City property price",
    ours: ["/shivalik-presente-price", "/insights/gift-city-property-price-trends-q3-2026"],
    rivals: [
      "https://www.squareyards.com/property-rates/gift-city-gandhinagar",
      "https://www.sobha.com/blog/flat-prices-gift-city-gandhinagar-trends-outlook/",
      "https://housivity.com/blog/gift-city-residential-market-price-trends-and-predictions",
    ],
  },
  {
    topic: "NRI buying in GIFT City",
    ours: ["/gift-city-for-nri-buyers", "/insights/nri-guide-buying-property-gift-city"],
    rivals: [
      "https://www.sobha.com/blog/nri-investment-gift-city-guide/",
      "https://www.nobroker.in/nri/guides/gift-city-for-nri/",
      "https://www.policybazaar.com/life-insurance/gift-city/real-estate/",
    ],
  },
  {
    topic: "Luxury apartments in Gandhinagar",
    ours: ["/luxury-apartments-gandhinagar", "/luxury-apartments-gift-city"],
    rivals: [
      "https://www.squareyards.com/luxury-projects-in-gandhinagar-ahmedabad",
      "https://www.sobha.com/flats-in-gandhinagar-for-sale",
      "https://houssed.com/gandhinagar/sale/flats/segment/luxury",
    ],
  },
  {
    topic: "Riverfront apartments in GIFT City",
    ours: ["/riverfront-apartments-gift-city"],
    rivals: [
      "https://www.squareyards.com/projects-in-gift-city-ahmedabad",
      "https://www.sobha.com/city/gift-city-gujarat/",
    ],
  },
];

const strip = (html) =>
  html
    .replace(/<(script|style|noscript)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
const count = (html, pattern) => (html.match(pattern) ?? []).length;

async function outline(url) {
  try {
    const response = await fetch(url, {
      headers: { "user-agent": "Mozilla/5.0 (compatible; seo-page-check/1.0)", accept: "text/html" },
      signal: AbortSignal.timeout(25_000),
    });
    if (!response.ok) return { url, error: `HTTP ${response.status}` };
    const html = await response.text();
    const text = strip(html);
    const schema = new Set();
    for (const [, json] of html.matchAll(/<script[^>]*ld\+json[^>]*>([\s\S]*?)<\/script>/gi))
      for (const [, type] of json.matchAll(/"@type"\s*:\s*"([^"]+)"/g)) schema.add(type);
    return {
      url,
      title: strip(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? ""),
      words: text.split(" ").length,
      images: count(html, /<img\b/gi),
      tables: count(html, /<table\b/gi),
      faqItems: count(html, /<details\b/gi) + count(html, /"@type"\s*:\s*"Question"/g),
      showsPrices: /₹\s?\d|Rs\.?\s?\d|\d\s?(?:cr|crore|lakh)\b/i.test(text),
      mentionsRera: /\bRERA\b/i.test(text),
      mentionsPossession: /possession/i.test(text),
      mentionsCarpetArea: /carpet area/i.test(text),
      schema: [...schema],
      headings: [...html.matchAll(/<h([1-3])[^>]*>([\s\S]*?)<\/h\1>/gi)]
        .map(([, level, heading]) => `h${level}: ${strip(heading)}`)
        .slice(0, 60),
    };
  } catch (error) {
    return { url, error: error.message };
  }
}

async function speed(path) {
  const file = join(OUT_DIR, "lighthouse.tmp.json");
  try {
    await run(
      "npx",
      [
        "--yes",
        LIGHTHOUSE,
        `${SITE}${path}`,
        "--quiet",
        "--chrome-flags=--headless=new --no-sandbox",
        "--only-categories=performance,accessibility,seo,best-practices",
        "--output=json",
        `--output-path=${file}`,
      ],
      { timeout: 150_000 },
    );
    const { categories, audits } = JSON.parse(readFileSync(file, "utf8"));
    return {
      path,
      scores: Object.fromEntries(Object.values(categories).map(({ id, score }) => [id, Math.round(score * 100)])),
      largestContentfulPaint: audits["largest-contentful-paint"].displayValue,
      layoutShift: audits["cumulative-layout-shift"].displayValue,
      blockingTime: audits["total-blocking-time"].displayValue,
      failedAudits: Object.values(audits)
        .filter((audit) => audit.score !== null && audit.score < 0.5)
        .map((audit) => audit.title),
    };
  } catch (error) {
    return { path, error: String(error.message).split("\n")[0] };
  } finally {
    rmSync(file, { force: true });
  }
}

mkdirSync(OUT_DIR, { recursive: true });
const topics = await Promise.all(
  TOPICS.map(async ({ topic, ours, rivals }) => ({
    topic,
    ours: await Promise.all(ours.map((path) => outline(`${SITE}${path}`))),
    rivals: await Promise.all(rivals.map(outline)),
  })),
);
writeFileSync(join(OUT_DIR, "competitors.json"), `${JSON.stringify(topics, null, 2)}\n`);

// One at a time: parallel runs slow each other down and distort the scores.
const speeds = [];
if (process.env.SKIP_LIGHTHOUSE !== "1") for (const path of SPEED_PAGES) speeds.push(await speed(path));
writeFileSync(join(OUT_DIR, "speed.json"), `${JSON.stringify(speeds, null, 2)}\n`);

const pages = topics.flatMap(({ ours, rivals }) => [...ours, ...rivals]);
console.log(`[seo-pages] compared ${pages.filter((page) => !page.error).length} of ${pages.length} pages`);
console.log(`[seo-pages] speed measured on ${speeds.filter((page) => !page.error).length} of ${speeds.length} pages`);
for (const page of [...pages, ...speeds].filter((item) => item.error))
  console.log(`[seo-pages] skipped ${page.url ?? page.path}: ${page.error}`);
