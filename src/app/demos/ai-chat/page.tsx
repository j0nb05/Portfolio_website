import { DemoShell } from "../_components/DemoShell";
import { AIChatDemo } from "./AIChatDemo";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "AI Chat Widget Demo",
  description:
    "Interactive demo of an AI-powered FAQ chatbot widget that answers common customer questions 24/7.",
  path: "/demos/ai-chat",
});

export default function AIChatDemoPage() {
  return (
    <DemoShell
      title="AI Chat Widget"
      description="An intelligent chatbot that answers your customers' most common questions 24/7 — hours, pricing, booking, and more. Configure it with your business info and embed it on any website."
    >
      <AIChatDemo />
    </DemoShell>
  );
}
