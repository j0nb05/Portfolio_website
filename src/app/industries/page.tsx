import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { industries } from "@/data/industries";
import { createMetadata } from "@/lib/seo";
import { getIcon } from "@/lib/icons";

export const metadata = createMetadata({
  title: "Industries",
  description:
    "Web solutions tailored for Vancouver trades, restaurants, retail, health & wellness, and professional services.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
            Solutions by Industry
          </h1>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Every industry has unique challenges. I build tools that solve the
            specific problems your type of business faces every day.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((industry) => {
            const Icon = getIcon(industry.icon);
            return (
              <Link
                key={industry.slug}
                href={`/industries/${industry.slug}`}
              >
                <Card className="group h-full hover:border-primary/30 hover:shadow-md transition-all cursor-pointer">
                  <CardContent className="p-6">
                    <Icon className="h-8 w-8 text-primary mb-4" />
                    <h2 className="text-lg font-semibold group-hover:text-primary transition-colors">
                      {industry.title}
                    </h2>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                      {industry.description}
                    </p>
                    <span className="mt-4 inline-flex items-center text-sm font-medium text-primary">
                      Learn More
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
