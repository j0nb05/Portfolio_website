import { DemoShell } from "../_components/DemoShell";
import { CRMDemo } from "./CRMDemo";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "CRM & Lead Tracker Demo",
  description:
    "Interactive demo of a simple CRM with a Kanban-style lead pipeline, contact management, and conversion tracking.",
  path: "/demos/crm",
});

export default function CRMDemoPage() {
  return (
    <DemoShell
      title="CRM & Lead Tracker"
      description="Track every lead from first inquiry to closed deal. A simple, visual pipeline that keeps nothing falling through the cracks."
    >
      <CRMDemo />
    </DemoShell>
  );
}
