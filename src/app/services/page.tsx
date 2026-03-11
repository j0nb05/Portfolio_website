import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { Card, CardContent } from "@/components/ui/card";
import { services } from "@/data/services";
import { createMetadata } from "@/lib/seo";
import { getIcon } from "@/lib/icons";

export const metadata = createMetadata({
  title: "Services",
  description:
    "Web development, IT consulting, custom business solutions, and ongoing maintenance for Vancouver small businesses.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
              Services
            </h1>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              From a simple website to a full business platform — I build what
              you need, how you need it. Every solution is custom-built and
              priced fairly.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {services.map((service) => {
              const Icon = getIcon(service.icon);
              return (
                <Card key={service.slug} className="overflow-hidden">
                  <CardContent className="p-6 sm:p-8">
                    <div className="flex flex-col sm:flex-row gap-6">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <Icon className="h-6 w-6 text-primary" />
                          <h2 className="text-xl font-semibold">
                            {service.title}
                          </h2>
                        </div>
                        <p className="text-muted-foreground leading-relaxed">
                          {service.description}
                        </p>
                        <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {service.features.map((feature) => (
                            <li
                              key={feature}
                              className="flex items-start gap-2 text-sm text-muted-foreground"
                            >
                              <span className="text-primary mt-1">&#10003;</span>
                              {feature}
                            </li>
                          ))}
                        </ul>
                        <div className="mt-6">
                          <ButtonLink href={`/services/${service.slug}`} variant="outline" size="sm">
                              Learn More
                              <ArrowRight className="ml-2 h-3 w-3" />
                          </ButtonLink>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-primary text-primary-foreground">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 text-center">
          <h2 className="text-3xl font-bold tracking-tight">
            Not Sure What You Need?
          </h2>
          <p className="mt-4 text-lg opacity-90 max-w-xl mx-auto">
            No problem. Book a free consultation and we&apos;ll figure it out
            together. No pressure, no jargon — just honest advice.
          </p>
          <ButtonLink href="/contact" size="lg" variant="secondary" className="mt-8">
            Book a Free Consultation
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
