import { DemoShell } from "../_components/DemoShell";
import { EmailMarketingDemo } from "./EmailMarketingDemo";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Email Marketing Demo",
  description:
    "Interactive demo of an email marketing tool for building and sending campaigns, tracking open rates, and managing subscriber engagement.",
  path: "/demos/email-marketing",
});

export default function EmailMarketingDemoPage() {
  return (
    <DemoShell
      title="Email Marketing"
      description="Build and send beautiful email campaigns to your subscribers. Track opens, clicks, and engagement with detailed analytics."
    >
      <EmailMarketingDemo />
    </DemoShell>
  );
}
