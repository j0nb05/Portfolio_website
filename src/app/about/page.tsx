import { ButtonLink } from "@/components/ui/button-link";
import { Card, CardContent } from "@/components/ui/card";
import { Code, Smartphone, BarChart3, Globe, ArrowRight } from "lucide-react";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "About",
  description:
    "Vancouver-based web developer and IT consultant helping small businesses build custom digital solutions.",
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

export default function AboutPage() {
  return (
    <>
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
              Building Digital Tools for{" "}
              <span className="text-primary">Real Businesses</span>
            </h1>
            <div className="mt-8 space-y-4 text-lg text-muted-foreground leading-relaxed">
              <p>
                I&apos;m a web developer and IT consultant based in Vancouver, BC. I
                help small and medium businesses get the digital tools they
                need — without the enterprise price tag.
              </p>
              <p>
                I&apos;ve worked on everything from immersive 3D web experiences and
                mobile apps to AI-powered data pipelines and business
                dashboards. But what I love most is taking that experience and
                applying it to practical solutions that help real businesses run
                better.
              </p>
              <p>
                My approach is simple: understand how your business actually
                works, then build tools that fit your workflow. Not the other
                way around. Every project I take on is built from scratch,
                tailored to your specific needs, and designed to grow with you.
              </p>
            </div>
          </div>
        </div>
      </section>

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

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight mb-8">
            Why Vancouver Small Businesses?
          </h2>
          <div className="max-w-3xl space-y-4 text-lg text-muted-foreground leading-relaxed">
            <p>
              Vancouver has an incredible small business community — from
              Kitsilano yoga studios to Commercial Drive cafes to North Shore
              contractors. These businesses are the backbone of our city, but
              too often they&apos;re stuck with outdated websites, manual processes,
              or overpriced enterprise software that doesn&apos;t fit.
            </p>
            <p>
              I want to change that. By offering custom, affordable solutions
              built specifically for how each business operates, I help local
              businesses compete with bigger players while keeping their
              unique character.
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
