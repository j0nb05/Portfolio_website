import { DemoShell } from "../_components/DemoShell";
import { CustomerPortalDemo } from "./CustomerPortalDemo";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Customer Portal Demo",
  description:
    "Interactive demo of a customer self-service portal with appointments, invoices, messages, and profile management.",
  path: "/demos/customer-portal",
});

export default function CustomerPortalDemoPage() {
  return (
    <DemoShell
      title="Customer Portal"
      description="A self-service hub where your customers can view appointments, download invoices, read messages, and manage their profile."
    >
      <CustomerPortalDemo />
    </DemoShell>
  );
}
