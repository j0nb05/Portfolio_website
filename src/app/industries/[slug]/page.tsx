import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, AlertCircle, CheckCircle2 } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { Card, CardContent } from "@/components/ui/card";
import { industries } from "@/data/industries";
import { createMetadata } from "@/lib/seo";
import { getIcon } from "@/lib/icons";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = industries.find((i) => i.slug === slug);
  if (!industry) return {};
  return createMetadata({
    title: industry.title,
    description: industry.description,
    path: `/industries/${slug}`,
  });
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = industries.find((i) => i.slug === slug);
  if (!industry) notFound();

  const Icon = getIcon(industry.icon);

  return (
    <>
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Link
            href="/industries"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            &larr; All Industries
          </Link>

          <div className="mt-6 max-w-3xl">
            <Icon className="h-10 w-10 text-primary mb-4" />
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
              {industry.headline}
            </h1>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              {industry.description}
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-destructive" />
                Common Pain Points
              </h2>
              <div className="space-y-3">
                {industry.painPoints.map((point) => (
                  <Card key={point}>
                    <CardContent className="p-4 text-sm text-muted-foreground">
                      {point}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-chart-2" />
                How I Can Help
              </h2>
              <div className="space-y-3">
                {industry.solutions.map((solution) => (
                  <Card key={solution} className="border-chart-2/20">
                    <CardContent className="p-4 text-sm">
                      {solution}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {industry.relatedDemos.length > 0 && (
            <div className="mt-16">
              <h2 className="text-2xl font-semibold mb-6">
                Try Relevant Demos
              </h2>
              <div className="flex flex-wrap gap-3">
                {industry.relatedDemos.map((demoSlug) => (
                  <ButtonLink key={demoSlug} href={`/demos/${demoSlug}`} variant="outline">
                      {demoSlug.replace("-", " ")} demo
                      <ArrowRight className="ml-2 h-3 w-3" />
                  </ButtonLink>
                ))}
              </div>
            </div>
          )}

          <div className="mt-16 rounded-xl bg-primary text-primary-foreground p-8 sm:p-12">
            <h2 className="text-2xl sm:text-3xl font-bold">
              Ready to Upgrade Your {industry.title} Business?
            </h2>
            <p className="mt-3 text-lg opacity-90">
              Let&apos;s discuss exactly what your business needs. Free consultation,
              clear pricing, no surprises.
            </p>
            <ButtonLink href="/contact" size="lg" variant="secondary" className="mt-6">
                Book a Free Consultation
                <ArrowRight className="ml-2 h-4 w-4" />
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
