import { DemoShell } from "../_components/DemoShell";
import { InvoiceDemo } from "./InvoiceDemo";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Invoice System Demo",
  description:
    "Interactive demo of an invoice creation tool with line items, tax calculations, and a live preview.",
  path: "/demos/invoice",
});

export default function InvoiceDemoPage() {
  return (
    <DemoShell
      title="Invoice System"
      description="Create professional invoices with line items, tax calculations, and a live preview. Send them digitally and track payment status."
    >
      <InvoiceDemo />
    </DemoShell>
  );
}
