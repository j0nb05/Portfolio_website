import { DemoShell } from "../_components/DemoShell";
import { DashboardDemo } from "./DashboardDemo";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Analytics Dashboard Demo",
  description:
    "Interactive demo of a business analytics dashboard with KPIs, charts, and real-time activity feeds.",
  path: "/demos/dashboard",
});

export default function DashboardDemoPage() {
  return (
    <DemoShell
      title="Analytics Dashboard"
      description="Track your business metrics at a glance — visitors, leads, revenue, and conversion rates with interactive charts and date filtering."
    >
      <DashboardDemo />
    </DemoShell>
  );
}
