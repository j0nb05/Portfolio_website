"use client";

import { useState, useMemo } from "react";
import {
  TrendingUp,
  TrendingDown,
  Users,
  Calendar,
  DollarSign,
  Activity,
  Star,
  Mail,
  UserCheck,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useDemoTheme } from "../_components/DemoThemeProvider";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function generateData(days: number) {
  const data = [];
  const now = new Date();
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    const dayOfWeek = date.getDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    const base = isWeekend ? 30 : 60;
    const variance = Math.random() * 40 - 20;
    const visitors = Math.round(base + variance + (days - i) * 0.5);
    const leads = Math.round(visitors * (0.08 + Math.random() * 0.06));
    const revenue = Math.round(leads * (150 + Math.random() * 100));

    data.push({
      date: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      visitors,
      leads,
      revenue,
    });
  }
  return data;
}

function deriveActivityType(action: string): string {
  const lower = action.toLowerCase();
  if (lower.includes("book") || lower.includes("reserv")) return "booking";
  if (lower.includes("paid") || lower.includes("invoice")) return "payment";
  if (lower.includes("quote") || lower.includes("review") || lower.includes("feedback")) return "lead";
  return "lead";
}

function getTrafficSources(businessType: string) {
  const socialLabel: Record<string, string> = {
    "Trades & Contractors": "Nextdoor",
    "Restaurant": "Instagram / Yelp",
    "Health & Wellness": "Healthgrades",
    "Retail Shop": "Instagram / TikTok",
    "Professional Services": "LinkedIn",
  };
  const social = socialLabel[businessType] ?? "Social Media";
  return [
    { source: "Google Search", visitors: 245, percentage: 42 },
    { source: "Direct", visitors: 156, percentage: 27 },
    { source: social, visitors: 98, percentage: 17 },
    { source: "Referral", visitors: 52, percentage: 9 },
    { source: "Email", visitors: 29, percentage: 5 },
  ];
}

