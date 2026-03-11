import { DemoShell } from "../_components/DemoShell";
import { QuoteBuilderDemo } from "./QuoteBuilderDemo";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Quote Builder Demo",
  description:
    "Interactive demo of a multi-step quote generator with real-time pricing and service selection.",
  path: "/demos/quote-builder",
});

export default function QuoteBuilderDemoPage() {
  return (
    <DemoShell
      title="Quote Builder"
      description="An interactive, multi-step quote generator. Select services, adjust quantities, and get a formatted estimate instantly."
    >
      <QuoteBuilderDemo />
    </DemoShell>
  );
}
