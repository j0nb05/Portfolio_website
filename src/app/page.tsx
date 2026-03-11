import Link from "next/link";
import { ArrowRight, Calendar, FileText, BarChart3, Kanban, Star, MessageCircle } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { Card, CardContent } from "@/components/ui/card";
import { services } from "@/data/services";
import { industries } from "@/data/industries";
import { getIcon } from "@/lib/icons";

const featuredDemos = [
  {
    slug: "booking",
    title: "Booking Scheduler",
    description: "Let customers book appointments, service calls, or reservations online — 24/7.",
    icon: Calendar,
    color: "text-chart-1",
    bg: "bg-chart-1/10",
  },
  {
    slug: "crm",
    title: "CRM & Lead Tracker",
    description: "Kanban pipeline to track every lead from first inquiry to closed deal.",
    icon: Kanban,
    color: "text-chart-2",
    bg: "bg-chart-2/10",
  },
  {
    slug: "dashboard",
    title: "Business Dashboard",
    description: "Unified view of leads, revenue, reviews, email campaigns, and staff coverage.",
    icon: BarChart3,
    color: "text-chart-4",
    bg: "bg-chart-4/10",
  },
  {
    slug: "review-manager",
    title: "Review Manager",
    description: "Monitor Google reviews, respond with templates, and request reviews from customers.",
    icon: Star,
    color: "text-chart-4",
    bg: "bg-chart-4/10",
  },
  {
    slug: "quote-builder",
    title: "Quote Builder",
    description: "Interactive quote generator with instant estimates and online payment.",
    icon: FileText,
    color: "text-chart-3",
    bg: "bg-chart-3/10",
  },
  {
    slug: "ai-chat",
    title: "AI Chat Widget",
    description: "Intelligent chatbot that answers customer questions 24/7 on your website.",
    icon: MessageCircle,
    color: "text-chart-5",
    bg: "bg-chart-5/10",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/10" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 py-20 sm:py-28 lg:py-36">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              Based in Vancouver, BC
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1]">
              Custom Web Solutions for{" "}
              <span className="text-primary">Small Businesses</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl">
              Booking systems, customer portals, dashboards, and more — built
              exactly the way your business needs them. Affordable, modern, and
              tailored to you.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <ButtonLink href="/demos" size="lg" className="text-base">
                  See What I Can Build
                  <ArrowRight className="ml-2 h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="/contact" size="lg" variant="outline" className="text-base">
                Book a Free Consultation
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* Problem / Solution Strip */}
      <section className="border-y border-border/50 bg-muted/30">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                problem: "Still using spreadsheets to manage appointments?",
                solution: "Online booking that works while you're on the job.",
                link: "/demos/booking",
              },
              {
                problem: "Losing leads because customers can't reach you?",
                solution: "Smart contact forms that capture every inquiry.",
                link: "/demos/contact-form",
              },
              {
                problem: "Spending evenings writing quotes by hand?",
                solution: "Instant quote builder your customers can use online.",
                link: "/demos/quote-builder",
              },
            ].map((item) => (
              <Link
                key={item.link}
                href={item.link}
                className="group rounded-xl border border-border/50 bg-background p-6 hover:border-primary/30 hover:shadow-sm transition-all"
              >
                <p className="text-sm font-medium text-muted-foreground">
                  {item.problem}
                </p>
                <p className="mt-2 font-semibold group-hover:text-primary transition-colors">
                  {item.solution}
                </p>
                <span className="mt-3 inline-flex items-center text-sm text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  Try the demo <ArrowRight className="ml-1 h-3 w-3" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Showcase */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Try It Before You Buy It
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Interactive demos of the tools I build. Click any card to try a
              fully working example — then imagine it customized for your
              business.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredDemos.map((demo) => {
              const Icon = demo.icon;
              return (
                <Link key={demo.slug} href={`/demos/${demo.slug}`}>
                  <Card className="group h-full hover:border-primary/30 hover:shadow-md transition-all cursor-pointer">
                    <CardContent className="p-6">
                      <div
                        className={`inline-flex items-center justify-center w-10 h-10 rounded-lg ${demo.bg} mb-4`}
                      >
                        <Icon className={`h-5 w-5 ${demo.color}`} />
                      </div>
                      <h3 className="font-semibold group-hover:text-primary transition-colors">
                        {demo.title}
                      </h3>
                      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                        {demo.description}
                      </p>
                      <span className="mt-4 inline-flex items-center text-sm font-medium text-primary">
                        Try Demo
                        <ArrowRight className="ml-1 h-3 w-3 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
          <div className="text-center mt-8">
            <ButtonLink href="/demos" variant="outline">
              See All 13 Interactive Demos <ArrowRight className="ml-2 h-4 w-4" />
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 sm:py-24 bg-muted/30 border-y border-border/50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              What I Do
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              From simple websites to full business platforms — everything your
              small business needs to thrive online.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {services.map((service) => {
              const Icon = getIcon(service.icon);
              return (
                <Link key={service.slug} href={`/services/${service.slug}`}>
                  <Card className="group h-full hover:border-primary/30 hover:shadow-md transition-all cursor-pointer">
                    <CardContent className="p-6">
                      <Icon className="h-6 w-6 text-primary mb-3" />
                      <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                        {service.description}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
          <div className="text-center mt-8">
            <ButtonLink href="/services" variant="outline">
                View All Services <ArrowRight className="ml-2 h-4 w-4" />
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Solutions for Your Industry
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Every business is different. I build solutions tailored to how your
              industry actually works.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {industries.map((industry) => {
              const Icon = getIcon(industry.icon);
              return (
                <Link key={industry.slug} href={`/industries/${industry.slug}`}>
                  <Card className="group h-full hover:border-primary/30 hover:shadow-sm transition-all cursor-pointer text-center">
                    <CardContent className="p-5">
                      <Icon className="h-8 w-8 text-primary mx-auto mb-3" />
                      <h3 className="text-sm font-semibold group-hover:text-primary transition-colors">
                        {industry.title}
                      </h3>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 bg-primary text-primary-foreground">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Ready to Modernize Your Business?
          </h2>
          <p className="mt-4 text-lg opacity-90 max-w-2xl mx-auto">
            Book a free 30-minute consultation. We&apos;ll discuss your needs, I&apos;ll
            show you what&apos;s possible, and you&apos;ll get a clear plan with honest
            pricing.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <ButtonLink
              href="/contact"
              size="lg"
              variant="secondary"
              className="text-base"
            >
              Book a Free Consultation
            </ButtonLink>
            <ButtonLink
              href="/demos"
              size="lg"
              variant="outline"
              className="text-base border-primary-foreground/50 text-primary-foreground bg-primary-foreground/10 hover:bg-primary-foreground/20"
            >
              Explore Demos First
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
