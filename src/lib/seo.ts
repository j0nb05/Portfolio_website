import type { Metadata } from "next";

const SITE_NAME = "WebCraft Studio";
const SITE_URL = "https://webcraftstudio.ca";
const DEFAULT_DESCRIPTION =
  "Custom web development and IT solutions for Vancouver small businesses. Booking systems, dashboards, customer portals, and more — built to fit your business.";

export function createMetadata(overrides: {
  title?: string;
  description?: string;
  path?: string;
  ogImage?: string;
}): Metadata {
  const title = overrides.title
    ? `${overrides.title} | ${SITE_NAME}`
    : `${SITE_NAME} | Vancouver Web Developer & IT Consultant`;
  const description = overrides.description || DEFAULT_DESCRIPTION;
  const url = overrides.path ? `${SITE_URL}${overrides.path}` : SITE_URL;

  return {
    title,
    description,
    metadataBase: new URL(SITE_URL),
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_CA",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
