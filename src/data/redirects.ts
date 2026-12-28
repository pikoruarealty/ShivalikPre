// Permanent redirects (served as HTTP 308, which search engines treat like 301).
// next.config.ts reads this list, the topic-page route and the sitemap use it to
// skip redirected slugs, and the SEO audit checks that each one still redirects.
// Never remove an entry: old links and search results may still point to it.
export type PermanentRedirect = { source: string; destination: string; reason: string };

export const permanentRedirects: PermanentRedirect[] = [
  { source: "/shivalik-presente", destination: "/", reason: "Duplicate of the homepage" },
  { source: "/shivalik-presente-project-facts", destination: "/project-facts", reason: "Duplicate of /project-facts" },
  { source: "/shivalik-presente-4-bhk", destination: "/4-bhk-apartments-gift-city", reason: "Merged into the 4 BHK guide" },
  { source: "/shivalik-presente-penthouse", destination: "/6-bhk-penthouse-gift-city", reason: "Merged into the penthouse guide" },
  { source: "/luxury-penthouses-gift-city", destination: "/6-bhk-penthouse-gift-city", reason: "Merged into the penthouse guide" },
  { source: "/ultra-luxury-apartments-gift-city", destination: "/luxury-apartments-gift-city", reason: "Merged into the luxury apartments guide" },
  { source: "/luxury-homes-gift-city", destination: "/luxury-apartments-gift-city", reason: "Merged into the luxury apartments guide" },
  { source: "/luxury-apartments-for-sale-gift-city", destination: "/luxury-apartments-gift-city", reason: "Merged into the luxury apartments guide" },
  // 2026-12-22: short articles that repeated a stronger guide page for the same search.
  { source: "/insights/shivalik-presente-gift-city", destination: "/shivalik-presente-gift-city", reason: "Thin duplicate of the project guide" },
  { source: "/insights/luxury-apartments-gift-city", destination: "/luxury-apartments-gift-city", reason: "Thin duplicate of the luxury apartments guide" },
  { source: "/insights/best-luxury-apartments-gift-city-checklist", destination: "/luxury-apartments-gift-city", reason: "Thin duplicate of the luxury apartments guide" },
  { source: "/insights/4-bhk-luxury-apartments-gift-city", destination: "/4-bhk-apartments-gift-city", reason: "Thin duplicate of the 4 BHK guide" },
  { source: "/insights/ultra-luxury-4-bhk-gift-city", destination: "/4-bhk-apartments-gift-city", reason: "Thin duplicate of the 4 BHK guide" },
  { source: "/insights/luxury-penthouses-gift-city", destination: "/6-bhk-penthouse-gift-city", reason: "Thin duplicate of the penthouse guide" },
  { source: "/insights/riverfront-living-gift-city", destination: "/riverfront-apartments-gift-city", reason: "Thin duplicate of the riverfront guide" },
  { source: "/insights/river-view-apartments-gift-city", destination: "/riverfront-apartments-gift-city", reason: "Thin duplicate of the riverfront guide" },
  { source: "/insights/gift-city-real-estate-homebuyers", destination: "/property-in-gift-city", reason: "Thin duplicate of the property buyer guide" },
  { source: "/insights/buying-luxury-apartment-gift-city", destination: "/property-in-gift-city", reason: "Thin duplicate of the property buyer guide" },
  { source: "/insights/gift-city-long-term-property-investment", destination: "/gift-city-real-estate-investment", reason: "Thin duplicate of the investment guide" },
  { source: "/insights/luxury-real-estate-gift-city-investment", destination: "/gift-city-real-estate-investment", reason: "Thin duplicate of the investment guide" },
  { source: "/insights/gift-city-property-nri-buyers", destination: "/gift-city-for-nri-buyers", reason: "Thin duplicate of the NRI guide" },
  { source: "/insights/luxury-flats-gandhinagar-buyers-guide", destination: "/luxury-apartments-gandhinagar", reason: "Thin duplicate of the Gandhinagar guide" },
  { source: "/insights/buy-luxury-flat-gandhinagar", destination: "/luxury-apartments-gandhinagar", reason: "Thin duplicate of the Gandhinagar guide" },
  { source: "/insights/premium-apartments-near-ifsc-gift-city", destination: "/premium-apartments-near-ifsc-gift-city", reason: "Thin duplicate of the IFSC guide with the same name" },
  { source: "/insights/luxury-apartments-with-private-lift", destination: "/insights/private-lift-foyers-luxury-residences", reason: "Thin duplicate of the private lift foyer article" },
];

// Slugs (without the leading slash) that must not render as pages of their own.
export const redirectedPaths = new Set(permanentRedirects.map((redirect) => redirect.source));
