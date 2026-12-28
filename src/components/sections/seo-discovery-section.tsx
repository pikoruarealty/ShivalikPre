import Link from "next/link";
import { Container } from "@/components/layout/container";
import { SectionLabel } from "@/components/ui/section-label";

const guides = [
  { href: "/4-bhk-apartments-gift-city", title: "4 BHK residences", description: "Single-level homes of approx. 6,300–7,100 sq. ft. RA with private lift foyers and riverfront outlooks." },
  { href: "/6-bhk-penthouse-gift-city", title: "6 BHK duplex penthouses", description: "Only three duplex penthouses of approx. 12,280–13,730 sq. ft. RA, planned over two levels." },
  { href: "/shivalik-presente-price", title: "Price and quotation", description: "How prices are quoted per residence, what a complete quote should list and how to request one." },
  { href: "/shivalik-presente-amenities", title: "Amenities", description: "Infinity pool, fitness, wellness, cinema, lounge, dining and landscaped spaces for 54 residences." },
  { href: "/shivalik-presente-location", title: "Location and connectivity", description: "Inside GIFT City, Gandhinagar, with access to Ahmedabad, the airport and the IFSC business district." },
  { href: "/luxury-apartments-gift-city", title: "Luxury apartments in GIFT City", description: "Compare premium residences through planning, privacy, amenities and ownership fit." },
  { href: "/luxury-apartments-gandhinagar", title: "Luxury apartments in Gandhinagar", description: "Compare GIFT City with the wider Gandhinagar residential context." },
  { href: "/riverfront-apartments-gift-city", title: "Riverfront apartments", description: "Evaluate river views, orientation, decks, climate and the future view corridor." },
  { href: "/premium-apartments-near-ifsc-gift-city", title: "Premium homes near IFSC", description: "Test real journey times, neighbourhood context and everyday convenience." },
] as const;

export function SeoDiscoverySection() {
  return (
    <section className="seo-discovery-section" aria-labelledby="seo-discovery-title">
      <Container>
        <div className="seo-discovery-heading">
          <div>
            <SectionLabel>Explore the Collection</SectionLabel>
            <h2 id="seo-discovery-title" className="section-heading">Luxury living,<br /><em>considered clearly.</em></h2>
          </div>
          <p>Explore luxury apartments, premium homes and exclusive riverfront residences in GIFT City and Gandhinagar through focused guides created for real buyer decisions.</p>
        </div>
        <div className="seo-discovery-grid">
          {guides.map((guide, index) => (
            <article key={guide.href}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3><Link href={guide.href}>{guide.title}</Link></h3>
              <p>{guide.description}</p>
              <Link href={guide.href} aria-label={`Explore guide: ${guide.title}`}>Explore guide <i aria-hidden="true">→</i></Link>
            </article>
          ))}
        </div>
        <Link className="seo-discovery-all" href="/guides">View every property guide <span aria-hidden="true">↗</span></Link>
      </Container>
    </section>
  );
}
