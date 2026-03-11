import { DemoShell } from "../_components/DemoShell";
import { ReviewManagerDemo } from "./ReviewManagerDemo";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Review Manager Demo",
  description:
    "Interactive demo of a review and reputation management dashboard for monitoring Google reviews, responding to feedback, and requesting new reviews.",
  path: "/demos/review-manager",
});

export default function ReviewManagerDemoPage() {
  return (
    <DemoShell
      title="Review Manager"
      description="Monitor your Google reviews, respond to customer feedback with templates, and send review requests to grow your online reputation."
    >
      <ReviewManagerDemo />
    </DemoShell>
  );
}
