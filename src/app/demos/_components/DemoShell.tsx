"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Palette, Building2, Info } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { Badge } from "@/components/ui/badge";
import {
  useDemoTheme,
  DemoThemeProvider,
  type DemoTheme,
  type IndustryContext,
} from "./DemoThemeProvider";

const themes: { value: DemoTheme; label: string }[] = [
  { value: "modern", label: "Modern" },
  { value: "classic", label: "Classic" },
  { value: "vibrant", label: "Vibrant" },
  { value: "minimal", label: "Minimal" },
];

const industries: { value: IndustryContext; label: string }[] = [
  { value: "trades", label: "Trades" },
  { value: "restaurant", label: "Restaurant" },
  { value: "health", label: "Health" },
  { value: "retail", label: "Retail" },
  { value: "professional", label: "Professional" },
];

function DemoShellInner({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  const { theme, setTheme, industry, setIndustry, labels } = useDemoTheme();

  return (
    <div className="py-8 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Back link */}
        <Link
          href="/demos"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft className="mr-1 h-3 w-3" />
          All Demos
        </Link>

        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-2xl sm:text-3xl font-bold">{title}</h1>
            <Badge variant="secondary" className="text-xs">
              Interactive Demo
            </Badge>
          </div>
          <p className="text-muted-foreground">{description}</p>
        </div>

        {/* Controls bar */}
        <div className="flex flex-wrap items-center gap-4 p-4 rounded-xl border border-border/50 bg-muted/30 mb-6">
          {/* Theme switcher */}
          <div className="flex items-center gap-2">
            <Palette className="h-4 w-4 text-muted-foreground" />
            <span className="text-xs text-muted-foreground font-medium">
              Theme:
            </span>
            <div className="flex gap-1">
              {themes.map((t) => (
                <button
                  key={t.value}
                  onClick={() => setTheme(t.value)}
                  className={`px-2.5 py-1 text-xs rounded-md transition-colors ${
                    theme === t.value
                      ? "bg-primary text-primary-foreground"
                      : "bg-background hover:bg-accent text-muted-foreground"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="h-4 w-px bg-border hidden sm:block" />

          {/* Industry switcher */}
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4 text-muted-foreground" />
            <span className="text-xs text-muted-foreground font-medium">
              See as:
            </span>
            <div className="flex gap-1">
              {industries.map((ind) => (
                <button
                  key={ind.value}
                  onClick={() => setIndustry(ind.value)}
                  className={`px-2.5 py-1 text-xs rounded-md transition-colors ${
                    industry === ind.value
                      ? "bg-primary text-primary-foreground"
                      : "bg-background hover:bg-accent text-muted-foreground"
                  }`}
                >
                  {ind.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Info bar */}
        <div className="flex items-start gap-2 p-3 rounded-lg bg-accent/50 text-sm text-muted-foreground mb-6">
          <Info className="h-4 w-4 mt-0.5 shrink-0" />
          <p>
            This is a fully interactive demo. Currently showing as a{" "}
            <strong className="text-foreground">{labels.businessType}</strong>{" "}
            business. Switch industries and themes above to see how this tool
            adapts to different businesses.
          </p>
        </div>

        {/* Demo content */}
        <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden">
          {children}
        </div>

        {/* CTA footer */}
        <div className="mt-8 rounded-xl bg-primary text-primary-foreground p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold">
              Want something like this for your business?
            </h3>
            <p className="text-sm opacity-90 mt-1">
              I&apos;ll customize it to match your brand, workflow, and exact
              requirements.
            </p>
          </div>
          <ButtonLink href="/contact" variant="secondary" size="lg" className="shrink-0">
              Let&apos;s Talk <ArrowRight className="ml-2 h-4 w-4" />
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}

export function DemoShell({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <DemoThemeProvider>
      <DemoShellInner title={title} description={description}>
        {children}
      </DemoShellInner>
    </DemoThemeProvider>
  );
}