export function DashboardDemo() {
  const { labels } = useDemoTheme();
  const [range, setRange] = useState<7 | 14 | 30>(30);

  const data = useMemo(() => generateData(range), [range]);

  const recentActivity = useMemo(
    () =>
      labels.recentCustomers.map((c) => ({
        type: deriveActivityType(c.action),
        name: c.name,
        action: c.action,
        time: c.time,
      })),
    [labels.recentCustomers]
  );

  const trafficSources = useMemo(
    () => getTrafficSources(labels.businessType),
    [labels.businessType]
  );

  const totalVisitors = data.reduce((s, d) => s + d.visitors, 0);
  const totalLeads = data.reduce((s, d) => s + d.leads, 0);
  const totalRevenue = data.reduce((s, d) => s + d.revenue, 0);
  const conversionRate = ((totalLeads / totalVisitors) * 100).toFixed(1);

  const kpis = [
    {
      label: labels.kpiLabels.bookings,
      value: totalLeads.toLocaleString(),
      change: "+8.2%",
      trend: "up" as const,
      icon: Activity,
    },
    {
      label: labels.kpiLabels.revenue,
      value: `$${totalRevenue.toLocaleString()}`,
      change: "+15.3%",
      trend: "up" as const,
      icon: DollarSign,
    },
    {
      label: labels.kpiLabels.avgValue,
      value: totalLeads > 0 ? `$${Math.round(totalRevenue / totalLeads).toLocaleString()}` : "$0",
      change: "+12.5%",
      trend: "up" as const,
      icon: Users,
    },
    {
      label: labels.kpiLabels.secondary,
      value: `${conversionRate}%`,
      change: "-0.3%",
      trend: "down" as const,
      icon: Calendar,
    },
  ];

  return (
    <div className="p-6 sm:p-8">
      {/* Date range selector */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold">
          {labels.businessType} Dashboard
        </h2>
        <div className="flex gap-1 bg-muted rounded-lg p-1">
          {([7, 14, 30] as const).map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={`px-3 py-1 text-xs rounded-md transition-colors ${
                range === r
                  ? "bg-background shadow-sm font-medium"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {r}d
            </button>
          ))}
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Card key={kpi.label}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-muted-foreground font-medium">
                    {kpi.label}
                  </span>
                  <Icon className="h-4 w-4 text-muted-foreground" />
                </div>
                <div className="text-2xl font-bold">{kpi.value}</div>
                <div className="flex items-center gap-1 mt-1">
                  {kpi.trend === "up" ? (
                    <TrendingUp className="h-3 w-3 text-chart-2" />
                  ) : (
                    <TrendingDown className="h-3 w-3 text-destructive" />
                  )}
                  <span
                    className={`text-xs ${
                      kpi.trend === "up"
                        ? "text-chart-2"
                        : "text-destructive"
                    }`}
                  >
                    {kpi.change}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    vs last period
                  </span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Line chart */}
        <div className="lg:col-span-2">
          <Card>
            <CardContent className="p-4">
              <h3 className="font-semibold text-sm mb-4">
                Visitors & Leads Over Time
              </h3>
              <div className="h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis
                      dataKey="date"
                      tick={{ fontSize: 11 }}
                      tickLine={false}
                      interval={range === 30 ? 6 : range === 14 ? 2 : 0}
                    />
                    <YAxis tick={{ fontSize: 11 }} tickLine={false} />
                    <Tooltip
                      contentStyle={{
                        borderRadius: "8px",
                        border: "1px solid var(--border)",
                        fontSize: "12px",
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="visitors"
                      stroke="var(--color-chart-1)"
                      strokeWidth={2}
                      dot={false}
                    />
                    <Line
                      type="monotone"
                      dataKey="leads"
                      stroke="var(--color-chart-2)"
                      strokeWidth={2}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Traffic sources */}
        <Card>
          <CardContent className="p-4">
            <h3 className="font-semibold text-sm mb-4">Traffic Sources</h3>
            <div className="space-y-3">
              {trafficSources.map((source) => (
                <div key={source.source}>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span>{source.source}</span>
                    <span className="text-muted-foreground">
                      {source.visitors}
                    </span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full transition-all"
                      style={{ width: `${source.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Revenue chart + Activity feed */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        <div className="lg:col-span-2">
          <Card>
            <CardContent className="p-4">
              <h3 className="font-semibold text-sm mb-4">Daily Revenue</h3>
              <div className="h-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis
                      dataKey="date"
                      tick={{ fontSize: 11 }}
                      tickLine={false}
                      interval={range === 30 ? 6 : range === 14 ? 2 : 0}
                    />
                    <YAxis tick={{ fontSize: 11 }} tickLine={false} />
                    <Tooltip
                      contentStyle={{
                        borderRadius: "8px",
                        border: "1px solid var(--border)",
                        fontSize: "12px",
                      }}
                      formatter={(value) => [`$${value}`, "Revenue"]}
                    />
                    <Bar
                      dataKey="revenue"
                      fill="var(--color-chart-4)"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent activity */}
        <Card>
          <CardContent className="p-4">
            <h3 className="font-semibold text-sm mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {recentActivity.map((item, i) => (
                <div key={i} className="flex items-start gap-3 text-sm">
                  <Badge
                    variant="secondary"
                    className="text-[10px] shrink-0 mt-0.5"
                  >
                    {item.type}
                  </Badge>
                  <div className="min-w-0">
                    <p>
                      <span className="font-medium">{item.name}</span>{" "}
                      <span className="text-muted-foreground">
                        {item.action}
                      </span>
                    </p>
                    <p className="text-xs text-muted-foreground">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Unified view: Reviews, Email, Staffing */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        {/* Review Summary */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-sm">Review Summary</h3>
              <Star className="h-4 w-4 text-chart-4" />
            </div>
            <div className="flex items-baseline gap-2 mb-3">
              <span className="text-3xl font-bold">4.6</span>
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    className={`h-3.5 w-3.5 ${
                      s <= 4
                        ? "fill-chart-4 text-chart-4"
                        : s === 5
                        ? "fill-chart-4/40 text-chart-4/40"
                        : "text-muted"
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs text-muted-foreground">127 reviews</span>
            </div>
            <div className="space-y-1.5">
              {[
                { stars: 5, count: 78, pct: 61 },
                { stars: 4, count: 31, pct: 24 },
                { stars: 3, count: 11, pct: 9 },
                { stars: 2, count: 4, pct: 3 },
                { stars: 1, count: 3, pct: 2 },
              ].map((r) => (
                <div key={r.stars} className="flex items-center gap-2 text-xs">
                  <span className="w-3 text-muted-foreground">{r.stars}</span>
                  <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-chart-4 rounded-full"
                      style={{ width: `${r.pct}%` }}
                    />
                  </div>
                  <span className="w-6 text-right text-muted-foreground">{r.count}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 flex items-center gap-1 text-xs">
              <TrendingUp className="h-3 w-3 text-chart-2" />
              <span className="text-chart-2">+8 reviews</span>
              <span className="text-muted-foreground">this month</span>
            </div>
          </CardContent>
        </Card>

        {/* Email Campaign Performance */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-sm">Email Campaigns</h3>
              <Mail className="h-4 w-4 text-chart-3" />
            </div>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <div>
                <p className="text-xs text-muted-foreground">Subscribers</p>
                <p className="text-xl font-bold">847</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Open Rate</p>
                <p className="text-xl font-bold">34%</p>
              </div>
            </div>
            <div className="space-y-2">
              {[
                { name: "March Newsletter", sent: "Mar 1", opens: "38%", clicks: "12%" },
                { name: "Spring Promo", sent: "Feb 15", opens: "42%", clicks: "18%" },
                { name: "Holiday Special", sent: "Feb 1", opens: "29%", clicks: "7%" },
              ].map((campaign) => (
                <div
                  key={campaign.name}
                  className="flex items-center justify-between text-xs p-2 rounded-md bg-muted/30"
                >
                  <div>
                    <p className="font-medium">{campaign.name}</p>
                    <p className="text-muted-foreground">{campaign.sent}</p>
                  </div>
                  <div className="text-right">
                    <p>{campaign.opens} opens</p>
                    <p className="text-muted-foreground">{campaign.clicks} clicks</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Staff Coverage */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-sm">Staff Coverage</h3>
              <UserCheck className="h-4 w-4 text-chart-5" />
            </div>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <div>
                <p className="text-xs text-muted-foreground">Shifts Filled</p>
                <p className="text-xl font-bold text-chart-2">18/21</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Coverage</p>
                <p className="text-xl font-bold">86%</p>
              </div>
            </div>
            <div className="space-y-1.5">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
                (day, i) => {
                  const filled = [3, 3, 3, 3, 2, 3, 1][i];
                  const needed = 3;
                  const pct = Math.round((filled / needed) * 100);
                  return (
                    <div key={day} className="flex items-center gap-2 text-xs">
                      <span className="w-7 text-muted-foreground">{day}</span>
                      <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            pct >= 100
                              ? "bg-chart-2"
                              : pct >= 66
                              ? "bg-chart-4"
                              : "bg-destructive"
                          }`}
                          style={{ width: `${Math.min(pct, 100)}%` }}
                        />
                      </div>
                      <span className="w-8 text-right text-muted-foreground">
                        {filled}/{needed}
                      </span>
                    </div>
                  );
                }
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
