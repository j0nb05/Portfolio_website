import { DemoShell } from "../_components/DemoShell";
import { SEOScorecardDemo } from "./SEOScorecardDemo";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "SEO Health Scorecard Demo",
  description:
    "Interactive demo that audits a Google Business Profile and local SEO presence, scoring completeness, on-page factors, citation consistency, and review health.",
  path: "/demos/seo-scorecard",
});

export default function SEOScorecardPage() {
  return (
    <DemoShell
      title="SEO Health Scorecard"
      description="Audit your Google Business Profile and local SEO presence. Get scored across completeness, on-page SEO, citation consistency, and review health with prioritized recommendations."
    >
      <SEOScorecardDemo />
    </DemoShell>
  );
}
