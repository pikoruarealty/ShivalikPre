import Link from "next/link";

const groups = [
  {
    title: "Project",
    links: [
      ["/", "Présenté"],
      ["/shivalik-presente-gift-city", "Project Guide"],
      ["/project-facts", "Verified Project Facts"],
      ["/shivalik-presente-price", "Price & Cost Guide"],
      ["/shivalik-presente-brochure", "Brochure"],
      ["/shivalik-presente-rera", "RERA Verification"],
      ["/4-bhk-apartments-gift-city", "4 BHK Residences"],
      ["/6-bhk-penthouse-gift-city", "6 BHK Duplex Penthouses"],
      ["/shivalik-presente-floor-plan", "Floor Plans"],
      ["/shivalik-presente-amenities", "Amenities"],
      ["/shivalik-presente-location", "Location"],
      ["/shivalik-presente-specifications", "Specifications"],
      ["/construction-updates", "Construction Updates"],
    ],
  },
  {
    title: "GIFT City",
    links: [
      ["/property-in-gift-city", "Property Guide"],
      ["/guides", "All Property Guides"],
      ["/gift-city-real-estate-investment", "Investment"],
      ["/gift-city-for-nri-buyers", "NRI Buyers"],
      ["/luxury-apartments-gift-city", "Luxury Apartments"],
      ["/4-bhk-apartments-gift-city", "4 BHK in GIFT City"],
      ["/luxury-apartments-gandhinagar", "Luxury Apartments in Gandhinagar"],
      ["/4-bhk-apartments-gandhinagar", "4 BHK in Gandhinagar"],
      ["/riverfront-apartments-gift-city", "Riverfront Living"],
      ["/large-format-residences-gift-city", "Large-Format Residences"],
    ],
  },
  {
    title: "Insights",
    links: [
      ["/insights", "Latest Guides"],
      ["/insights/nri-guide-buying-property-gift-city", "NRI Buying Guide"],
      ["/insights/4-bhk-vs-6-bhk-duplex-gift-city", "4 BHK vs 6 BHK Duplex"],
      ["/insights/shivalik-presente-vs-sobha-elysia", "Présenté vs SOBHA Elysia"],
      ["/insights/shivalik-presente-vs-savvy-marina", "Présenté vs Savvy Marina"],
      ["/insights/shivalik-presente-vs-siban", "Présenté vs SIBAN"],
      ["/insights/gift-city-property-price-trends-q3-2026", "Q3 2026 Price Trends"],
      ["/editorial-policy", "Editorial Policy"],
      ["/privacy", "Privacy"],
      ["/disclaimer", "Disclaimer"],
    ],
  },
] as const;

export function FooterLinks() {
  return (
    <nav className="footer-links" aria-label="Footer navigation">
      {groups.map((group) => (
        <div key={group.title}>
          <p>{group.title}</p>
          {group.links.map(([href, label]) => (
            <Link href={href} key={href}>
              {label}
            </Link>
          ))}
        </div>
      ))}
    </nav>
  );
}
