import { DemoShell } from "../_components/DemoShell";
import { SchedulerDemo } from "./SchedulerDemo";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Employee Scheduling Demo",
  description:
    "Interactive demo of a staff scheduling system with weekly view, availability tracking, and coverage alerts.",
  path: "/demos/employee-scheduler",
});

export default function SchedulerDemoPage() {
  return (
    <DemoShell
      title="Employee Scheduling"
      description="Build your weekly staff schedule in minutes. See availability at a glance, assign shifts with a click, and spot coverage gaps before they become problems."
    >
      <SchedulerDemo />
    </DemoShell>
  );
}
