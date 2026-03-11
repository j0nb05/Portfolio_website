import { ButtonLink } from "@/components/ui/button-link";
import { Card, CardContent } from "@/components/ui/card";
import {
  Code,
  Smartphone,
  BarChart3,
  Globe,
  ArrowRight,
  User,
  DollarSign,
  Shield,
  Headphones,
  MapPin,
} from "lucide-react";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "About",
  description:
    "Vancouver-based web developer and IT consultant helping small businesses build custom digital solutions with Next.js, React, and modern web technologies.",
  path: "/about",
});

const capabilities = [
  {
    icon: Globe,
    title: "Web Applications",
    description:
      "Modern, responsive websites and web apps built with the latest technology. Fast, secure, and easy to manage.",
  },
  {
    icon: Smartphone,
    title: "Mobile-Ready Solutions",
    description:
      "Everything I build works beautifully on phones and tablets — because that's where your customers are.",
  },
  {
    icon: BarChart3,
    title: "Data & Analytics",
    description:
      "Dashboards, reporting tools, and data pipelines that turn raw numbers into actionable business insights.",
  },
  {
    icon: Code,
    title: "Custom Integrations",
    description:
      "Connect your tools and automate workflows. From payment processing to CRM syncing — I make your systems talk to each other.",
  },
];

const techStack = [
  { name: "Next.js", category: "Framework" },
  { name: "React", category: "UI Library" },
  { name: "TypeScript", category: "Language" },
  { name: "Tailwind CSS", category: "Styling" },
  { name: "Supabase", category: "Database & Auth" },
  { name: "Stripe", category: "Payments" },
];

const differentiators = [
  {
    icon: User,
    title: "Solo Attention, Not Agency Runaround",
    description:
      "When you work with me, you work with me — not a rotating cast of juniors. I handle every project personally, so nothing gets lost in translation.",
  },
  {
    icon: DollarSign,
    title: "No Agency Markup",
    description:
      "Without layers of management, account managers, and overhead, I pass real savings on to you. You get senior-level work at a fraction of agency pricing.",
  },
  {
    icon: Shield,
    title: "You Own Everything",
    description:
      "Your code, your domain, your data — it all belongs to you. No vendor lock-in, no proprietary platforms. If we part ways, you keep everything.",
  },
  {
    icon: Headphones,
    title: "Ongoing Support After Launch",
    description:
      "Launching is just the beginning. I offer ongoing maintenance, updates, and support so your site keeps running smoothly as your business grows.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero / Personal Story */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
              Building Digital Tools for{" "}
              <span className="text-primary">Real Businesses</span>
            </h1>
            <div className="mt-8 space-y-4 text-lg text-muted-foreground leading-relaxed">
              <p>
                I&apos;m a solo web developer and IT consultant based in
                Vancouver, BC. After years of watching local small businesses
                get quoted five-figure sums for basic websites — or struggle
                with cookie-cutter templates that never quite fit — I started
                WebCraft Studio to offer a better option.
              </p>
              <p>
                I&apos;ve worked on everything from immersive 3D web
                experiences and mobile apps to AI-powered data pipelines and
                business dashboards. But what I love most is taking that
                experience and applying it to practical solutions that help
                real businesses run better.
              </p>
              <p>
                My approach is simple: understand how your business actually
                works, then build tools that fit your workflow — not the other
                way around. Every project I take on is built from scratch,
                tailored to your specific needs, and designed to grow with
                you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-16 sm:py-24 bg-muted/30 border-y border-border/50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight mb-8">
            What I Bring to the Table
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {capabilities.map((cap) => {
              const Icon = cap.icon;
              return (
                <Card key={cap.title}>
                  <CardContent className="p-6">
                    <Icon className="h-6 w-6 text-primary mb-3" />
                    <h3 className="text-lg font-semibold">{cap.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                      {cap.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight mb-3">
            Tech I Work With
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl">
            I use a modern, proven stack so your project is fast, secure, and
            easy to maintain long after launch.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {techStack.map((tech) => (
              <div
                key={tech.name}
                className="rounded-lg border border-border/60 bg-card px-4 py-3 text-center"
              >
                <p className="font-semibold text-sm">{tech.name}</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {tech.category}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Work With Me */}
      <section className="py-16 sm:py-24 bg-muted/30 border-y border-border/50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight mb-8">
            Why Work With Me
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {differentiators.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.title}>
                  <CardContent className="p-6">
                    <Icon className="h-6 w-6 text-primary mb-3" />
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Vancouver Connection */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex items-center gap-2 mb-3">
            <MapPin className="h-5 w-5 text-primary" />
            <h2 className="text-3xl font-bold tracking-tight">
              Proudly Based in Vancouver
            </h2>
          </div>
          <div className="max-w-3xl space-y-4 text-lg text-muted-foreground leading-relaxed">
            <p>
              Vancouver has an incredible small business community — from
              Kitsilano yoga studios to Commercial Drive cafes to North Shore
              contractors. These businesses are the backbone of our city, but
              too often they&apos;re stuck with outdated websites, manual
              processes, or overpriced enterprise software that doesn&apos;t
              fit.
            </p>
            <p>
              Being local means I understand the Vancouver market — seasonal
              shifts, local competition, the neighbourhoods your customers
              come from. I&apos;m not an offshore team guessing at context.
              I&apos;m your neighbour, and I&apos;m invested in seeing your
              business thrive.
            </p>
            <p>
              I want to help local businesses compete with bigger players
              while keeping their unique character — through custom,
              affordable digital solutions built specifically for how each
              business operates.
            </p>
          </div>
          <div className="mt-10">
            <ButtonLink href="/contact" size="lg">
              Let&apos;s Talk About Your Business
              <ArrowRight className="ml-2 h-4 w-4" />
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
