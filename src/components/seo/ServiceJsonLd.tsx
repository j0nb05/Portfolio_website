import type { Service } from "@/data/services";

export function ServiceJsonLd({ service }: { service: Service }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    provider: {
      "@type": "LocalBusiness",
      name: "WebCraft Studio",
      url: "https://webcraftstudio.ca",
    },
    areaServed: {
      "@type": "City",
      name: "Vancouver",
    },
    url: `https://webcraftstudio.ca/services/${service.slug}`,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
