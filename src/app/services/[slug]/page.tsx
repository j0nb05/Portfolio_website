import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { Card, CardContent } from "@/components/ui/card";
import { services } from "@/data/services";
import { ServiceJsonLd } from "@/components/seo/ServiceJsonLd";
import { createMetadata } from "@/lib/seo";
import { getIcon } from "@/lib/icons";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return createMetadata({
    title: service.title,
    description: service.description,
    path: `/services/${slug}`,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const Icon = getIcon(service.icon);

  return (
    <>
      <ServiceJsonLd service={service} />
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Link
            href="/services"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            &larr; All Services
          </Link>

          <div className="mt-6 max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <Icon className="h-8 w-8 text-primary" />
              <h1 className="text-4xl font-bold tracking-tight">
                {service.title}
              </h1>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {service.description}
            </p>
          </div>

          <div className="mt-12">
            <h2 className="text-2xl font-semibold mb-6">What&apos;s Included</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {service.features.map((feature) => (
                <Card key={feature}>
                  <CardContent className="p-4 flex items-start gap-3">
                    <span className="text-primary mt-0.5 text-lg">&#10003;</span>
                    <span className="text-sm">{feature}</span>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {service.relatedDemos.length > 0 && (
            <div className="mt-12">
              <h2 className="text-2xl font-semibold mb-6">See It in Action</h2>
              <div className="flex flex-wrap gap-3">
                {service.relatedDemos.map((demoSlug) => (
                  <ButtonLink key={demoSlug} href={`/demos/${demoSlug}`} variant="outline" size="sm">
                      Try {demoSlug.replace("-", " ")} demo
                      <ArrowRight className="ml-2 h-3 w-3" />
                  </ButtonLink>
                ))}
              </div>
            </div>
          )}

          <div className="mt-12 rounded-xl bg-muted/50 border border-border/50 p-8">
            <h2 className="text-2xl font-semibold">
              Interested in {service.shortTitle}?
            </h2>
            <p className="mt-2 text-muted-foreground">
              Let&apos;s discuss how I can build a custom solution for your
              business. Free consultation, no obligations.
            </p>
            <ButtonLink href="/contact" size="lg" className="mt-6">
                Get in Touch <ArrowRight className="ml-2 h-4 w-4" />
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
