export function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "WebCraft Studio",
    description:
      "Custom web development and IT solutions for Vancouver small businesses. Booking systems, dashboards, customer portals, and more — built to fit your business.",
    url: "https://webcraftstudio.ca",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Vancouver",
      addressRegion: "BC",
      addressCountry: "CA",
    },
    areaServed: {
      "@type": "City",
      name: "Vancouver",
    },
    priceRange: "$$",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
