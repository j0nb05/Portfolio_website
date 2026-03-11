import { DemoShell } from "../_components/DemoShell";
import { BookingDemo } from "./BookingDemo";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Booking Scheduler Demo",
  description:
    "Interactive demo of an appointment and reservation booking system. Try it live — pick a date, choose a time, and book.",
  path: "/demos/booking",
});

export default function BookingDemoPage() {
  return (
    <DemoShell
      title="Booking Scheduler"
      description="A complete appointment and reservation system. Customers pick a date, choose a time slot, select a service, and get a confirmation."
    >
      <BookingDemo />
    </DemoShell>
  );
}
