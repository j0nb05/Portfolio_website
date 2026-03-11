"use client";

import { useState } from "react";
import {
  Mail,
  Send,
  BarChart3,
  Users,
  MousePointerClick,
  Eye,
  Plus,
  CheckCircle2,
  Loader2,
  ArrowRight,
  TrendingUp,
  ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useDemoTheme } from "../_components/DemoThemeProvider";

type TemplateKey = "newsletter" | "promotion" | "announcement" | "followup";

interface PastCampaign {
  id: number;
  name: string;
  dateSent: string;
  recipients: number;
  openRate: number;
  clickRate: number;
  opensOverTime: { label: string; value: number }[];
  topLinks: { url: string; clicks: number }[];
  unsubscribes: number;
}

const templates: { key: TemplateKey; label: string; icon: typeof Mail }[] = [
  { key: "newsletter", label: "Monthly Newsletter", icon: Mail },
  { key: "promotion", label: "Special Promotion", icon: TrendingUp },
  { key: "announcement", label: "New Service Announcement", icon: Plus },
  { key: "followup", label: "Thank You / Follow-up", icon: CheckCircle2 },
];

const pastCampaigns: PastCampaign[] = [
  {
    id: 1,
    name: "February Newsletter",
    dateSent: "Feb 1, 2026",
    recipients: 812,
    openRate: 36.2,
    clickRate: 9.1,
    opensOverTime: [
      { label: "1h", value: 140 },
      { label: "4h", value: 95 },
      { label: "8h", value: 42 },
      { label: "24h", value: 18 },
      { label: "48h", value: 6 },
    ],
    topLinks: [
      { url: "Book Now CTA", clicks: 52 },
      { url: "View Services", clicks: 34 },
      { url: "Our Blog", clicks: 18 },
    ],
    unsubscribes: 3,
  },
  {
    id: 2,
    name: "Valentine's Day Promo",
    dateSent: "Feb 10, 2026",
    recipients: 847,
    openRate: 41.5,
    clickRate: 12.3,
    opensOverTime: [
      { label: "1h", value: 185 },
      { label: "4h", value: 110 },
      { label: "8h", value: 38 },
      { label: "24h", value: 15 },
      { label: "48h", value: 4 },
    ],
    topLinks: [
      { url: "Claim Offer", clicks: 78 },
      { url: "Gift Cards", clicks: 24 },
      { url: "Share with Friends", clicks: 12 },
    ],
    unsubscribes: 5,
  },
  {
    id: 3,
    name: "New Service Launch",
    dateSent: "Feb 20, 2026",
    recipients: 830,
    openRate: 29.8,
    clickRate: 6.4,
    opensOverTime: [
      { label: "1h", value: 98 },
      { label: "4h", value: 72 },
      { label: "8h", value: 50 },
      { label: "24h", value: 22 },
      { label: "48h", value: 8 },
    ],
    topLinks: [
      { url: "Learn More", clicks: 38 },
      { url: "Book Appointment", clicks: 15 },
    ],
    unsubscribes: 2,
  },
  {
    id: 4,
    name: "March Newsletter",
    dateSent: "Mar 1, 2026",
    recipients: 847,
    openRate: 33.1,
    clickRate: 7.8,
    opensOverTime: [
      { label: "1h", value: 120 },
      { label: "4h", value: 88 },
      { label: "8h", value: 45 },
      { label: "24h", value: 20 },
      { label: "48h", value: 10 },
    ],
    topLinks: [
      { url: "Read Article", clicks: 44 },
      { url: "Book Now", clicks: 22 },
      { url: "Refer a Friend", clicks: 8 },
    ],
    unsubscribes: 1,
  },
];

function getTemplateContent(
  key: TemplateKey,
  businessName: string,
  serviceName: string
) {
  switch (key) {
    case "newsletter":
      return {
        heroText: "Your Monthly Update",
        body: `Here's what's been happening at ${businessName} this month. We've been busy serving our community and have some exciting updates to share with you.`,
        cta: "Read More",
      };
    case "promotion":
      return {
        heroText: "Exclusive Offer Inside",
        body: `For a limited time, enjoy 20% off ${serviceName} at ${businessName}. This is our way of saying thank you for being a valued subscriber.`,
        cta: "Claim Your Discount",
      };
    case "announcement":
      return {
        heroText: "Something New is Here",
        body: `We're thrilled to announce a brand new addition to our offerings at ${businessName}. Come experience ${serviceName} and see what all the buzz is about.`,
        cta: "Learn More",
      };
    case "followup":
      return {
        heroText: "Thank You!",
        body: `We truly appreciate your recent visit to ${businessName}. Your satisfaction means the world to us. We'd love to hear about your experience.`,
        cta: "Leave a Review",
      };
  }
}

