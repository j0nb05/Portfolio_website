"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Search,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Globe,
  MapPin,
  Star,
  Shield,
  ArrowRight,
  RotateCcw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useDemoTheme } from "../_components/DemoThemeProvider";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

type CheckStatus = "pass" | "fail" | "warning";

interface CheckItem {
  label: string;
  status: CheckStatus;
  detail: string;
}

interface Category {
  name: string;
  icon: React.ReactNode;
  score: number;
  checks: CheckItem[];
}

interface Recommendation {
  priority: "high" | "medium" | "low";
  text: string;
}

/* ------------------------------------------------------------------ */
/*  Progress bar (simple div-based)                                    */
/* ------------------------------------------------------------------ */

function ProgressBar({ value, max = 100 }: { value: number; max?: number }) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  const color =
    pct >= 80
      ? "bg-emerald-500"
      : pct >= 50
        ? "bg-amber-500"
        : "bg-red-500";

  return (
    <div className="h-2.5 w-full rounded-full bg-muted">
      <div
        className={`h-2.5 rounded-full transition-all duration-700 ease-out ${color}`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Circular score display                                             */
/* ------------------------------------------------------------------ */

function CircularScore({ score, size = 160 }: { score: number; size?: number }) {
  const strokeWidth = 12;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  const color =
    score >= 80
      ? "stroke-emerald-500"
      : score >= 50
        ? "stroke-amber-500"
        : "stroke-red-500";

  const textColor =
    score >= 80
      ? "text-emerald-600"
      : score >= 50
        ? "text-amber-600"
        : "text-red-600";

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          className="stroke-muted"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className={`${color} transition-all duration-1000 ease-out`}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className={`text-4xl font-bold ${textColor}`}>{score}</span>
        <span className="text-xs text-muted-foreground">/100</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Status icon helper                                                 */
/* ------------------------------------------------------------------ */

function StatusIcon({ status }: { status: CheckStatus }) {
  switch (status) {
    case "pass":
      return <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />;
    case "fail":
      return <XCircle className="h-4 w-4 shrink-0 text-red-500" />;
    case "warning":
      return <AlertCircle className="h-4 w-4 shrink-0 text-amber-500" />;
  }
}

function statusBadge(status: CheckStatus) {
  const map: Record<CheckStatus, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
    pass: { label: "Pass", variant: "secondary" },
    fail: { label: "Fail", variant: "destructive" },
    warning: { label: "Warning", variant: "outline" },
  };
  return map[status];
}

/* ------------------------------------------------------------------ */
/*  Build audit data from labels                                       */
/* ------------------------------------------------------------------ */

interface BuildCategoriesOptions {
  businessName: string;
  businessType: string;
  seoDirectories: string[];
  businessHours: string;
  reviewPlatforms: { name: string; url: string }[];
}

function buildCategories({ businessName, businessType, seoDirectories, businessHours, reviewPlatforms }: BuildCategoriesOptions): Category[] {
  const photoCount = Math.floor(Math.random() * 4) + 2; // 2-5
  const hasEnoughPhotos = photoCount >= 5;

  // Build directory listing checks from labels.seoDirectories
  const directoryChecks: CheckItem[] = seoDirectories.map((dir, i) => {
    // First directory (usually Google Business Profile) is always pass,
    // last one is fail, middle ones alternate warning/pass
    const status: CheckStatus =
      i === 0 ? "pass" : i === seoDirectories.length - 1 ? "fail" : i % 2 === 0 ? "pass" : "warning";
    const detail =
      status === "pass"
        ? `Verified listing found on ${dir}`
        : status === "warning"
          ? `${dir} listing exists but needs updates`
          : `No ${dir} listing found`;
    return { label: `Listed on ${dir}`, status, detail };
  });

  // Build review platform checks from labels.reviewPlatforms
  const reviewPlatformChecks: CheckItem[] = reviewPlatforms.map((platform, i) => {
    // First platform pass, others alternate
    const status: CheckStatus = i === 0 ? "pass" : i % 2 === 0 ? "pass" : "warning";
    const detail =
      status === "pass"
        ? `Active profile on ${platform.name} with recent reviews`
        : `${platform.name} profile needs more reviews`;
    return { label: `${platform.name} reviews`, status, detail };
  });

  return [
    {
      name: "Google Business Profile",
      icon: <Globe className="h-5 w-5" />,
      score: 72,
      checks: [
        { label: "Business name matches website", status: "pass", detail: `"${businessName}" is consistent across platforms` },
        { label: "Primary & secondary categories set", status: "pass", detail: `Listed as "${businessType}" with relevant subcategories` },
        { label: "Business hours listed", status: "pass", detail: `Hours displayed: ${businessHours}` },
        { label: "Photos uploaded", status: hasEnoughPhotos ? "pass" : "warning", detail: `${photoCount} photos found — Google recommends at least 10` },
        { label: "Business description filled", status: "warning", detail: "Description is present but under 250 characters" },
        { label: "Services / menu listed", status: "fail", detail: "No services or menu items added to the profile" },
      ],
    },
    {
      name: "On-Page SEO",
      icon: <Search className="h-5 w-5" />,
      score: 65,
      checks: [
        { label: "Title tags present on all pages", status: "pass", detail: "All 8 pages have unique title tags" },
        { label: "Meta descriptions set", status: "warning", detail: "5 of 8 pages have meta descriptions" },
        { label: "Mobile-friendly layout", status: "pass", detail: "Passes Google Mobile-Friendly Test" },
        { label: "Page speed (Core Web Vitals)", status: "fail", detail: "LCP 4.2s — should be under 2.5s" },
        { label: "Structured data / Schema markup", status: "fail", detail: "No LocalBusiness schema detected" },
        { label: "HTTPS enabled", status: "pass", detail: "Valid SSL certificate in place" },
      ],
    },
    {
      name: "Local Citations & NAP",
      icon: <MapPin className="h-5 w-5" />,
      score: 58,
      checks: [
        { label: "NAP consistent across directories", status: "warning", detail: "Phone number format differs on 2 directories" },
        ...directoryChecks,
      ],
    },
    {
      name: "Review Presence",
      icon: <Star className="h-5 w-5" />,
      score: 76,
      checks: [
        { label: "Average rating", status: "pass", detail: "4.3 stars across platforms" },
        { label: "Total review count", status: "warning", detail: "23 reviews — competitors average 45+" },
        ...reviewPlatformChecks,
        { label: "Recent reviews (last 90 days)", status: "pass", detail: "7 new reviews in the past 90 days" },
        { label: "Owner response rate", status: "fail", detail: "Only 30% of reviews have a response — aim for 90%+" },
      ],
    },
  ];
}

function buildRecommendations(categories: Category[]): Recommendation[] {
  const recs: Recommendation[] = [];

  for (const cat of categories) {
    for (const check of cat.checks) {
      if (check.status === "fail") {
        recs.push({ priority: "high", text: `${cat.name}: ${check.label} — ${check.detail}` });
      } else if (check.status === "warning") {
        recs.push({ priority: "medium", text: `${cat.name}: ${check.label} — ${check.detail}` });
      }
    }
  }

  // Sort: high first, then medium, then low
  const order: Record<string, number> = { high: 0, medium: 1, low: 2 };
  recs.sort((a, b) => order[a.priority] - order[b.priority]);

  return recs;
}

function computeOverall(categories: Category[]): number {
  const sum = categories.reduce((acc, c) => acc + c.score, 0);
  return Math.round(sum / categories.length);
}

/* ------------------------------------------------------------------ */
/*  Main component                                                     */
/* ------------------------------------------------------------------ */

export function SEOScorecardDemo() {
  const { labels } = useDemoTheme();
  const [auditState, setAuditState] = useState<"idle" | "running" | "done">("idle");
  const [displayScores, setDisplayScores] = useState<Record<string, number>>({});
  const [displayOverall, setDisplayOverall] = useState(0);
  const [categories, setCategories] = useState<Category[]>([]);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);

  const businessName = labels.tagline;
  const businessType = labels.businessType;

  const runAudit = useCallback(() => {
    setAuditState("running");
    setDisplayScores({});
    setDisplayOverall(0);

    const cats = buildCategories({
      businessName,
      businessType,
      seoDirectories: labels.seoDirectories,
      businessHours: labels.businessHours,
      reviewPlatforms: labels.reviewPlatforms,
    });
    setCategories(cats);
    setRecommendations(buildRecommendations(cats));

    const overall = computeOverall(cats);

    // Animate scores counting up
    const duration = 1200;
    const steps = 30;
    const interval = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);

      const scores: Record<string, number> = {};
      for (const cat of cats) {
        scores[cat.name] = Math.round(cat.score * eased);
      }
      setDisplayScores(scores);
      setDisplayOverall(Math.round(overall * eased));

      if (step >= steps) {
        clearInterval(timer);
        // Set final exact values
        const final: Record<string, number> = {};
        for (const cat of cats) {
          final[cat.name] = cat.score;
        }
        setDisplayScores(final);
        setDisplayOverall(overall);
        setAuditState("done");
      }
    }, interval);
  }, [businessName, businessType, labels.seoDirectories, labels.businessHours, labels.reviewPlatforms]);

  // Reset when industry/theme changes
  useEffect(() => {
    setAuditState("idle");
    setDisplayScores({});
    setDisplayOverall(0);
    setCategories([]);
    setRecommendations([]);
  }, [businessName, businessType]);

  /* ---- idle state ---- */
  if (auditState === "idle") {
    return (
      <div className="flex flex-col items-center gap-6 py-12">
        <div className="rounded-full bg-primary/10 p-6">
          <Search className="h-10 w-10 text-primary" />
        </div>
        <div className="text-center space-y-2 max-w-md">
          <h2 className="text-2xl font-semibold">SEO Health Scorecard</h2>
          <p className="text-muted-foreground">
            Run an audit on <span className="font-medium text-foreground">{businessName}</span> to
            evaluate Google Business Profile completeness, on-page SEO, local citation consistency,
            and review presence.
          </p>
        </div>
        <Button size="lg" onClick={runAudit} className="gap-2">
          <Search className="h-4 w-4" />
          Run Audit
        </Button>
      </div>
    );
  }

  /* ---- running / done states ---- */
  const isRunning = auditState === "running";

  return (
    <div className="space-y-8">
      {/* Header row */}
      <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start sm:gap-8">
        {/* Circular overall score */}
        <div className="flex flex-col items-center gap-2">
          <CircularScore score={displayOverall} />
          <span className="text-sm font-medium text-muted-foreground">Overall Score</span>
          {auditState === "done" && (
            <Badge
              variant={
                displayOverall >= 80
                  ? "secondary"
                  : displayOverall >= 50
                    ? "outline"
                    : "destructive"
              }
            >
              {displayOverall >= 80
                ? "Good"
                : displayOverall >= 50
                  ? "Needs Work"
                  : "Poor"}
            </Badge>
          )}
        </div>

        {/* Business info + category summary */}
        <div className="flex-1 space-y-4 text-center sm:text-left">
          <div>
            <h2 className="text-xl font-semibold">{businessName}</h2>
            <p className="text-sm text-muted-foreground">{businessType}</p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {categories.map((cat) => (
              <div key={cat.name} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-1.5 font-medium">
                    {cat.icon}
                    {cat.name}
                  </span>
                  <span className="tabular-nums font-semibold">
                    {displayScores[cat.name] ?? 0}
                  </span>
                </div>
                <ProgressBar value={displayScores[cat.name] ?? 0} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {isRunning && (
        <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <RotateCcw className="h-4 w-4 animate-spin" />
          Scanning {businessName}...
        </div>
      )}

      {/* Detailed checklist cards */}
      {auditState === "done" && (
        <>
          <Separator />

          <div className="grid gap-6 md:grid-cols-2">
            {categories.map((cat) => {
              const passCount = cat.checks.filter((c) => c.status === "pass").length;
              return (
                <Card key={cat.name}>
                  <CardContent className="p-5 space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="flex items-center gap-2 font-semibold">
                        {cat.icon}
                        {cat.name}
                      </h3>
                      <Badge variant="secondary">
                        {passCount}/{cat.checks.length} passed
                      </Badge>
                    </div>
                    <div className="space-y-2.5">
                      {cat.checks.map((check, i) => {
                        const badge = statusBadge(check.status);
                        return (
                          <div key={i} className="space-y-0.5">
                            <div className="flex items-start gap-2 text-sm">
                              <StatusIcon status={check.status} />
                              <div className="flex-1">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="font-medium">{check.label}</span>
                                  <Badge variant={badge.variant} className="text-[10px] px-1.5 py-0">
                                    {badge.label}
                                  </Badge>
                                </div>
                                <p className="text-xs text-muted-foreground mt-0.5">
                                  {check.detail}
                                </p>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Recommendations */}
          <Separator />

          <Card>
            <CardContent className="p-5 space-y-4">
              <h3 className="flex items-center gap-2 font-semibold">
                <Shield className="h-5 w-5" />
                Prioritized Recommendations
              </h3>
              <div className="space-y-3">
                {recommendations.map((rec, i) => (
                  <div key={i} className="flex items-start gap-3 text-sm">
                    <Badge
                      variant={
                        rec.priority === "high"
                          ? "destructive"
                          : rec.priority === "medium"
                            ? "outline"
                            : "secondary"
                      }
                      className="mt-0.5 shrink-0 text-[10px] uppercase"
                    >
                      {rec.priority}
                    </Badge>
                    <div className="flex items-start gap-1.5">
                      <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                      <span>{rec.text}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Re-run button */}
          <div className="flex justify-center">
            <Button variant="outline" onClick={runAudit} className="gap-2">
              <RotateCcw className="h-4 w-4" />
              Run Audit Again
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
