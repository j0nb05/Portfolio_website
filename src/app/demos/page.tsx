import Link from "next/link";
import {
  Calendar,
  MessageSquare,
  FileText,
  BarChart3,
  Users,
  Receipt,
  ArrowRight,
  Kanban,
  Star,
  Mail,
  Search,
  Package,
  Clock,
  MessageCircle,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Interactive Demos",
  description:
    "Try fully working demos of booking systems, contact forms, quote builders, dashboards, customer portals, and invoicing tools.",
  path: "/demos",
});

const demos = [
  {
    slug: "booking",
    title: "Booking Scheduler",
    description:
      "A complete appointment and reservation system. Customers pick a date, choose a time slot, fill in their details, and get a confirmation — all without a phone call.",
    icon: Calendar,
    industries: ["Trades", "Restaurants", "Health & Wellness"],
    color: "text-chart-1",
    bg: "bg-chart-1/10",
  },
  {
    slug: "contact-form",
    title: "Smart Contact Forms",
    description:
      "Configurable intake forms with real-time validation, conditional fields, and instant email notifications. Toggle fields on and off to see how customization works.",
    icon: MessageSquare,
    industries: ["All Industries"],
    color: "text-chart-2",
    bg: "bg-chart-2/10",
  },
  {
    slug: "quote-builder",
    title: "Quote Builder",
    description:
      "An interactive, multi-step quote generator. Customers select services, add details, and get a formatted estimate instantly — no back-and-forth needed.",
    icon: FileText,
    industries: ["Trades", "Professional Services"],
    color: "text-chart-3",
    bg: "bg-chart-3/10",
  },
  {
    slug: "dashboard",
    title: "Analytics Dashboard",
    description:
      "A business metrics overview with KPI cards, interactive charts, date filtering, and an activity feed. See your leads, bookings, and revenue at a glance.",
    icon: BarChart3,
    industries: ["All Industries"],
    color: "text-chart-4",
    bg: "bg-chart-4/10",
  },
  {
    slug: "customer-portal",
    title: "Customer Portal",
    description:
      "A self-service hub where your customers can view appointments, download invoices, send messages, and manage their profile. Reduces your support workload.",
    icon: Users,
    industries: ["Health & Wellness", "Professional Services"],
    color: "text-chart-5",
    bg: "bg-chart-5/10",
  },
  {
    slug: "invoice",
    title: "Invoice System",
    description:
      "Create professional invoices with line items, tax calculations, and a live preview. Send them digitally and collect payment online via Stripe.",
    icon: Receipt,
    industries: ["Trades", "Professional Services", "Retail"],
    color: "text-chart-1",
    bg: "bg-chart-1/10",
  },
  {
    slug: "crm",
    title: "CRM & Lead Tracker",
    description:
      "A Kanban-style pipeline to track every lead from first inquiry to closed deal. Never lose track of a prospect again.",
    icon: Kanban,
    industries: ["All Industries"],
    color: "text-chart-2",
    bg: "bg-chart-2/10",
  },
  {
    slug: "review-manager",
    title: "Review Manager",
    description:
      "Monitor your Google and Yelp reviews, respond with templates, and send review request emails to happy customers.",
    icon: Star,
    industries: ["All Industries"],
    color: "text-chart-4",
    bg: "bg-chart-4/10",
  },
  {
    slug: "seo-scorecard",
    title: "SEO Health Scorecard",
    description:
      "Audit your Google Business Profile and local SEO in seconds. See what's working, what's missing, and get prioritized recommendations.",
    icon: Search,
    industries: ["All Industries"],
    color: "text-chart-3",
    bg: "bg-chart-3/10",
  },
  {
    slug: "email-marketing",
    title: "Email Marketing",
    description:
      "Build and send email campaigns with a visual editor, manage subscribers, and track open and click rates — all without Mailchimp.",
    icon: Mail,
    industries: ["All Industries"],
    color: "text-chart-5",
    bg: "bg-chart-5/10",
  },
  {
    slug: "inventory-manager",
    title: "Inventory & Menu Manager",
    description:
      "Track stock levels, manage categories, and get low-stock alerts. Works for restaurant menus, retail products, or trade supplies.",
    icon: Package,
    industries: ["Restaurants", "Retail", "Trades"],
    color: "text-chart-1",
    bg: "bg-chart-1/10",
  },
  {
    slug: "employee-scheduler",
    title: "Employee Scheduling",
    description:
      "Build weekly staff schedules in minutes. See availability at a glance, assign shifts with a click, and spot coverage gaps instantly.",
    icon: Clock,
    industries: ["Restaurants", "Retail", "Health & Wellness"],
    color: "text-chart-4",
    bg: "bg-chart-4/10",
  },
  {
    slug: "ai-chat",
    title: "AI Chat Widget",
    description:
      "An intelligent chatbot for your website that answers customer questions 24/7 — hours, pricing, booking, and more. Configure it with your business info.",
    icon: MessageCircle,
    industries: ["All Industries"],
    color: "text-chart-3",
    bg: "bg-chart-3/10",
  },
];

export default function DemosPage() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
            Interactive Demos
          </h1>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Don&apos;t just take my word for it — try these fully working demos.
            Each one represents a tool I can build and customize for your
            business. Switch industries and themes to see how flexible they are.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {demos.map((demo) => {
            const Icon = demo.icon;
            return (
              <Link key={demo.slug} href={`/demos/${demo.slug}`}>
                <Card className="group h-full hover:border-primary/30 hover:shadow-md transition-all cursor-pointer">
                  <CardContent className="p-6">
                    <div
                      className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${demo.bg} mb-4`}
                    >
                      <Icon className={`h-6 w-6 ${demo.color}`} />
                    </div>
                    <h2 className="text-lg font-semibold group-hover:text-primary transition-colors">
                      {demo.title}
                    </h2>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                      {demo.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {demo.industries.map((ind) => (
                        <Badge key={ind} variant="secondary" className="text-xs">
                          {ind}
                        </Badge>
                      ))}
                    </div>
                    <span className="mt-4 inline-flex items-center text-sm font-medium text-primary">
                      Launch Demo
                      <ArrowRight className="ml-1 h-3 w-3 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