export function EmailMarketingDemo() {
  const { labels } = useDemoTheme();

  const [subject, setSubject] = useState("");
  const [selectedTemplate, setSelectedTemplate] =
    useState<TemplateKey | null>(null);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [selectedCampaign, setSelectedCampaign] =
    useState<PastCampaign | null>(null);

  const templateContent = selectedTemplate
    ? getTemplateContent(
        selectedTemplate,
        labels.tagline,
        labels.services[0]?.name || "our service"
      )
    : null;

  function handleSend() {
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
    }, 2000);
  }

  function handleReset() {
    setSent(false);
    setSubject("");
    setSelectedTemplate(null);
  }

  // KPI stats
  const totalSubscribers = 847;
  const avgOpenRate = 34.0;
  const avgClickRate = 8.2;
  const growthThisMonth = 23;

  return (
    <div className="p-6 sm:p-8">
      <Tabs defaultValue="builder">
        <TabsList className="mb-6">
          <TabsTrigger value="builder" className="gap-1.5">
            <Mail className="h-4 w-4" />
            Campaign Builder
          </TabsTrigger>
          <TabsTrigger value="stats" className="gap-1.5">
            <BarChart3 className="h-4 w-4" />
            Campaign Stats
          </TabsTrigger>
        </TabsList>

        {/* ── Campaign Builder ── */}
        <TabsContent value="builder">
          {sent ? (
            <div className="max-w-md mx-auto text-center py-8">
              <CheckCircle2 className="h-16 w-16 text-chart-2 mx-auto mb-4" />
              <h2 className="text-2xl font-semibold mb-2">Campaign Sent!</h2>
              <p className="text-muted-foreground mb-1">
                Your email has been delivered to{" "}
                <span className="font-medium text-foreground">
                  {totalSubscribers}
                </span>{" "}
                subscribers.
              </p>
              <p className="text-sm text-muted-foreground mb-6">
                Check the Campaign Stats tab to monitor performance.
              </p>
              <Button onClick={handleReset}>Create Another Campaign</Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Left: builder controls */}
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-semibold mb-4">
                    Compose Campaign
                  </h2>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Subject Line</Label>
                      <Input
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="e.g. Your March update from us"
                      />
                    </div>

                    <Separator />

                    <div className="space-y-2">
                      <Label>Choose a Template</Label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {templates.map((t) => {
                          const Icon = t.icon;
                          const isSelected = selectedTemplate === t.key;
                          return (
                            <button
                              key={t.key}
                              onClick={() => setSelectedTemplate(t.key)}
                              className={`flex items-center gap-3 rounded-lg border p-3 text-left text-sm transition-colors ${
                                isSelected
                                  ? "border-primary bg-primary/5 ring-1 ring-primary"
                                  : "border-border hover:border-primary/40"
                              }`}
                            >
                              <Icon
                                className={`h-5 w-5 shrink-0 ${
                                  isSelected
                                    ? "text-primary"
                                    : "text-muted-foreground"
                                }`}
                              />
                              <span
                                className={
                                  isSelected
                                    ? "font-medium text-primary"
                                    : "text-foreground"
                                }
                              >
                                {t.label}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <Separator />

                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <Users className="h-4 w-4" />
                        Sending to{" "}
                        <span className="font-medium text-foreground">
                          {totalSubscribers}
                        </span>{" "}
                        subscribers
                      </span>
                    </div>

                    <Button
                      onClick={handleSend}
                      disabled={
                        !subject.trim() || !selectedTemplate || sending
                      }
                      className="w-full"
                    >
                      {sending ? (
                        <>
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4 mr-2" />
                          Send Campaign
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </div>

              {/* Right: live email preview */}
              <div>
                <h2 className="text-lg font-semibold mb-4">Email Preview</h2>
                <Card className="border-2 overflow-hidden">
                  <CardContent className="p-0">
                    {/* Email header bar */}
                    <div className="bg-primary px-6 py-4">
                      <h3 className="text-lg font-bold text-primary-foreground">
                        {labels.tagline}
                      </h3>
                    </div>

                    {/* Hero banner */}
                    {templateContent ? (
                      <>
                        <div className="bg-primary/10 px-6 py-8 text-center">
                          <h4 className="text-xl font-semibold text-foreground">
                            {templateContent.heroText}
                          </h4>
                        </div>

                        <div className="px-6 py-6 space-y-4">
                          {/* Subject line shown in preview */}
                          {subject.trim() && (
                            <p className="text-xs text-muted-foreground">
                              Subject:{" "}
                              <span className="font-medium text-foreground">
                                {subject}
                              </span>
                            </p>
                          )}

                          <p className="text-sm leading-relaxed text-foreground/80">
                            {templateContent.body}
                          </p>

                          <div className="text-center py-2">
                            <span className="inline-flex items-center gap-1.5 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground">
                              {templateContent.cta}
                              <ArrowRight className="h-4 w-4" />
                            </span>
                          </div>
                        </div>
                      </>
                    ) : (
                      <div className="px-6 py-12 text-center">
                        <Mail className="h-10 w-10 mx-auto text-muted-foreground/40 mb-3" />
                        <p className="text-sm text-muted-foreground">
                          Select a template to preview your email
                        </p>
                      </div>
                    )}

                    {/* Footer */}
                    <Separator />
                    <div className="px-6 py-4 text-center space-y-1">
                      <p className="text-xs text-muted-foreground">
                        {labels.tagline} &bull; Vancouver, BC
                      </p>
                      <p className="text-xs text-muted-foreground/60 underline cursor-pointer">
                        Unsubscribe from these emails
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </TabsContent>

        {/* ── Campaign Stats ── */}
        <TabsContent value="stats">
          {/* KPI Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Users className="h-4 w-4" />
                  <span className="text-xs font-medium">Subscribers</span>
                </div>
                <p className="text-2xl font-bold">{totalSubscribers}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Eye className="h-4 w-4" />
                  <span className="text-xs font-medium">Avg Open Rate</span>
                </div>
                <p className="text-2xl font-bold">{avgOpenRate}%</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <MousePointerClick className="h-4 w-4" />
                  <span className="text-xs font-medium">Avg Click Rate</span>
                </div>
                <p className="text-2xl font-bold">{avgClickRate}%</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <TrendingUp className="h-4 w-4" />
                  <span className="text-xs font-medium">Growth (month)</span>
                </div>
                <p className="text-2xl font-bold text-chart-2">
                  +{growthThisMonth}
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            {/* Campaign list */}
            <div className="lg:col-span-2 space-y-3">
              <h3 className="text-sm font-medium text-muted-foreground mb-2">
                Past Campaigns
              </h3>
              {pastCampaigns.map((c) => {
                const isActive = selectedCampaign?.id === c.id;
                return (
                  <button
                    key={c.id}
                    onClick={() => setSelectedCampaign(c)}
                    className={`w-full text-left rounded-lg border p-4 transition-colors ${
                      isActive
                        ? "border-primary bg-primary/5 ring-1 ring-primary"
                        : "border-border hover:border-primary/40"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-1">
                      <p className="font-medium text-sm">{c.name}</p>
                      <Badge variant="outline" className="text-xs shrink-0">
                        {c.dateSent}
                      </Badge>
                    </div>
                    <div className="flex gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        {c.recipients}
                      </span>
                      <span className="flex items-center gap-1">
                        <Eye className="h-3 w-3" />
                        {c.openRate}%
                      </span>
                      <span className="flex items-center gap-1">
                        <MousePointerClick className="h-3 w-3" />
                        {c.clickRate}%
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Campaign detail */}
            <div className="lg:col-span-3">
              {selectedCampaign ? (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-1">
                      {selectedCampaign.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Sent {selectedCampaign.dateSent} to{" "}
                      {selectedCampaign.recipients} subscribers
                    </p>
                  </div>

                  {/* Stats summary */}
                  <div className="grid grid-cols-3 gap-3">
                    <Card>
                      <CardContent className="p-3 text-center">
                        <p className="text-lg font-bold">
                          {selectedCampaign.openRate}%
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Open Rate
                        </p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="p-3 text-center">
                        <p className="text-lg font-bold">
                          {selectedCampaign.clickRate}%
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Click Rate
                        </p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="p-3 text-center">
                        <p className="text-lg font-bold">
                          {selectedCampaign.unsubscribes}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Unsubscribes
                        </p>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Opens over time bar chart */}
                  <div>
                    <h4 className="text-sm font-medium mb-3">
                      Opens Over Time
                    </h4>
                    <div className="flex items-end gap-2 h-32">
                      {selectedCampaign.opensOverTime.map((d) => {
                        const maxVal = Math.max(
                          ...selectedCampaign.opensOverTime.map((o) => o.value)
                        );
                        const heightPct = (d.value / maxVal) * 100;
                        return (
                          <div
                            key={d.label}
                            className="flex-1 flex flex-col items-center gap-1"
                          >
                            <span className="text-xs text-muted-foreground">
                              {d.value}
                            </span>
                            <div
                              className="w-full rounded-t bg-primary/80 transition-all"
                              style={{ height: `${heightPct}%` }}
                            />
                            <span className="text-xs text-muted-foreground">
                              {d.label}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Top clicked links */}
                  <div>
                    <h4 className="text-sm font-medium mb-3">
                      Top Clicked Links
                    </h4>
                    <div className="space-y-2">
                      {selectedCampaign.topLinks.map((link, i) => {
                        const maxClicks = selectedCampaign.topLinks[0]?.clicks ?? 1;
                        const widthPct = (link.clicks / maxClicks) * 100;
                        return (
                          <div key={i} className="space-y-1">
                            <div className="flex items-center justify-between text-sm">
                              <span className="flex items-center gap-1.5 text-foreground">
                                <ExternalLink className="h-3 w-3 text-muted-foreground" />
                                {link.url}
                              </span>
                              <span className="text-muted-foreground">
                                {link.clicks} clicks
                              </span>
                            </div>
                            <div className="h-2 rounded-full bg-muted overflow-hidden">
                              <div
                                className="h-full rounded-full bg-primary/60 transition-all"
                                style={{ width: `${widthPct}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-center h-full min-h-[200px]">
                  <div className="text-center">
                    <BarChart3 className="h-10 w-10 mx-auto text-muted-foreground/40 mb-3" />
                    <p className="text-sm text-muted-foreground">
                      Select a campaign to view detailed stats
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
