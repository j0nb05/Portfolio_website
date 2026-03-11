import { DemoShell } from "../_components/DemoShell";
import { ContactFormDemo } from "./ContactFormDemo";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Contact Form Demo",
  description:
    "Interactive demo of a configurable contact form with real-time validation and field customization.",
  path: "/demos/contact-form",
});

export default function ContactFormDemoPage() {
  return (
    <DemoShell
      title="Smart Contact Forms"
      description="Configurable intake forms with validation, conditional fields, and instant email notifications. Toggle fields on and off to see customization in action."
    >
      <ContactFormDemo />
    </DemoShell>
  );
}
